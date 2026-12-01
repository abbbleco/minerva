import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Loader } from '@/components/ui/loader'
import { useI18n } from '@/i18n'
import {
  type AccountSignInSession,
  cancelAccountSignIn,
  type MinervaAccountGateState,
  openSignInUrl,
  pollAccountSignIn,
  readMinervaAccountState,
  startAccountSignIn
} from '@/lib/minerva-account-gate'

type GateView = MinervaAccountGateState | 'awaiting'

/**
 * The whole main window sits behind this gate, including first-run onboarding.
 * Sign-in opens a new tab in the default browser: the portal emails a magic
 * link, and the device code carries the approval back through the backend poll.
 * An embedded window could never receive that link, so it is never used here.
 */
export function MinervaAccountGate({ children }: { children: ReactNode }) {
  const { t } = useI18n()
  const [view, setView] = useState<GateView>('checking')
  const [session, setSession] = useState<AccountSignInSession | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const disposed = useRef(false)

  const recheck = useCallback(() => {
    setView('checking')
    setMessage(null)
    void readMinervaAccountState().then(next => {
      if (!disposed.current) {
        setView(next)
      }
    })
  }, [])

  // eslint-disable-next-line no-restricted-syntax -- mount flag, not a mirrored atom value
  useEffect(() => {
    disposed.current = false
    recheck()

    return () => {
      disposed.current = true
    }
  }, [recheck])

  const signIn = () => {
    setBusy(true)
    setMessage(null)

    void startAccountSignIn()
      .then(next => {
        if (disposed.current) {
          cancelAccountSignIn(next)

          return
        }

        setSession(next)
        setView('awaiting')
      })
      .catch(error => {
        if (!disposed.current) {
          setMessage(error instanceof Error ? error.message : String(error))
          setView('signed-out')
        }
      })
      .finally(() => {
        if (!disposed.current) {
          setBusy(false)
        }
      })
  }

  // Poll the backend's device session. A transient gateway error keeps the
  // code alive; closing the app cancels the backend session in the cleanup.
   
  useEffect(() => {
    if (!session || disposed.current) {
      return
    }

    let timer: ReturnType<typeof setTimeout> | null = null
    let stopped = false

    const tick = () => {
      void pollAccountSignIn(session).then(result => {
        if (stopped || disposed.current) {
          return
        }

        if (result.status === 'approved') {
          setSession(null)
          void readMinervaAccountState().then(setView)

          return
        }

        if (result.status === 'failed') {
          setSession(null)
          setMessage(result.message ?? t.accountGate.expired)
          setView('signed-out')

          return
        }

        timer = setTimeout(tick, session.pollMs)
      })
    }

    timer = setTimeout(tick, session.pollMs)

    return () => {
      stopped = true

      if (timer) {
        clearTimeout(timer)
      }

      if (disposed.current) {
        cancelAccountSignIn(session)
      }
    }
  }, [session, t.accountGate.expired])

  const copyCode = () => {
    if (!session) {
      return
    }

    void navigator.clipboard
      .writeText(session.code)
      .then(() => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1500)
      })
      .catch(() => undefined)
  }

  const cancel = () => {
    if (session) {
      cancelAccountSignIn(session)
    }

    setSession(null)
    setMessage(null)
    setView('signed-out')
  }

  if (view === 'signed-in') {
    return children
  }

  const copy = t.accountGate

  return (
    <div
      className="fixed inset-0 z-(--z-setup) flex items-center justify-center bg-(--ui-chat-surface-background) p-6"
      data-glass-opaque=""
    >
      <div className="w-full max-w-[26rem] rounded-xl border border-(--stroke-nous) bg-(--ui-chat-bubble-background) p-6 shadow-nous">
        {view === 'awaiting' && session ? (
          <>
            <h1 className="text-[1.0625rem] font-semibold tracking-tight">{copy.browserTitle}</h1>
            <p className="mt-2 text-[0.8125rem] leading-5 text-(--ui-text-tertiary)">{copy.browserBody}</p>
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-(--stroke-nous) px-3 py-2">
              <code className="flex-1 font-mono text-[0.9375rem] tracking-[0.16em]">{session.code}</code>
              <Button onClick={copyCode} size="xs" type="button" variant="ghost">
                {copied ? copy.copied : copy.copy}
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Button onClick={() => void openSignInUrl(session.url)} variant="secondary">
                {copy.reopen}
              </Button>
              <Button onClick={cancel} variant="ghost">
                {copy.cancel}
              </Button>
              <Loader className="size-4 text-(--ui-text-tertiary)" />
            </div>
          </>
        ) : (
          <>
            <h1 className="text-[1.0625rem] font-semibold tracking-tight">{copy.title}</h1>
            <p className="mt-2 text-[0.8125rem] leading-5 text-(--ui-text-tertiary)">
              {view === 'checking'
                ? copy.checking
                : view === 'unavailable'
                  ? copy.unavailable
                  : (message ?? copy.body)}
            </p>
            {view === 'checking' ? (
              <Loader className="mx-auto mt-6 size-6" />
            ) : (
              <div className="mt-5 flex flex-wrap gap-2">
                <Button disabled={busy} onClick={signIn}>
                  {copy.signIn}
                </Button>
                <Button disabled={busy} onClick={recheck} variant="secondary">
                  {copy.retry}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
