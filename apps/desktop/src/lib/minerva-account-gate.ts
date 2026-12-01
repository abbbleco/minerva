import { cancelOAuthSession, listOAuthProviders, pollOAuthSession, startOAuthLogin } from '@/minerva'

/**
 * Launch-time Minerva account gate.
 *
 * The app opens the portal in the DEFAULT BROWSER (a new tab) and uses the
 * portal's device-code flow: the email magic link is clicked in the browser the
 * user already uses, they approve the short code there, and the desktop polls
 * the backend session for the minted router key. Nothing has to travel from the
 * browser back into an Electron window, which is why the old embedded portal
 * window could never complete an email sign-in.
 *
 * The account verdict is read fresh on every process start from the backend's
 * `abbble` provider status (a usable portal-minted MINERVA_ROUTER_KEY). No
 * persisted "verified" flag: a cached pass would let a revoked key open the app.
 */

const PORTAL_PROVIDER_ID = 'abbble'
const CHECK_INTERVAL_MS = 1000
const CHECK_TIMEOUT_MS = 30_000
const DEFAULT_POLL_MS = 2000
const MIN_CODE_TTL_MS = 60_000

export type MinervaAccountGateState = 'checking' | 'signed-in' | 'signed-out' | 'unavailable'

export interface AccountSignInSession {
  code: string
  expiresAtMs: number
  pollMs: number
  sessionId: string
  url: string
}

export interface AccountSignInPoll {
  message?: string
  status: 'approved' | 'failed' | 'pending'
}

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

/** One provider-status read. `null` means the backend is not answering yet. */
async function readProviderLogin(): Promise<boolean | null> {
  try {
    const response = await listOAuthProviders()
    const provider = response.providers.find(row => row.id === PORTAL_PROVIDER_ID)

    return provider?.status.logged_in === true
  } catch {
    return null
  }
}

/**
 * Verify on every launch. The backend boots alongside the renderer, so retry
 * while it comes up instead of reporting a signed-out user on a cold start.
 */
export async function readMinervaAccountState(): Promise<MinervaAccountGateState> {
  const deadline = Date.now() + CHECK_TIMEOUT_MS

  while (Date.now() < deadline) {
    const loggedIn = await readProviderLogin()

    if (loggedIn !== null) {
      return loggedIn ? 'signed-in' : 'signed-out'
    }

    await wait(CHECK_INTERVAL_MS)
  }

  return 'unavailable'
}

/** Default browser via the desktop bridge; `window.open` only as a dev fallback. */
export async function openSignInUrl(url: string): Promise<void> {
  if (window.hermesDesktop?.openExternal) {
    try {
      await window.hermesDesktop.openExternal(url)

      return
    } catch {
      // No OS handler or the user declined. Fall through so the code can still
      // be opened by hand from the gate's "Reopen" button.
    }
  }

  window.open(url, '_blank', 'noopener,noreferrer')
}

/** Start a device sign-in and open its verification URL in a new browser tab. */
export async function startAccountSignIn(): Promise<AccountSignInSession> {
  const start = await startOAuthLogin(PORTAL_PROVIDER_ID)

  if (start.flow !== 'device_code') {
    throw new Error('The portal did not return a device sign-in code.')
  }

  await openSignInUrl(start.verification_url)

  return {
    code: start.user_code,
    expiresAtMs: Date.now() + Math.max(MIN_CODE_TTL_MS, Number(start.expires_in) * 1000 || 0),
    pollMs: Math.max(1000, Number(start.poll_interval) * 1000 || DEFAULT_POLL_MS),
    sessionId: start.session_id,
    url: start.verification_url
  }
}

/** One poll of the backend's device session. The key lands on disk on approval. */
export async function pollAccountSignIn(session: AccountSignInSession): Promise<AccountSignInPoll> {
  try {
    const result = await pollOAuthSession(PORTAL_PROVIDER_ID, session.sessionId)

    if (result.status === 'approved') {
      return { status: 'approved' }
    }

    if (result.status === 'pending' && Date.now() < session.expiresAtMs) {
      return { status: 'pending' }
    }

    return {
      message: result.error_message || result.reason || undefined,
      status: 'failed'
    }
  } catch {
    // A transient gateway flap must not kill a live device code.
    return { status: 'pending' }
  }
}

/** Abandoning the gate must not leave the backend polling a dead session. */
export function cancelAccountSignIn(session: AccountSignInSession): void {
  void cancelOAuthSession(session.sessionId).catch(() => undefined)
}
