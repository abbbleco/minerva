# CORE_EDITS — hermes-agent files changed this session

Tracker for every in-tree edit made while building the ABBBLE portal, merging
portal/dashboard pricing, and dual-naming the CLI (`hermes` ↔ `minerva`).
New files marked `(new)`. Generated output (`.next/`, `node_modules/`) excluded.

## 1. Portal app — `minerva-monorepo/apps/portal/` (new app, `@minerva/portal`)

Scaffold:
- `package.json`, `tsconfig.json`, `next.config.ts` (`/hermes` → `/minerva` redirect), `postcss.config.mjs`, `eslint.config.mjs`, `.gitignore`, `.env.example`, `Dockerfile`, `README.md`, `proxy.ts` (Supabase session refresh)

Shell / theme (dark-navy Nous look, NOT `DESIGN.md` emerald):
- `app/layout.tsx` (root layout, mobile nav, metadata)
- `app/globals.css` (theme tokens, Rules Compressed `@font-face`, `nous-*` classes)
- `app/components/sidebar.tsx` (collapsible: full panel ↔ icon rail)
- `app/components/topbar.tsx`, `footer.tsx`, `auth-card.tsx` (Supabase email OTP + OAuth)
- `app/components/desktop-rail.tsx` (new — collapsed Install panel rail, `// DOWNLOAD` arrow folds back)
- `app/lib/supabase-browser.ts`, `app/lib/supabase-server.ts` (anon-key SSR client, router/dashboard URLs)
- `public/fonts/RulesCompressed-Regular.woff2`, `RulesCompressed-Medium.woff2` (copied from `web/public/fonts/`)
- `public/placeholders/{images,img_7895,Minerva}.jpg` (copied from `images/minerva/placeholder_images/`)

Pages (ABBBLE/Minerva rebrand applied):
- `app/page.tsx` (overview: hero, Why, subscription tiers)
- `app/components/getting-started.tsx` (new — API/TUI/GUI columns, placeholder shots, outline CTAs)
- `app/components/models-table.tsx` (new — scrollable live catalog box)
- `app/models/page.tsx`, `app/models/models-client.tsx` (promos, free chips, paginated table)
- `app/plans/page.tsx` (FREE/PLUS/SUPER/ULTRA, figures derived from `@minerva/billing`)
- `app/lib/plans.ts` (display tiers; price/credits/rollover derived from package)
- `app/login/page.tsx`, `app/signup/page.tsx`
- `app/download/page.tsx` (expanded Install panel; header `→` folds back to `/`)
- `app/minerva/page.tsx`, `app/minerva/minerva-connect.tsx` (renamed from `app/hermes/`; router address, desktop key mint, config snippet, error map, dashboard link-out)
- `app/api-docs/page.tsx`, `app/help/page.tsx`, `app/terms/page.tsx`, `app/privacy/page.tsx`
- `app/api/health/route.ts`, `app/api/portal/session/route.ts`, `app/api/portal/keys/route.ts`, `app/api/portal/models/route.ts` (OpenRouter public list → router → pinned fallback)

## 2. Pricing merge — portal tiers canonical, `pro` retired

- `minerva-monorepo/packages/billing/src/plans.ts` — `PlanId = free|plus|super|ultra|agency`; USD portal tiers ($20/$100/$200 → $22/$110/$220 via 1.1x bonus; rollover 10/50/100); legacy `agency` ZAR preserved; `pro` removed; new `rolloverCapForPlan()`, `portalBonusMultiplier()`, `PaidPlan.currency`
- `minerva-monorepo/packages/database/migrations/034_portal_tiers.sql` (new — `pro`→`plus`, CHECK enums, registry rows)
- `minerva-monorepo/apps/router/src/gates.ts` — `Plan` union extended (logic unchanged)
- `minerva-monorepo/apps/router/tests/billing-tiers.test.ts` (new — 7 tier tests)
- `minerva-monorepo/apps/router/tests/gates.test.ts` — base fixture plan `pro`→`plus`
- `hermes_cli/web_routers/billing.py` — `_PAID_PLANS = (plus,super,ultra,agency)`
- `tests/hermes_cli/test_billing_summary.py` — portal-tier cases (super active, plus past_due)

## 3. CLI dual naming — `minerva` ↔ `hermes` (both families work)

- `pyproject.toml [project.scripts]` — added `minerva`, `minerva-agent`, `minerva-acp`
- `minerva` (new) — root wrapper mirroring `hermes`
- `hermes_cli/_parser.py` — `CLI_NAMES`, `CLI_ENTRY_BASENAMES`, `invocation_prog()`; top parser `prog=` follows argv[0]
- `hermes_cli/_launchers.py` — `ENTRY_POINTS` 6-pack; `WINDOWS_BIN_LAUNCHERS` +minerva pair; venv-bound needles, owned-launcher paths, ACP sibling-forwarder, POSIX links, `minerva-agent` convenience, `__main__`/publish count checks vs `WINDOWS_BIN_LAUNCHERS`
- `hermes_cli/_install_repair.py` — `_WINDOWS_BIN_LAUNCHERS` +minerva pair
- `hermes_cli/gateway.py`, `hermes_cli/venv_sync.py` — launcher publish count checks vs `WINDOWS_BIN_LAUNCHERS`
- `hermes_cli/update_cmd_windows.py` — holder entry matcher + exe-name guard + serve-relaunch lookup accept minerva
- `gateway/status.py` — gateway command-line matcher accepts minerva entry
- `hermes_cli/relaunch.py` — `resolve_hermes_bin()` prefers same-family binary, cross-falls-back
- `acp_adapter/entry.py` — `prog=` follows alias; setup re-entry keeps sibling family
- `agent/legacy_cli.py` — `prog=` follows alias
- `tests/hermes_cli/test_cli_binary_aliases.py` (new), gateway matcher + holder classifier params extended

## 4. Spawn switch — services + desktop backend spawn `minerva`

- `hermes_cli/_launchers.py` — `installation_command()` emits `.minerva/bin/minerva` (systemd ExecStart, launchd plist, timestamp wrapper all follow; old `hermes` units still match legacy markers)
- `apps/desktop/electron/updater-process.ts` — `resolveInstallationLauncher` + `userBinLaunchers` prefer minerva, hermes fallback
- `apps/desktop/electron/backend-ownership.ts` — `backendCommandMatches` accepts minerva
- `apps/desktop/electron/windows-hermes-path.ts` — venv-shim basename accepts minerva
- `apps/desktop/electron/venv-holder-select.ts` — `minerva.exe` counts as external holder
- Desktop tests: minerva rows in `backend-ownership` + `venv-holder-select` + `windows-hermes-path`; new `resolveInstallationLauncher` preference test in `updater-process.test.ts`
- Python tests: `installation_command` minerva assertion in `test_cli_binary_aliases.py`; launcher-publication suites repointed at `WINDOWS_BIN_LAUNCHERS`
- Unit names (`hermes-gateway.service`, `ai.minerva.gateway`) deliberately unchanged — only the spawned binary switched

## 6. ABBBLE Portal auth + pricing (portal is the authority)

Portal (`minerva-monorepo/apps/portal/`):
- `packages/database/migrations/035_portal_device_codes.sql` (new — single-use device sessions, service-role-only)
- `app/api/portal/device/start|poll|approve/route.ts` (new — code mint, one-time key handoff, Supabase-authed approval)
- `app/device/page.tsx`, `app/device/device-approve.tsx` (new — approve a device code while signed in)
- `app/api/portal/plans/route.ts` (new — public tiers catalog, CORS-open GET for the desktop)

Backend (`hermes_cli/`, `tests/`):
- `hermes_cli/auth.py` — `get_abbble_auth_status()` (MINERVA_ROUTER_KEY presence)
- `hermes_cli/web_server_oauth.py` — `abbble` catalog entry (first), `_abbble_portal_base_url()`, `_abbble_poller` (persists minted key, cancel-safe)
- `hermes_cli/web_routers/oauth.py` — `_start_abbble_device_code`, `_DEVICE_CODE_STARTERS` entry, `_PROVIDER_STATUS` card, `abbble` disconnect branch (removes router key)
- `tests/hermes_cli/test_web_oauth_abbble.py` (new — 10 tests: catalog/start/poll-approved/denied/consumed/status/disconnect/404)

Desktop (`apps/desktop/`):
- `src/components/onboarding/index.tsx` (+ test) — FEATURED_ID `nous`→`abbble`
- `src/app/settings/constants.ts` — NOUS_ group → MINERVA_ group (ABBBLE Portal, portal.abbble.co.za)
- `src/app/settings/billing/abbble-plans-section.tsx` (+ test) — live portal tiers in billing settings; mounted in `index.tsx`
- `src/app/settings/billing/use-billing-state.ts` (+ fallback test) — fallbacks → portal.abbble.co.za
- Relinked: gateway-settings agents → `/minerva`, boot-failure → portal root, diagnostics help → `/help`
- i18n `portalPlans` block: `en.ts`, `fr.ts`, `de.ts`, `es.ts`, `types.ts` (others fall back to English)
- Untouched by design: Nous billing RPC flows, Nous free-tier transfer flow, installer/docs URLs, remote-host candidates, `hermes-bots` persisted IDs

## 5. Desktop dev fix — undeclared test deps (pre-existing, blocked `pnpm dev`)

- `apps/desktop/package.json` — added missing devDependencies the electron tests already imported (`app-builder-lib@27.0.0-alpha.6`, `ws@8.22.0`, `@types/ws@^8.5.13`); `tsc --build tsconfig.electron.json` (the `dev:electron` gate) failed without them on a clean install

---

# Session 2 - icon pipeline, desktop rebrand, release-channel origin

Product repo github.com/abbbleco/minerva, release origin
https://minerva-assets.abbble.co.za. Continues the tracker above.

Tracked diff for this session: **319 files changed, 966 insertions(+),
818 deletions(-)**, plus a new app in the monorepo.

## 7. Icon pipeline (replaced)

**Problem.** `scripts/generate_icons.py` (1013 lines) requires the brand art to be
a *single self-closing `<path>` monochrome silhouette*. This fork's
`assets/nous-girl-*.svg` is a full-colour illustration: 2493 `<path>â€¦</path>`
pairs, 130 distinct fills, and `black`/`white` byte-identical to each other. The
generator asserted immediately, so no icon could be regenerated at all â€” and the
committed MSIX artwork had silently drifted onto the old monochrome mark.

**Change.** Replaced the art pipeline with a size pipeline.

- **New** `scripts/render_icons.py` (~230 lines). One rule: *a target is the
  master tile rendered at N pixels behind a squircle mask*. Two inputs
  (`assets/icon-master.svg`, `assets/icon-master-dark.svg`), one loop over a size
  table. No path extraction, no bbox fit, no node editing â€” so the master can
  come out of any drawing tool.
- `scripts/generate-icons.mjs` now wraps `render_icons.py` (documented entry
  point in `contributing.md`, unchanged).
- `scripts/generate_icons.py` **left on disk untouched**; it still holds the
  canary/commit-badge flavouring.
- `contributing.md` icon paragraph rewritten (it also carried a stale
  "do not commit generated outputs" line that contradicted the build).

**Verified.** 85 targets regenerated; `generate-icons.mjs --check` reports
0 problems. All 62 MSIX `appx` files changed, filenames and sizes identical to
before (`Wide310x150Logo.scale-400` = 1240Ã—600 etc.). Windows taskbar/Start bitmaps
now carry the new brand (`Square150x150Logo.png` went 56 â†’ 6274 colours).

**Deliberately not generated** (reported by the script, not guessed):

| Target | Why |
|---|---|
| `website/static/img/logo{,-dark}.png` | bare mark on transparency â€” a full-bleed tile cannot produce it. Needs `assets/nous-mark.png`. |
| `apps/desktop/assets/icon.icon/`, `â€¦/icon.icon/` | macOS 26 Icon Composer package needs a separate art layer, not a tile. |
| `apps/desktop/packaging/dmg-volume.icns` | hand-made drive artwork. |

---

## 8. Desktop rebrand (user-visible UI only)

**Rule applied, in order:** `ABBBLE CO` â†’ `ABBBLE CO`, then `Hermes` â†’
`Minerva`, then `Nous` â†’ `Minerva`.

Applied with a **TypeScript AST walk**, not a regex â€” an apostrophe inside a
double-quoted string (`"Couldn't restart Hermes"`) makes a regex pair the wrong
quotes and silently skips values. First pass with a regex was discarded for this
reason.

**~2,700 display strings across 145 files:**

- 25 i18n catalog files (en, de, es, fr, ja, ru, zh, zh-hant, ar)
- 52 inline UI files under `apps/desktop/src/`
- 68 test files (assertions **and** regex literals)

**Only string-literal and regex contents were touched**, so identifiers survive by
construction: `HermesNotification`, `hermes:` ipc channels, `/api/hermes/...`
routes, localStorage keys, `--stroke-nous` CSS variables, and
`https://discord.gg/NousResearch` (word-boundary matching protected it â€” there is
no boundary between `Nous` and `Research` in that host).

**Five hand-audited exclusions**, each for a correctness reason:

| Excluded | Reason |
|---|---|
| `i18n/*` **key names** (`restartHermes`, `titleNous`, `sshHermesPathTitle`) | Internal identifiers every `t()` call site uses. `types.ts` declares them. |
| `lib/provider-setup-errors.ts` | Its regex matches **backend-emitted** text (`No Minerva provider configured`). Renaming would silently stop detecting it. |
| `desktop-remote-auth.test.ts`, `boot-failure-reauth.test.ts` | Provider `displayName`s arriving from Python, not UI copy. |
| `find-in-page-scope.test.ts` fixtures | Deliberately mixed-case DOM text; renaming broke the case-insensitivity premise. |
| `data.identity.test.ts` fixture | `'hermes'` is a reserved token tied to the `@hermes` profile alias (`data.ts:1169`). |
| Lowercase `hermes` everywhere | In copy it is a real CLI command or path (`hermes gateway setup`, `hermes-agent`). |

**Window titles** (`electron/main.ts`) â€” four `title: 'Hermes'` became
`title: WINDOW_TITLE`, sourced from `PRODUCT_IDENTITY.displayName` rather than a
literal, so the Light and bundled variants label their own windows.
`index.html` `<title>` also changed (the loaded page's title otherwise wins).

**`locales/_keys.desktop.json` regenerated.** Key *paths* did not change, so this
was **already stale before this work** â€” the diff was 4 unrelated
`settings.billing.portalPlans.*` keys. Regenerating it also unblocks
`hermes plugins validate` for language packs.

### Bugs this work caught

| Bug | Fix |
|---|---|
| `stale-aux-dismissal.test.ts` asserted `'  Nous '` normalises to `'nous'` â€” renaming the input broke the equality | Restored as `'  NOUS '`, preserving intent without the brand |
| `commit-changelog.ts` excluded as "just a commit template", but `updates-overlay.tsx:298` copies it to the clipboard for bug reports | Rebranded after checking the consumer |
| `i18n-keys --check` failed on 4 stale keys predating this work | Regenerated |

**Verified.** `tsc --noEmit` clean on renderer and electron. **1,296 tests across
91 affected files pass** (run in batches; the full `--project ui` run hangs on
this machine). 6 failures in `streaming.test.tsx` /
`status-invalidation-scope.test.tsx` were proven **pre-existing** by reverting the
brand strings in those two files and reproducing the identical 6 failures
(`Maximum update depth exceeded` from `@assistant-ui/tap`).

---

## 9. Portal origin â†’ `portal.abbble.co.za`

The renderer was already partly rebranded (`ABBBLE_PORTAL_ORIGIN`,
`FALLBACK_PORTAL_*`). Three production sites still pointed at Nous, plus 9
fixture/test files â€” 12 files total; `portal.nousresearch.com` now appears
**zero** times in `apps/desktop`.

| File | Note |
|---|---|
| `electron/main.ts:8204` | The one that matters â€” drives `GET /api/agents`, cookie-jar scoping, `hermes:cloud:status` |
| `electron/backend-health.ts:151` | cloud-down help prose |
| `src/app/pet-generate/.../generate-unavailable.tsx:32` | "Grab a key from" link |

**Deliberately untouched** â€” three *different* Nous services, not the portal:
`*.agents.nousresearch.com` (Cloud fleet), `hermes-agent.nousresearch.com`
(docs / skills / plugin catalog), `hermes-assets.nousresearch.com` (release
archive â€” see Â§5).

**Verified.** Both typechecks clean; 185 tests pass across billing,
`oauth-partition`, `backend-health`, `toolset-config-panel`, `boot-failure-overlay`.

---

## 10. Portal app â€” two missing endpoints

`minerva-monorepo/apps/portal`. Endpoint audit found the desktop's two direct
socket calls **already matched** byte-for-byte and needed no change:
`GET /api/portal/plans` (exact `AbbblePlan` shape + `access-control-allow-origin: *`,
which is load-bearing because the renderer fetches it cross-origin) and the
`device/start` + `device/poll` pair (201/200, `api_key`/`consumed`/`agency`).

Two gaps were real and are now implemented:

- **`packages/database/migrations/037_portal_agents.sql`** â€” new `agency_agents`
  table (`agency_id`, `name`, `dashboard_url`, `status`, cached `gateway_state`).
  RLS enabled with no permissive policies, matching the `035` device-codes
  posture. Safe to re-run. **Not yet applied to a database.**
- **`apps/portal/app/api/agents/route.ts`** â€” the full desktop contract:
  cookie-session auth, bare 401 on no user, agency resolved from the caller's
  *own* memberships with `?org=` only ever selecting among them (matched by **id
  or slug**, because the desktop's picker replays whichever it was given), 404
  `org_not_found`, 409 `org_selection_required` with the agency list, camelCase
  `dashboardUrl`/`dashboardGatewayState`.
- **`apps/portal/app/manage-subscription/page.tsx`** â€” honours `?plan=`; `/plans`
  already brands itself "Manage Subscription", so this names the requested tier
  and hands off rather than reimplementing checkout.

**Verified.** `tsc --noEmit` 0, `eslint` 0, `next build` registers
`Æ’ /api/agents` and `Æ’ /manage-subscription`.

### Still needed for Cloud to work

1. **Migration 037 has not been run.**
2. **No silent agent sign-in.** `cloudAgentSilentSignIn` (`main.ts:8365-8397`)
   opens `{dashboardUrl}/login` in the shared OAuth partition and relies on the
   agent auto-approving because the user already holds a live portal session.
   That `/oauth/authorize` endpoint lives on **each agent host**, not the portal.
3. **`gateway_state` has no writer.** Kept as a cached value with `'unknown'` as
   "never probed" so `/api/agents` stays fast enough for a settings panel; a
   health loop must write it.
4. **`isPersonal` is hardcoded `false`** â€” no solo-tenancy concept in this schema.
   The desktop never reads it, so the shape is kept whole rather than inventing a
   column.

---

## 11. Release-channel origin â†’ `minerva-assets.abbble.co.za`

### 11a. New app: `minerva-monorepo/apps/minerva-assets`

Minerva Desktop runs no conventional updater: a Windows install is an MSIX whose
update source is a `.appinstaller` descriptor that **Windows itself** resolves
(`win.target: ['msix']`, no NSIS anywhere), and macOS uses electron-updater
against `{channel}-mac.yml`. Both are reached through the custom signed channel
protocol.

| Route | |
|---|---|
| `GET /releases/channels/<channel>.json` | channel record; validated, `no-cache` |
| `GET\|HEAD /releases/<key>` | manifests (validated), feeds, artifacts (streamed) |
| `POST /api/publish` | the uploader â€” bearer token, constant-time |
| `GET /api/objects?prefix=` | authenticated listing (the publisher's `keys()`) |
| `GET /health` | liveness + resolved object source |

- **`lib/protocol.ts`** â€” the server-side twin of
  `apps/desktop/electron/updater/channel-protocol.ts` (the client decoder, which
  remains the authority). Shape only; trust decisions (identity equality,
  version/sequence binding, signing identity, immutable key prefixes) stay
  client-side, so passing validation never means "safe to install".
- **`lib/storage.ts`** â€” two dependency-free drivers: `MINERVA_ASSETS_ROOT`
  (directory, and the **only** writable one) or `MINERVA_ASSETS_BUCKET_URL`
  (public HTTPS bucket, read-only).
- **`lib/auth.ts`** â€” one token from the environment, compared as fixed-length
  SHA-256 digests under `timingSafeEqual`. Unset token â‡’ **no publish path at
  all** (503), never an open one.
- **`lib/writer.ts`** â€” temp file in the same directory â†’ `fsync` â†’ `rename`;
  immutable build prefixes are never overwritten (identical bytes = 200 no-op,
  different bytes = 409); channel records are the only mutable object; S3-style
  `If-Match` / `If-None-Match: *` preconditions so the publisher's CAS loop works
  unchanged.

**Why the origin validates at all:** the desktop's resolver has **no fallback for
a malformed body**, so a bad record takes the channel offline fleet-wide with no
"stay on your current build" path. A broken publish is a `422` to the publisher;
anything that reached the object root by another route is `502` rather than
served.

**Verified.** `tsc` 0, `eslint` 0, `next build` registers all six routes, and
`scripts/smoke.mjs` boots the real server against a temp root â€” **34/34 checks
pass**, including a `bundleEnv` injection attempt (`LD_PRELOAD`), a traversal key,
a reserved Windows name, an immutable-overwrite conflict, stale-ETag 412, and a
byte-for-byte artifact round trip.

Three real bugs the smoke test caught, all invisible to typecheck:

| Bug | Fix |
|---|---|
| `fsync` on a read-only handle is `EPERM` on Windows (fine on Linux) â€” every publish failed | Open `r+` |
| A catch-all param excludes its static parent, so every key was missing the `releases/` prefix â†’ 500 | Re-prepend `releases` |
| The manifest route consumed the stream for validation, then returned the exhausted stream â†’ empty body | Reply from the buffer |

### 11b. Publisher origin

`scripts/releases/r2.py` `DEFAULT_PUBLIC_URL` â†’ `https://minerva-assets.abbble.co.za`,
with the two assertions in `tests/scripts/test_release_r2.py` updated. Verified
by import.

### 11c. Source updates â€” env-overridable

`hermes_cli/source_releases.py` hardcoded `_PUBLIC_BASE`, so `hermes update`'s
git/channel path would still have read from Nous. Now:

```python
DEFAULT_PUBLIC_BASE = "https://minerva-assets.abbble.co.za"

def public_base() -> str:
    from hermes_cli.release_channels import public_base as validate_public_base
    raw = os.environ.get("MINERVA_ASSETS_PUBLIC_URL") or os.environ.get("CLOUDFLARE_R2_PUBLIC_URL")
    return validate_public_base(raw) if raw and raw.strip() else DEFAULT_PUBLIC_BASE
```

`MINERVA_ASSETS_PUBLIC_URL` is the fork's own name; `CLOUDFLARE_R2_PUBLIC_URL` is
honoured so existing release CI keeps working. Read at call time, never import
time, and validated on every read. `OFFICIAL_REPOSITORY` â†’ `abbbleco/minerva`.

**Verified:** default resolves to the new host, both env vars honoured, a bad URL
raises `ChannelError` rather than falling back.

### 11d. Publisher write path â†’ the origin

**New** `HttpChannelStore` in `scripts/releases/channels.py`, alongside
`R2ChannelStore`, with the same three operations (`get` with ETag, compare-and-swap
`put`, `keys`) so `ChannelPublisher` is unchanged by which store it gets. Status
mapping is deliberate: **412 â†’ `ChannelConflict`**, 409/422 â†’ terminal with the
origin's reason, 401/403 â†’ unauthorized, 503 â†’ "origin not configured", **5xx â†’
"outcome uncertain"** (a lost response is not a conflict; the write may have
landed).

`channel_publish.py` now selects via `channel_store()`: `HttpChannelStore` when
`MINERVA_ASSETS_PUBLISH_TOKEN` is set, otherwise `R2ChannelStore` â€” so an existing
R2-configured pipeline keeps working unchanged. The token is read from the
environment, never argv.

**New** `tests/scripts/test_release_http_store.py` â€” 23 tests covering the client
contract. No pytest in the available interpreter, so they were executed through a
throwaway shim: **23 passed, 0 failed**.

One bug this caught: the `opener` seam was set but never called, so the tests were
making **real network requests** to `minerva-assets.abbble.co.za`. Fixed by routing
every operation through the seam and moving the `Authorization` header into the
callers, so an injected transport observes exactly what would go on the wire.

---

## 12. Brand replacement: `NousResearch/hermes-agent` â†’ `abbbleco/minerva`

Applied across **317 files**. Includes product code, the desktop app, CI
workflows, issue/PR templates, tests and fixtures, and the docs site.

**One file deliberately restored:** `website/src/data/userStories.json` (38
occurrences) holds **real users' issue links** quoted as testimonials
(`@Bichev` â†’ `issues/4379`, `@jgravelle` â†’ `issues/10409`, â€¦). Repointing them at
`abbbleco/minerva` would produce 38 dead links and falsify real people's quotes.
Reverted. (The file is gitignored via `.gitignore:36 data/`, so it was restored by
reversing the substitution, not `git checkout`.)

**Known overreach from a faulty exclusion filter** (anchored patterns like
`^website\` do not match absolute paths), now included in the 317 and worth a
review pass:

| Area | Files |
|---|---|
| `website/docs/**`, `website/i18n/**`, `website/scripts/**` | 147 |
| `evals/**`, `plugin-catalog/**`, `skills/**` | 12 |

These were intended to be excluded. The docs changes are correct in substance;
`plugin-catalog/*.yaml` and `skills/**/SKILL.md` may point at third-party upstream
projects and deserve a human look.

---

## 13. Deliberately NOT changed

Each of these would break or falsify something if changed blindly.

| Item | Why |
|---|---|
| `pm/artifact-mirror.json` origin + `scripts/install.sh` / `install.ps1` `UV_PIN_MIRROR` (10 URLs) | These are **content-addressed** `upstream/sha256/<digest>` blobs. Repointing to the new host before mirroring those objects **breaks the installer**. Mirror first, then flip. |
| `.github/workflows/install-e2e-{macos,windows}-run.yml` defaults | The **bootstrap installer** (`Hermes-Setup.dmg/.exe`) is a different artifact class, served from the archive root. The new origin serves `/releases/**` only, so these would 404. |
| `hermes_cli/default_soul.py`, `banner.py`, `cli_render.py`, `skills_hub.py`, `model_switch.py` | The **Python backend** still says *"You are Minerva Agent, built by ABBBLE CO"*, so the agent introduces itself as Minerva in chat. Outside the frontend-UI scope, but user-visible. |
| `electron/main.ts` dialog copy (`'Hermes update'`, `'Sign in to Minerva gateway'`, crash dialog), `notification-ipc.ts:46` | Electron-side, outside the frontend-UI scope. |
| `*.agents.nousresearch.com`, `hermes-agent.nousresearch.com` | Different Nous services (Cloud fleet; docs/skills/plugin catalog). |

---

## 14. Repository layout note

`minerva-monorepo` is a **nested git repo with no `.gitmodules`**, tracked by the
product repo as a gitlink (mode `160000`). Its `origin` currently points at
`https://github.com/abbbleco/qontxt.git` â€” almost certainly a copy/paste error.

- Product repo remote: `https://github.com/abbbleco/minerva.git` âœ“
- Monorepo contains the new `apps/minerva-assets` (committed locally as
  `ac0aab7 minerva-assets`) but has no correct remote, so **that work is not
  pushed anywhere**.
- The product repo's gitlink has not been moved to `ac0aab7`.

**Before pushing:** fix the monorepo remote, and decide whether to add a proper
`.gitmodules` entry or vendor the monorepo into the product repo.

---

## 15. How to verify this branch

```bash
# icons: 85 targets regenerate and --check is clean
HERMES_PYTHON="$PWD/.venv/Scripts/python.exe" node scripts/generate-icons.mjs --check

# release origin: boots the real server, 34 checks
cd minerva-monorepo/apps/minerva-assets && npm run build && node scripts/smoke.mjs

# portal app
cd minerva-monorepo/apps/portal && npx tsc --noEmit && npx next build

# desktop: renderer + electron typechecks
node_modules/.bin/tsc -p apps/desktop/tsconfig.json --noEmit
node_modules/.bin/tsc -p apps/desktop/tsconfig.electron.json --noEmit

# publisher client contract (needs pytest; not in .venv)
python -m pytest tests/scripts/test_release_http_store.py tests/scripts/test_release_r2.py

# source-update origin resolution
python -c "import hermes_cli.source_releases as s; print(s.public_base(), s.OFFICIAL_REPOSITORY)"
```

---

# Session 3 — management-plane ports (ABBBLE equivalents)

The inference link was repointed in Session 2. This session ports the
management-plane APIs the Python backend calls, so nothing resolves to Nous.

## 16. /api/oauth/account (new)

minerva-monorepo/apps/portal/app/api/oauth/account/route.ts. Projects the
ABBBLE model (Supabase Auth + agencies + subscriptions) into the exact shape
hermes_cli/nous_account.py parses: user, organisation, paid_service_access,
subscription, 	ool_access, ccount_tier, managed_tools.

Accepts either credential the backend holds: a Supabase JWT (verified, then
first active membership becomes the org) or a router qkt_sec_* key (hashed,
looked up in gency_api_keys; user is null and the client falls back to the
org id, exactly as for a key-only Nous credential).

Deliberate non-features: 	ool_access always disabled with empty coverage,
managed_tools always false (no managed tool pool to claim), ccount_tier
always "standard" (free tier is a *plan*, not an identity; only the guest
identity renders the free-tier view and it never reaches this endpoint).

Python: hermes_cli/nous_account.py:154,484 defaults repointed. The call path
(/api/oauth/account) already matched, so no path change was needed.

## 17. /api/nous/recommended-models (new)

minerva-monorepo/apps/portal/app/api/nous/recommended-models/route.ts.
Returns curated {paid,free}RecommendedModels: [{modelName}] plus the four
compaction/vision picks ({modelName} | null), every id a router wire id the
router actually serves. Curated by hand, not derived — a recommendation is a
human pick. Free vision is 
ull (no free-tier model advertises vision input;
null beats a guess, and the client already handles it).

Python: hermes_cli/models.py:379,416 fallbacks repointed. The fetch path
(/api/nous/recommended-models) already matched.

## 18. /api/billing/* (new: 2 reads + 7 typed stubs)

Reads are adapters over agencies/subscriptions/ledger, with tier rows from
@minerva/billing (the same source the portal's own /plans renders, so the
desktop, website and API can never disagree on a price):

- GET /api/billing/state — balance, usage, org, role; card/charge_presets/
  monthly_cap/uto_reload are null/empty, can_charge and
  cli_billing_enabled are false.
- GET /api/billing/subscription — plan, tiers, usage; can_change_plan false;
  context is personal/	eam from member count.

Mutations (charge, charge/[id], uto-top-up, subscription/preview,
pending-change PUT/DELETE, subscription/upgrade) return typed 501
{"error": "endpoint_unavailable"} with a portal_url, via the shared
pp/lib/billing-unavailable.ts helper. There is no card processor behind this
API — top-ups and plan changes happen on the website (/manage-subscription),
where payment completes in the browser. A typed refusal lets the backend map it
to the "go to the portal" action instead of crashing on an HTML 404; the
credential is still validated first, so unauthenticated callers learn nothing.

Python: hermes_cli/nous_billing.py:19 default repointed. Call paths already
matched.

## 19. /api/anonymous/* (new: create, token, promotion-intent, promotion-status)

Guest access without sign-up, backed by a new portal_anon_grants table
(migration  38_portal_anon_grants.sql — grant-hash only, salted IP throttle,
RLS with no permissive policies, safe to re-run).

- create returns {user_id, org_id, token, idle_ttl_days}; the token starts
  with non_ (the client requires the prefix) and is shown once.
- 	oken exchanges once for {access_token, expires_in, inference_base_url,
  user_id, org_id}. The access token IS the guest router key (opaque to the
  client, which falls back to expires_in for expiry and defaults the tier to
  anonymous). Replays report consumed without minting a second key.
- promotion-intent links a grant to a device flow the user started elsewhere;
  promotion-status observes that flow (pending/completed/denied/
  expired). Completion is observed, not performed — the device approval mints
  the real credential and the client settles onto it.

The ABBBLE guest model is single-step (mint a key) where Nous was four-step
(create → token → promotion-intent → promotion-status with account transfer).
The four endpoints preserve the client's expected shapes; what changes is that
there is no account transfer server-side to observe beyond the device approval.

Python: no change needed — non_auth.py resolves via the shared default
(already ABBBLE), and the response shapes match what its parsers require
(non_ prefix, ccess_token presence, claim_code presence).

## 20. OAuth authorize + token + JWKS (new)

Full authorization-code + PKCE server for first-party clients (the local
dashboard), because the dashboard plugin verifies ud = bare client_id,
iss = portal origin, and oauth_contract_version = 1 against JWKS:

- Migration  39_portal_oauth.sql: portal_oauth_clients (registered
  client_ids with exact redirect URIs — no open registration),
  portal_oauth_codes (single-use, 10 min, PKCE-bound), and
  portal_oauth_refresh_tokens (24h, rotating; presenting a consumed token
  revokes the chain, which is how a stolen refresh is contained). Seeds the
  minerva-dashboard client with loopback redirect URIs. Safe to re-run.
- GET /oauth/authorize validates client/redirect/challenge, sends unsigned
  users to login (with 
ext back), signed-in users to /oauth/consent.
  Malformed requests are JSON errors, never redirects to unregistered URIs.
- /oauth/consent renders what the client asked for; the form POSTs the
  decision back. Deny redirects with ?error=access_denied.
- POST /api/oauth/token (form-encoded, as OAuth clients send): code exchange
  (verifies liveness, PKCE, redirect binding, then consumes) and refresh
  rotation (link-then-consume ordering so a crash never strands the client).
  Access JWTs carry exactly the claims the plugin checks.
- GET /.well-known/jwks.json publishes the public key (cacheable; rotation
  is additive).
- pp/lib/oauth-jwt.ts: ES256 with node:crypto only (raw R‖S, not DER);
  key from OAUTH_JWT_PRIVATE_KEY_PEM, stable kid = public-key thumbprint.
  Documented in .env.example with the generation command.
- Login/signup pages now accept ?next= so an authorize flow interrupted by
  sign-in resumes instead of landing on /minerva.

Python: plugins/dashboard_auth/nous/__init__.py:33 default repointed. Its
_token_url (/api/oauth/token) and _authorize_url (/oauth/authorize)
paths already match the new routes.

## 21. Artifact mirror (ops, not code)

pm/artifact-mirror.json, scripts/install.sh, scripts/install.ps1 still
point at hermes-assets.nousresearch.com/upstream/sha256/* because those 10
pinned blobs must EXIST on the new host before the flip — otherwise the
installer breaks. Mirror each object byte-for-byte, verify SHA-256, then flip:

\\\
for digest in 0643b9fb… 0db54010… 4343217d… 4c9f5226… 546f7f8a… \\
              600cf9a7… b23350c7… b365da79… bb66cb52… fa513fca…; do
  curl -fsSL \"https://hermes-assets.nousresearch.com/upstream/sha256/\\" \\
    -o "/srv/minerva-assets/upstream/sha256/\"
  echo "\  /srv/minerva-assets/upstream/sha256/\" | sha256sum -c -
done
\\\

(Full digests in scripts/install.sh:179-204 and install.ps1:83-102; the
minerva-assets app serves any key under 
eleases/ and, with
MINERVA_ASSETS_ROOT pointed at the same tree, these paths resolve without a
code change.) Only after all ten verify: flip the three origins, then the two
install-e2e workflow defaults (bootstrap installer — a separate artifact class
the origin does not serve; those two stay until the setup binaries are
published to the new host).

## 22. Deliberately still on Nous

| Item | Reason |
|---|---|
| DEFAULT_NOUS_WELCOME_URL (welcome-api.nousresearch.com) | Free-tier anonymous inference host. The ABBBLE guest model mints router keys instead of JWTs, so there is no welcome-host equivalent; changing it would point guest inference at a host that cannot serve it. Retire with the guest flow, not before. |
| models.py recommended-models *path* | Now served by §17; the path itself (/api/nous/recommended-models) is the contract and stays. |
| hermes-agent.nousresearch.com (docs/skills/catalog), *.agents.nousresearch.com (Cloud fleet), discord.gg/NousResearch | Different services, not the portal. |

---

# Session 4 — migrations 034–039 applied

\pnpm --filter @minerva/database db:generate\ (Session pooler, \DATABASE_URL\
from \minerva-monorepo/.env.local\) applied 6 migrations: 034 (fixed, see
below), 035, 036, 037, 038, 039. Verified: all 5 new tables exist with RLS on,
\minerva-dashboard\ OAuth client seeded, all six recorded in
\_minerva_migrations\.

## 034 ordering bug (pre-existing, found by the run)

\ 34_portal_tiers.sql\ updated rows to \'plus'\ while the 030 CHECK
constraint (\'free','pro','agency'\) was still in place — every touched row
failed with "new row violates check constraint". Fixed by reordering only
(drop both old constraints → migrate data → add new constraints); the end
state is identical. The failed attempt rolled back cleanly (one implicit
transaction) and was never recorded, so the retry ran the corrected file from
scratch. Same latent bug shape existed for \gencies\ in the same file.

## Notes

- The direct \db.*.supabase.co:5432\ hostname does not resolve from here;
  migrations require the **Session pooler** (\ws-0-*.pooler.supabase.com:6543\).
  Transaction-mode poolers reject the multi-statement files; Session mode is
  required, matching the runner's \max: 1\ comment.
- Guest keys now stamp \expires_at\ (24h) in both \nonymous/token\ and
  \portal/guest/mint\, matching the lifetime the clients are told. The router
  already enforces the column; previously the rows lived forever.


---

# Session 5 — router deploy fix, portal auth, inference migration, welcome-api

## 23. Router Vercel build fix

Vercel failed with 19 errors, all one root cause: `@minerva/billing` and
`@minerva/database` hand out TypeScript source (`exports` points at
`./index.ts`), and the router compiled that source under its own `NodeNext`
options — where extensionless ESM imports are a hard TS2835 error. Every
TS2305 "has no exported member" was fallout; none was a real missing export.

- `apps/router/tsconfig.json`: `module`/`moduleResolution` NodeNext to
  ESNext/bundler. Matches both runtimes (Docker runs via tsx, Vercel bundles
  the function) and matches what `packages/*/tsconfig.json` already use.
- `turbo.json` `globalEnv`: added the 9 vars Vercel warned would otherwise be
  unavailable to the application.
- `apps/router/public/robots.txt` (new): the router is API-only, so no static
  site is ever produced and Vercel's required Output Directory did not exist.
  `Disallow: /` — an API service is not a website; `/api/*` still hits the
  function.

Verified: reproduced the exact errors locally, then `turbo run build
--filter=@minerva/router` reports 2 successful; the app boots (`GET /health`
returns 200); billing tests pass 2/2. Vercel project itself still pointed at
the wrong repo when diagnosed — Repository must be the product repo with Root
Directory at the vendored monorepo, or fixed code never deploys.

Left as a follow-up: `packages/database` declares `"turbo": {"build":
{"outputs": []}}` while emitting to `dist`, and nothing consumes that `dist`.
That source-leaking shape is what made this bug class possible; pointing
exports at built output changes every consumer and belongs in its own change.

## 24. Portal auth: Google + GitHub only

Portal sign-in (shared `AuthCard` for `/login` and `/signup`) offered Microsoft
(Supabase `azure`) and a Continue with ChatGPT link alongside Google and
GitHub. Both removed; what remains is email OTP plus two real OAuth providers,
all through Supabase Auth.

- `app/components/auth-card.tsx`: `oauth()` narrowed to Google and GitHub.
  Google sends scopes `openid email profile` with `access_type: offline` and
  `prompt: consent`; GitHub sends `read:user user:email`. Per-provider busy
  state included.
- `app/auth/callback/route.ts` (new): exchanges `?code=` for a session and
  redirects to a validated `?next=` (internal paths only). Previously every
  flow redirected straight to `/minerva`, so the session was never established
  server-side.
- `app/login/page.tsx`, `app/signup/page.tsx`: accept `?next=` and pass it
  through, so an authorize flow interrupted by sign-in resumes instead of
  landing on `/minerva`; callback failures arrive as `?error=` and render on
  the form.
- `app/help/page.tsx`: copy now reads Email plus Google/GitHub.

Verified: `tsc` clean, `eslint` clean, `next build` registers the callback
route plus login and signup.

Dashboard action that code cannot do: Supabase → Authentication → Providers —
enable Google and GitHub (Azure can now be switched off), with redirect URLs
for the portal host plus localhost in the allow-list, or every flow fails with
a redirect error no code change can fix.

## 25. Inference link to Minerva router, single provider

The desktop never calls inference directly; the backend provider registry does.
The `nous` row was labelled "ABBBLE Portal" while its inference URL pointed at
the Nous inference API, and the portal-host allowlist silently fell back any
stored ABBBLE URL to Nous.

The row keeps its id — hundreds of files key on the `"nous"` provider id, so
renaming it would be a migration rather than a rebrand. The id is just a key;
everything it resolves to is now ABBBLE. There is no second Nous provider.

- `hermes_cli/auth_constants.py`: portal default now points at the ABBBLE
  portal host, inference default at the Minerva router `/v1`. The welcome-host
  default was left for §26, which retires it properly.
- `hermes_cli/web_routers/oauth.py`: the `"nous"` starter switched from the
  Nous device-code flow (whose token endpoint does not exist on the ABBBLE
  portal) to the ABBBLE device flow. A URL-only repoint would have broken
  sign-in entirely; the flow had to move with the URLs. The poller travels
  with the session, so in-flight logins are unaffected; old refresh-token
  sessions decay naturally and re-login through the new flow.
- `hermes_cli/auth.py`: the new portal host admitted to the allowlist and the
  old Nous portal host removed — stale stored Nous URLs now fall back to
  ABBBLE (migration) instead of working against Nous. The stale-host migrator
  only knew the old API host, so this fallback is the path old installs
  actually take.
- `hermes_cli/auth_nous.py`: the router host admitted to the JWT-forwarding
  allowlist (refresh responses naming it would otherwise be rejected);
  legacy Nous hosts kept so in-flight sessions refresh instead of breaking.
- Four more inference defaults saying the same thing (`providers.py`,
  `models_pricing.py`, `agent/auxiliary_client.py`, `agent/usage_pricing.py`).
- `plugins/model-providers/nous`: base URL to the router, display name to
  Minerva, signup to the portal; registry name and old aliases kept so
  existing configs resolve.
- `plugins/dashboard_auth/nous`: default portal URL repointed (its token and
  authorize paths already match the new OAuth routes).

Verified by import: the registry `nous` entry resolves to the ABBBLE portal
plus the router `/v1`, and both starters map to the ABBBLE flow. Tests
asserting old defaults updated; everything passing explicit URLs (refresh and
poll mocks, JWKS fixtures, host-matcher units, the client-rebuild mock) left
alone — those test logic, not defaults.

Deliberately not repointed (no ABBBLE equivalent exists; changing them breaks
the feature instead of migrating it): the billing API surface, the model
recommendations path, guest promotion in `anon_auth`, the artifact mirror plus
installer mirrors (objects must be mirrored first), and the other Nous hosts
(agents fleet, docs and skills site, support chat link), which are different
services.

## 26. Welcome-api (new app: `minerva-monorepo/apps/welcome-api`)

The last Nous default was the free-tier fallback host. The guest model here
mints router keys rather than JWTs, so there is no welcome-host equivalent to
adopt — instead there is a new origin for the fallback to point at.

Design: a policy gate in front of the router, not a second inference engine.
It authenticates the guest credential, enforces free-models-only, then relays
to the router with the caller's own Authorization header intact, so metering,
ledger and attribution land exactly as a direct call. No upstream credentials
held, no ledger rows written. That matches why the welcome host exists at all:
the Python fallback needs a stable origin whose only promise is free tier.

- `src/policy.ts`: Bearer must be an active, unexpired router key whose agency
  has no paid subscription — paid keys are rejected (serving them free models
  would silently downgrade what they paid for). Requested model must be in the
  free set (same variable plus wire-ID format the billing package uses; either
  spelling the router would honour), else 402 with the allowed list — the same
  code the router returns, so clients need no second error path. Omitted model
  passes through (the router's free meta-router always resolves inside the
  free set).
- `src/app.ts`: health, models (free only, no prices — the price here is
  always zero), chat completions streaming and not; malformed JSON is a local
  400, never a relayed 502; hop-by-hop headers stripped, request id preserved
  for idempotent retries.
- Entry points mirror the router (`src/index.ts` for Docker/tsx,
  `api/[[...route]].ts` for Vercel) including the corrected relative depth and
  bundler module resolution from §23, plus Dockerfile, vercel config, env
  example and README.
- Python: welcome default now points at the new host; the welcome-host set
  contains only it (which is what makes route pinning, model pinning and
  free-tier banners trigger); the new host admitted to the JWT-forwarding
  allowlist; 14 test fixtures updated (all use it as "a welcome-host URL",
  which is exactly what routing logic keys on — paid fixtures left alone
  since not-welcome is their whole job).

Verified: typecheck clean; `scripts/smoke.mjs` boots the real server against
stub Supabase plus stub upstream — 13 of 13 green: health, free-only catalog,
the three 401 shapes, paid-key rejection, non-free 402 with allowed list,
byte-identical relay with credential and request id forwarded intact, both
model-id spellings, omitted model, malformed JSON rejected locally. Source
tree has zero remaining references to the old welcome host; the cross-refusal
message tests now simulate the new server telling clients to use the new host,
which is what a real refusal will say.

## 27. How to verify this session

Router (the exact Vercel failure, reproduced then fixed):

    pnpm turbo run build --filter=@minerva/router   # was 19 errors, now 2 successful

Portal auth:

    cd minerva-monorepo/apps/portal && npx tsc --noEmit && npx next build
    # registers the auth callback; login and signup accept ?next=

Provider resolution (product repo):

    python -c "from hermes_cli.auth import PROVIDER_REGISTRY as r; n=r['nous']; print(n.portal_base_url, n.inference_base_url)"
    # ABBBLE portal host plus router /v1

Welcome-api:

    cd minerva-monorepo/apps/welcome-api && npx tsc --noEmit && node scripts/smoke.mjs
    # 13 of 13 against stub Supabase plus stub upstream

Welcome fallback:

    python -c "from hermes_cli import anon_auth; from hermes_cli.auth_constants import DEFAULT_NOUS_WELCOME_URL as u; print(u, sorted(anon_auth.welcome_hosts()), anon_auth.route_is_welcome_host(u+'/v1'))"
    # new host, single-entry set, True

---

# Session 6 — AGENTS.md: fork identity + edit log rule (2026-10-05)

Two additions to the root `AGENTS.md`, no code touched:

- Fork notice under the title: this tree is a Minerva Agent clone/fork
  rebranded as Minerva (`github.com/abbbleco/minerva`, branch `main`), with
  product identity (names, default origins, provider defaults) pointing at
  ABBBLE infrastructure. Inherited engineering rules apply unchanged; upstream
  paths/accounts/hosts named in rules read as their fork equivalents.
- New bullet in Commits/Merges/PRs: every edit session that changes tracked
  files must append a dated `CORE_EDITS.md` section (what changed and why;
  never rewrite or delete earlier sections), covering renamed identities and
  origins, added endpoints with contracts, migrations written and applied or
  not, deliberate non-changes with reasons, and exact verify commands plus
  results.

Verify: `git diff --stat -- AGENTS.md CORE_EDITS.md` shows only these two files.

---

# Session 7 — welcome-api Vercel output dir (2026-10-05)

Same failure mode as the router in §23: Vercel requires an Output Directory
(\public/\) after the build, but the app is API-only (Hono behind
\pi/[[...route]].ts\) so nothing ever created one — and git does not track
the empty scaffolded \public/\ dir, so Vercel's clone had no \public/\ at
all.

Fix, mirroring §23: \minerva-monorepo/apps/welcome-api/public/robots.txt\
with \Disallow: /\ (API service, not a website; \/api/*\ still hits the
function). One file, invisible to \	sc\ (include globs are \**/*.ts\ only).

Verify: redeploy; the \No Output Directory named "public"\ error clears the
same way the router's did.

---

# Session 8 — function timeout 60 to 240, router + welcome-api (2026-10-05)

Long chat streams were at risk of being killed mid-stream at the old 60s
ceiling (the welcome-api relay timeout is 300s, but the function dies first,
so the function limit was always the real ceiling).

Set to 240 in all four places that must agree (route export + \ercel.json\
functions block, per app): \pps/router/api/[[...route]].ts\,
\pps/router/vercel.json\, \pps/welcome-api/api/[[...route]].ts\,
\pps/welcome-api/vercel.json\. The welcome-api config previously read 65
while everything else read 60 — aligned to 240 with the rest rather than
preserved.

Verified: welcome-api \	sc\ clean, router \	ypecheck\ exit 0. Change is
numeric literals only; no behavior change besides the ceiling.

---

# Session 9 — Agency tier card + contact-sales via Mailtrap (2026-10-05)

Plans page gains a full-width AGENCY card (the sales-led legacy tier: custom
volume, invoicing, onboarding — no self-serve Subscribe button, a conversation
instead) with an inline contact form plus a mailto:sales@abbble.co.za fallback.

- \minerva-monorepo/apps/portal/app/plans/agency-card.tsx\ (new, client):
  two-column card (pitch + form); fields name / work email / company / team
  size / notes; per-button busy state; success panel; honeypot field rendered
  invisibly and never tabbable.
- \minerva-monorepo/apps/portal/app/api/contact-sales/route.ts\ (new):
  strict validation with small caps; honeypot accepted-and-discarded with
  success so bots cannot probe the shape; per-IP throttle (5/hour) backed by
  a hash-only table; delivery via Mailtrap sending API (fetch, no SMTP to
  hold open on serverless). Submitter goes in Reply-To header + body; sales
  replies to the human, never the no-reply sender. Missing Mailtrap config is
  an explicit 503 naming the email fallback.
- \packages/database/migrations/040_portal_contact_requests.sql\ (new, NOT
  yet applied): ip_hash + created_at only — never names, emails or messages.
  RLS on, no permissive policies, safe to re-run.
- \.env.example\: MAILTRAP_API_TOKEN (server-only), MAILTRAP_FROM_EMAIL
  (must be a Mailtrap-verified sender or every send is rejected — dashboard
  step, not code), MAILTRAP_FROM_NAME, SALES_TO_EMAIL (default
  sales@abbble.co.za).

Verified: tsc 0, eslint 0, next build registers ƒ /api/contact-sales; live
against \
ext start\: honeypot → 201 ok, bad email → 400, valid-but-uncon-
figured → 503 with the fallback message, /plans → 200 rendering the card.
The actual Mailtrap send needs a token and cannot be exercised from here.

---

# Session 10 — migration 040 applied (2026-10-05)

Ran \pnpm --filter @minerva/database db:generate\ equivalent
(\
ode packages/database/scripts/migrate.mjs\ with pooler DATABASE_URL):
\ 40_portal_contact_requests.sql\ applied, 1 migration. Verified afterwards:
table present, RLS on, columns exactly \id, ip_hash, created_at\ (no PII
columns by design), recorded in \_minerva_migrations\. The contact-sales
throttle behind \/api/contact-sales\ is now live.

---

# Session 11 — premium features plan (docs only, 2026-10-05)

New file \docs/premium-features-plan.md\ (new \docs/\ directory; the
Docusaurus site under \website/docs/\ is user-facing, so a build plan does
not belong there). Comprehensive implementation plan for five premium
features — Feeds, Ideas, Goals, PRDs, website form intake API — ordered by
dependency (Phase 0 shared foundations first, then 1 Ideas, 2 Feeds, 3 Goals,
4 PRDs, 5 form intake), each with data model, backend, UI, tests and
acceptance criteria plus cross-cutting rules (premium gating, i18n, repo test
law, no core growth, intake privacy).

Grounded in existing surfaces before writing: Bots roster pane
(\pps/desktop/src/plugins/minerva-bots/\), goal state machine
(\hermes_cli/goals.py\ + \goal_command.py\), kanban, cron scheduler,
gateway platform intake, billing entitlement, and the Qontxt
\pp/api/v1/intake/route.ts\ proxy pattern that Phase 5 mirrors. No code
changed; status line in the doc reads planning.

---

# Session 12 — premium model policy (docs only, 2026-10-05)

PRD creation (and all premium-feature model work) runs on the user's
configured provider/model, never a pinned model. Recorded in
\docs/premium-features-plan.md\ as a cross-cutting rule plus one-line
amendments in Phases 2 (summarizer), 3 (judge) and 4 (triage classifier,
drafting writer): invoke through the standard model-call path with its
fallback chains; if the configured provider lacks a needed capability,
degrade with a visible marker, never silently substitute.

Verified Phase 0 already complies: no model ids, provider names or pinned
defaults in \hermes_cli/intake.py\, \prd.py\, \ttachments.py\ or the
three \src/lib\ mirrors; audio goes through the configured STT provider
(\	ranscribe_audio(path, source="intake")\, model unset); images defer with
\
eeds_model_analysis\ for in-turn vision instead of calling any model.

---

# Session 13 — Phase 0 premium foundations (2026-10-05)

Entitlement (renderer \src/lib/entitlement.ts\ + tests; backend
\hermes_cli/nous_billing.py::PREMIUM_TIERS/is_premium_tier/current_tier_id/
require_premium_tier\ + \	ests/hermes_cli/test_premium_entitlement.py\):
paid tiers pass, everything else raises \PremiumRequiredError\
(\error="premium_required"\); both sides assert the identical tier set and
fail closed on unknown tiers. Renderer answers visibility, backend answers
access; the gate takes already-fetched state and never performs I/O.

Schemas: \hermes_cli/intake.py\ (IntakeEvent/IntakeAttachment, validation,
\rom_message_event()\ mapping only public MessageEvent fields —
\
aw_message\ never survives) + \	ests/hermes_cli/test_intake.py\;
\hermes_cli/prd.py\ (PrdDocument, draft→in_review→approved/rejected with
history audit, \	o_markdown\) + \	ests/hermes_cli/test_prd.py\; TS mirrors
\src/lib/intake.ts\ + \src/lib/prd.ts\ (validators) + tests.

Pipeline: \hermes_cli/attachments.py\ dispatcher (audio→configured STT,
text docs inline, images/non-text deferred with \
eeds_model_analysis\;
never raises, never inlines bytes, remote non-text decided from metadata
without downloading; SSRF guard: http(s) only, 25MB/30s caps) +
\	ests/hermes_cli/test_attachments.py\. No model ids or provider pins
anywhere (model policy, Session 12).

Verified: renderer tsc 0; vitest 37 passed (entitlement/intake/prd); Python
24/24 via shim runner (pytest unavailable in .venv, env must not be mutated).
Plan status line advanced to Phase 1.

---

# Session 14 — Phase 1 Ideas pane (2026-10-05)

New plugin \pps/desktop/src/plugins/minerva-ideas/\ (auto-discovered via
\contrib/plugins.ts\ glob, zero registry edits): \data.ts\ (12 cards,
structure-only; all verbal copy in locale bundles), \i18n.ts\ (full en,
chrome-only ja/zh/zh-hant with card bodies falling back to en per the
established chain), \launcher.ts\ (fresh session + composer draft, slash
starters through standard dispatch — one mechanism, no second dispatcher),
\ideas-pane.tsx\ (search, premium lock → shared billing-settings recovery),
\plugin.tsx\ (sessions-strip dock mirroring Bots).

Core touch: \common.ideas\ added to core catalog (en, types, de/es/fr/ja/ru/zh;
ar/zh-hant fall back). Uniform launch = new session + draft; user reviews and
sends, nothing executes on click.

Verified: renderer tsc 0; 68 tests pass across 8 files (pane render incl.
search/lock/upsell, launcher order + lock matrix, catalog invariants, i18n
completeness, entitlement/intake/prd mirrors); core i18n completeness 24 pass.

---

# Session 15 � Instagram feeds provider (2026-10-05)

Instagram joins the feeds provider table beside Facebook. Same token-only UX:
paste a token in the connect dialog, validate, poll. Graph API constraint is
load-bearing: media lives under the Instagram Business/Creator account id, so
the provider auto-discovers it via /me/accounts (first Page with a linked
instagram_business_account wins) on every poll � no cached ids to go stale on
relink; no linked account raises ProviderAuthError with the Business/Page
requirement spelled out (Reconnect, not backoff). Captions stand in for body
text (no video transcription); caption-less media skipped (no derivable title),
same rule as empty Facebook posts.

Backend (hermes_cli/feeds.py): fetch_instagram_feed + validate_instagram_token
+ _discover_instagram_account shared by both; register_provider("instagram").
_facebook_api gained a product: str = "Facebook" param so Instagram errors read
"Instagram rejected the credential" instead of Facebook. New PROVIDER_VALIDATORS
table (facebook, instagram) with register_validator(); the validate RPC reads
the table � a third provider adds rows, never branches. Sources list, provider
status, and connect/disconnect all already read known_providers()/
provider_token_env() (FEEDS_INSTAGRAM_TOKEN derives automatically).

Renderer (apps/desktop/src/plugins/minerva-feeds/): i18n.ts gains
providerInstagram + tokenHelpInstagram in type + all 4 locales (en/ja/zh/
zh-hant; FeedsMessages now exported); feeds-pane.tsx replaces both provider
ternaries with key tables (PROVIDER_LABEL_KEY, TOKEN_HELP_KEY) + exported
providerLabel()/tokenHelp() helpers � unknown ids fall through to the raw id /
generic placeholder. Picker, env bridge, and status were already generic.

Tests: 6 new Python (discovery+media mapping, end-to-end poll, unlinked-account
auth error, missing-credential reconnect, validate ok/empty/unlinked) with a
sequenced urlopen fake for the two-call poll; 2 new vitest (label/help lookup
matrix incl. unknown-provider passthrough).

Verified: renderer tsc 0; vitest minerva-feeds 12/12, catalog+panes 23/23;
Python 31/31 via shim runner.
---

# Session 16 � Phase 2 cron background polling (2026-10-05)

Phase 2's last open item: polls only fired from the pane. Now one `no_agent`
script job per profile (`Feeds background poll`, every 15m) runs the due
poll; per-source intervals + backoff stay in `poll_due`, so the tick is
frequent and each source still polls on its own cadence.

New: `cron/scripts/feeds_poll.py` (`run()` with the poll-RPC seams �
premium gate, `poll_due`, up to 5 ingest briefs via `call_llm` � plus
`main()`). Success prints NOTHING (empty stdout is the scheduler's silent
signal; unread counts update quietly in the pane, never via delivery); exit 0
covers non-premium, no-sources, and per-source failures (degraded on the
source row); only unexpected internals exit 1. New: `hermes_cli/
feeds_cron.py` (shim install + `sync_poll_job` reconcile: create on first
enabled source, pause-with-our-reason when none remain, resume only our own
pause, user-paused jobs never touched, foreign file under our shim name blocks
install fail-safe). The profile script is a version-stamped 5-line shim
importing the repo logic, so checkout updates apply without reinstalls. Router
add/patch/remove endpoints call sync after mutation; sync never raises, so a
broken cron store can't break source management.

Verified: 9 new tests in `tests/hermes_cli/test_feeds_cron.py` (sync matrix
+ script run/skip/model-failure/exit paths, real cron.jobs records, injected
fetcher/complete_fn); full feed suite 40/40; router + script imports OK.
Plan status advanced to Phase 3.

---

# Session 17 — Phase 3 Goals (2026-10-05)

Tracked goals with agent-detected completion. Extends the existing /goal
machine (`GoalManager`/`GoalState`/`GoalContract` + `dispatch_goal_command`)
rather than replacing it: the session loop stays the *execution* engine (one
active goal per session); a new per-profile *tracking* layer adds plural named
goals, an audit history, a confirmation inbox and a judge hook.

Backend — new `hermes_cli/goal_registry.py` (storage + transitions + migration
+ binding + detection + kanban bridge). One `state_meta` key
(`goals:registry:v1`) under the profile home, so profiles stay isolated and no
new DB is introduced. Statuses active/paused/pending-confirmation/complete/
abandoned with a legal-transition table; every change appends a history row
(trigger + detail + evidence) through the single `transition()` chokepoint.
`confirm`/`dismiss` are pending-only. Legacy single session goals
(`goal:<sid>` rows) migrate once per home per process (active/paused only).
Detection (`detect_completions`) proposes, never completes — except above a
high threshold when the default-off `goals.tracking_auto_complete` opts in
(`reopen` = undo); evidence must be an exact substring of the turn or nothing
is proposed; a turn with no tools never spends a judge call. `track_turn` +
`turn_tool_names` derive the tools-ran gate from the turn's own messages
(bounded by the last user message), so all three surfaces share one rule.
`dispatch_to_kanban` mints a work item (idempotency key = goal id) and records
the link — explicit, never automatic.

Wiring — `GoalManager.set/clear/mark_done/pause/resume` and the loop's own
`done` branch (`evaluate_after_turn`) call advisory `_tracking_bind(...)`
helpers that swallow every failure, so tracking can never break the goal loop;
the bound entry mirrors the session goal's status. Turn-end detection hooked
into all three post-turn sites: gateway `gateway/run_goals.py`
(`_post_turn_goal_tracking`, off-loop via `_run_in_executor_with_context`,
skips internal turns, notice via the existing post-delivery path), TUI
`tui_gateway/prompt_turn.py` (`_after_complete_turn`), CLI
`hermes_cli/cli_loops_mixin.py` (`_maybe_track_goals_after_turn`, registered in
`_tui_after_turn`). `/goal create|list|show|complete|abandon|confirm|dismiss|
reopen|dispatch` added to `dispatch_goal_command` (adapters only, no new
parser); `is_goal_control` covers the new verbs.

REST — new `hermes_cli/web_routers/goals.py` (premium-gated like feeds,
profile-scoped, `asyncio.to_thread`): list/create/show + complete/abandon/
pause/resume/confirm/dismiss/reopen/dispatch; mounted in `hermes_cli/
web_server.py`.

Renderer — new `apps/desktop/src/plugins/minerva-goals/` (plugin.tsx,
shared.ts, i18n.ts en/ja/zh/zh-hant, goals-pane.tsx with status chips, the
confirmation inbox, and per-status actions) + `apps/desktop/src/api/goals.ts`.
`common.goals` added to the core i18n catalog (types + all 7 locales).

Tests: `tests/hermes_cli/test_goal_registry.py` (26 — CRUD, transitions,
pending-only guards, migration, detection fixtures clear-complete/close-but-not/
no-tools/bad-evidence/paused/auto-complete/threshold, config invariant +
clamp + garbage fallback, /goal parity, kanban idempotency) and
`tests/hermes_cli/test_goals_router.py` (5 — HTTP E2E incl. 402 gate);
`apps/desktop/src/plugins/minerva-goals/*.test.tsx` (13 vitest).

Verified: Python 31/31 via the shim runner; vitest minerva-goals 13/13,
i18n 76/76 (catalog completeness), contrib 50/50; web server mounts all 10
`/api/goals` routes (OpenAPI-confirmed); legacy goal loop + /goal verbs
re-checked against the new bindings. Plan status advanced to Phase 4.

---

# Session 18 — startup crash fix: dangling `methods_feeds` import (2026-10-05)

`minerva`/desktop backend failed to start with a deeply nested
`fastapi.routing.merged_lifespan` traceback whose root was
`ImportError: cannot import name 'methods_feeds' from 'tui_gateway'`.

Root cause: the Phase-2 (feeds) work added `methods_feeds as _methods_feeds`
to BOTH the `from . import (...)` block and the `for _m in (...): _m.register(...)`
tuple in `tui_gateway/server.py`, but `tui_gateway/methods_feeds.py` was never
created. The module body therefore raised at import; because the failure hit
line ~3647 (before the tail of the module), the `atexit` `_shutdown_sessions`
callback then raised `NameError: _flush_sessions_before_exit` on the way out —
pure fallout, not a second bug.

Why remove rather than create the module: feeds is an HTTP REST surface
(`hermes_cli/web_routers/feeds.py` + `apps/desktop/src/api/feeds.ts` via
`hermesApi`, which is a path-based REST proxy). No surface calls any
`feeds.*` JSON-RPC method — verified by repo-wide grep — so a `methods_feeds`
module would be speculative infrastructure, which the footprint ladder
rejects. Reverted the two added lines to match the pre-feeds server.py.

Verification: `ws.app.router.lifespan_context` enters cleanly; a real
`uvicorn.Server` boot on a free port reports `started: True`, serves
`/openapi.json` 200 with all 10 `/api/goals` paths, and shuts down clean;
AST scan confirms every one of the 46 relative modules referenced by
`tui_gateway/server.py` exists; 11-module import smoke (tui_gateway.server,
hermes_cli.web_server, goal_registry/goal_command/feeds/feeds_cron,
web_routers.goals/feeds, gateway.run_goals, tui_gateway.prompt_turn,
cli_loops_mixin) all OK.

Note: the existing `tests/tui_gateway/test_tui_gateway_server.py` does
`from tui_gateway import server`, so the suite already catches this class of
break at import — it simply wasn't run before the commit. No new test added
(a source-scanning guard would be a change-detector).

Also noted: the editable install at
`%LOCALAPPDATA%\hermes\installs\…\workspace` is a stale 2026-10-03 snapshot
(no feeds/goals). A dev run resolves repo code with that venv's packages, so
the repo fix is what the running app picks up; a packaged/installed launcher
would need a re-provision to gain both this fix and the feeds/goals features.
---

# Session 19 � Phase 3 verify + goals-pane tsc fix (2026-10-05)

User completed Phase 3 on the Session-16 registry foundation (committed as
`f95e5269 feeds, ideas, goals`: detection, dispatch parity, REST router,
minerva-goals pane, kanban bridge, Sessions 17-18 logged, plan already at
Phase 3 done). Verification found renderer `tsc` red: 4x TS2554 in
`goals-pane.test.tsx` � the same untyped-`vi.fn` mock shape as the feeds
pane (zero-arg implementations invoked with args). Fixed by typing the mock
params (`_body: unknown` / `_id: string`); no production code touched.

Verified: renderer tsc 0; vitest minerva-goals 13/13; Python 34/34
(test_goal_registry + test_goals_router via shim). Fixture-based goal suites
(test_goals.py, gateway goal tests) remain CI-only � no pytest in .venv or
system python. Plan status already correct; no plan change.
---

# Session 20 � Phase 4 PRDs (2026-10-05)

The flagship: intake ? triage gate ? drafting ? review queue ? kanban, with
intelligence concentrated in triage (never a PRD per conversation) and the
Phase-5 form seam designed in, not on.

Backend � new `hermes_cli/prd_store.py` (intake log with cited-first prune
cap + PRDs + triage cases under `<home>/prds/`), `prd_triage.py`
(scalar-strength judge, thresholds in config not prompts, LLM dedupe against
capped PRD titles � no embedding client exists in-tree; unparseable fails to
watch), `prd_drafting.py` (writer with strict schema + citation validation;
section_sources ride the triage case, schema frozen), `prd_pipeline.py` (ONE
`ingest_intake` every surface shares � gateway hook, dashboard REST, future
portal; sync-store/async-triage split for the Phase-5 latency budget;
`review_prd` with auto-hop approve/reject; `dispatch_approved`
approved-only, idempotent via case link + history note + kanban
idempotency_key). Additive `PrdDocument.revise_section` (terminal frozen).
New `hermes_cli/prd_command.py` (list/show/approve/reject) wired as `/prd`
on CLI + gateway mixin + TUI method + `_IDLE_COMMANDS` + help subgroup +
regenerated desktop slash dump. Gateway turn hook in `run_goals.py`
post-turn table (skips internal + slash-command turns, announces only fresh
drafts once). Config: `prds` section (thresholds, debounce, writer tokens)
+ `auxiliary.prd_drafter`; triage rides the goal_judge transport (same
short-JSON shape). Privacy: no intake content in logs, enforced by construction.

Frontend � new `minerva-prds` plugin (auto-discovered): review section,
watching section, history, inline reject-reason + revise forms, paste-intake
form, dispatch button; `src/api/prds.ts`; `common.prds` in core catalog
(en + 6). File upload stays API-level (tested at REST); pane injects text.

Verified: Python 84/84 (pipeline incl. triage fixtures per outcome, drafting
citation rejects, review paths, dispatch idempotency x2, ingest seam, observe
gate, router E2E incl. file upload, registry suites unregressed); renderer
tsc 0; vitest minerva-prds + i18n 88/88; desktop-slash 24/24. Gateway/TUI
handler bodies compile-checked (no pytest in .venv � live suites are CI-only).
Follow-ups noted, not done: TUI turn-hook coverage (gateway only + manual),
pane file-picker, CLI turn-hook coverage.
---

# Session 21 � Phase 5 website form intake (2026-10-05)

The external funnel: agency-web form ? proxy ? portal upstream ? async drain
into the Phase-4 pipeline. Found the proxy + form already posting to a
nonexistent upstream � Phase 5 built the missing end, not a parallel one.

Portal (new `app/api/v1/intake/`): `_lib.ts` holds every decision
(validation matrix with per-field errors, site-key auth, per-key throttle,
store, queued list, ack) behind an injected store seam; three thin routes
(POST intake, GET queued, POST [id]/ack) only resolve the service client.
Keys REUSE `agency_api_keys` (purpose server, status/expiry enforced) � no
new key table, no mint UI; mint via existing POST /api/portal/keys. Throttle
5/hour/key + honeypot accept-and-discard mirror contact-sales. Migration 041
(`portal_intake_submissions`, RLS-locked, drain + throttle indexes) applied;
RLS gate green (41 migrations). Test runner: tsx + node:test per router
precedent (`test` scripts added to portal + agency-web package.json).

Agency-web: honeypot input (off-screen, unfocusable) + payload line; proxy
itself unchanged (forwards whole body � verified by test, plus a doc line on
the key requirement).

Python drain (new `hermes_cli/prd_forms.py`): queued ? ingest as
`website-form` (submission id = conversation = tracking id; contact in
thread context; media_url ? attachment ref) ? triage now ? ack done/failed,
per-submission isolation, silent skips (no key, lapsed premium, portal down).
Background job mirrors feeds_cron (own shim/script/schedule/reason); REST
status/enable/run on the prds router (literals registered before `/{prd_id}`
� FastAPI matches in order; that clash cost one debug round).
`MINERVA_INTAKE_API_KEY` registered in OPTIONAL_ENV_VARS (secret); base URL
is const + `MINERVA_INTAKE_BASE_URL` bridge.

Verified: portal tsc/eslint/build clean (routes registered), 10/10 upstream
tests (auth matrix incl. revoked/expired/publishable, validation, honeypot,
throttle + cross-key isolation, queue scoping/ordering, ack 404/400);
agency-web 4/4 proxy passthrough + eslint + build; Python 130/130 (all
premium suites incl. drain, e2e cited-source approval, forms-sync REST).
Deliberately deferred: portal console key-management page (API exists), pane
forms-sync toggle + file picker (REST exists).
---

# Session 22 � optional phone on form intake (2026-10-05)

Contact form gained an optional phone field, threaded through the whole
funnel: `ContactHero.tsx` input (`Phone (optional)`, `data-optional` so
the shared validator skips empties but checks format when filled) + payload
line; proxy forwards untouched (interface documents the field); portal
validates leniently (digits/spaces/+-.() only, empty omits) and stores it
(migration 042 applied); drain appends `tel <phone>` to the intake contact
line (no IntakeEvent schema change � rides thread_context like the email).

Verified: portal 11/11 + tsc/eslint clean; agency-web 5/5 + eslint clean;
Python forms 10/10.
---

# Session 23 � LEADS Phase 1 directory backend (2026-10-05)

New `hermes_cli/leads.py`: contacts DERIVED (sessions + pairing names +
website-form intake), never captured. Channel keys per plan (WhatsApp digit
JIDs with group-per-chat, Slack team+user, Discord/Telegram ids, form email);
bot and identity-less rows never become contacts; DM names track latest, group
names stick to chat title; snippets bounded with peer prefix; unread counts
inbound traffic after last_read (unknown reads zero); muted sinks in sort,
filtering stays read-time; overrides (mute/pin/note) in state_meta. Form
phones parse only the drain's own `tel` contact-line format. Three defects
caught by tests before merge (missing peer prefix, group naming, muted sort)
plus two test bugs.

Verified: 15/15 (pure derivation matrix + real-DB overrides round-trip and
empty-directory read). Plan doc advanced to Phase 1 done. Next: read REST +
reply endpoint (Phase 2/3).
---

# Session 24 � LEADS Phases 2+3 read REST + reply (2026-10-05)

`hermes_cli/web_routers/leads.py` mounted in web_server: GET /api/leads
(+ platform filter), GET /api/leads/{id} (contact + bounded recent messages
across DM channels), PATCH override (mute/pin/note, real meta writes), POST
/api/leads/reply. Reply resolves contact ? newest DM channel ?
`_resolve_platform_config` + `_authorize_relay_target` +
`_send_to_platform` (the sanctioned standalone path: chunking + senders
reused, target from OUR rows never the client); groups 400 read-only, form
leads 400 (reply by email), unknown platform 409, delivery failure 502 with
sanitized detail; success touches last_read_at. Literals registered with
param routes in safe order (no /{id} swallow � reply/list are method+shape
distinct, verified by route inspection).

Verified: 22/22 (15 derivation + 7 router: gate, filter, 404s, override
persist, newest-DM send + mark-read, validation matrix, relay/config/send
failure mapping); web_server imports clean. Pane (Phase 4) next.
---

# Session 25 � LEADS Phase 4 pane + cross-channel hints (2026-10-05)

`minerva-prds`-pattern `minerva-leads` plugin (auto-discovered): list with
search + channel chips + unread dots, muted section, master-detail with
bounded messages, two-step confirmed reply box (group/form read-only notes),
contact info with mute/pin/note editing; `src/api/leads.ts`;
`common.leads` in core catalog (en + 6); pane hardened with `?? []` reads
against older backends. Plus cross-channel `also_on` hints: backend matches
shared emails/phones (WhatsApp key digits populate phones, making WA?form
links real), REST + pane display, i18n � 4.

Verified: Python 24/24, tsc 0, vitest 87/87 (incl. i18n completeness).
Repairs along the way: three test-query bugs, one eaten test-def line, one
removal-instead-of-harden edit (all caught before green). Remaining plan
Phase 5: manual merge, intake deep links.
---

# Session 26 � LEADS Phase 5 merge + intake links (2026-10-05)

Manual merge (explicit, lossless, reversible): `merge_contacts`/
`unmerge_contact` validate (self/empty/target-merged rejected; cycles
structurally impossible), fold at read (channels/emails/phones union, newest
snippet, summed unread, widest span; sources vanish, targets gain
`merged_from`). REST PATCH takes `merged_into` (merge returns target,
unmerge restores source; merged-away ids 404 with the target named; re-link
idempotent). Form deep link: GET intake events per contact (bounded, capped).
Pane: merge picker (excludes self), unmerge rows, intake viewer for form
contacts; hardened `?? []` reads; 8 i18n keys � 4.

Verified: Python 30/30, tsc 0, vitest 90/90. LEADS plan closed (all 5
phases). Repairs: merged-away 404 vs unmerge action (restructured PATCH),
re-link idempotency expectation, two eaten test-def lines, one
removal-instead-of-harden, TS/backend contact_id shape alignment.
---

# Session 27 � portal device approve without agency (2026-10-06)

Auth debugging (localhost:3000/?code= loop) traced to Supabase project Site
URL still on localhost (fixed in dashboard, not code). Follow-up product fix
in `apps/portal/app/api/portal/device/approve/route.ts`: device connect no
longer 403s on missing agency membership. No membership rows at all ?
auto-provisions a personal agency (owner) and proceeds; suspended/invited rows
keep the refusal (no laundering); viewer-only keeps editor-required. Downstream
key/device writes use the resolved agency id. Runtime callers (transcription,
qqbot adapter) already degrade without pilk/keys, untouched. tsc/eslint clean.
Needs portal redeploy to take effect; verify via device-code sign-in E2E.
---

# Session 28 � portal signed-in UI state (2026-10-06)

Site now reflects auth state. New `app/components/account-button.tsx`
(variants sidebar/folded-signup/folded-login/nav/loginlink; session from
`/api/portal/session`; welcome shows email local-part as unclickable text;
sign-out reloads): sidebar signup button and both folded icons swap to
identity, Member Sign In hides when signed in, mobile nav swaps Sign in for
welcome + sign-out. Plans page grid extracted to client `plans-grid.tsx`:
signed-out renders exactly as before; signed-in locks the current tier to a
disabled `Current plan` card, routes others to /manage-subscription, and a
banner names the active package + credits. Pure rules in
`app/lib/account-display.ts`.

Verified: tsc 0; eslint clean on touched files (one pre-existing
no-html-link error in layout.tsx mobile nav left alone); 3/3 new tsx tests.
Needs portal redeploy to take effect.
---

# Session 29 � router Cloudflare Workers target (2026-10-07)

Vercel output investigation (green builds, total 404s incl. branch URLs)
closed in favor of porting: same Hono app, third target. New
`apps/router/src/worker.ts` (ALS-bridged per-request `ctx.waitUntil` so
concurrent streams never steal each other's debit lifetime; fail-open like
Node) + `wrangler.toml` (nodejs_compat for process.env/node:crypto) +
`deploy`/`dev:worker` scripts + README section. Shared-code changes kept
minimal and behavior-neutral: `after.ts` prefers the scoped hook with the
legacy global as fallback; `@minerva/database/health.ts` imports the TCP
`postgres` driver lazily (was barrel-pulled into every bundler graph;
caller is scripts-only). No app-logic, catalog, or tenant changes.

Verified: router tsc 0 (worker entry compiles under strict config), 54/54
suite green. NOT yet done (needs operator): wrangler login, 3 secrets,
deploy, workers.dev verify, custom-domain cutover of minrouter.abbble.co.za.
Vercel files left intact as fallback.
---

# Session 30 � router per-agency velocity limiting (2026-10-07)

Adopted the rate-limit half of the gateway proposal, rejected the rest.
Already existed (kept): agency client keys, tier-filtered catalog, credits +
monthly quota gates, Supabase ledger billing � no D1, no second billing store.
New `apps/router/src/velocity.ts`: sliding-window RPM per agencyId, free 20
/ paid 100 per minute via MINERVA_RPM_FREE/_PAID, checked AFTER billing gates
(denied requests never consume budget), 429 + retry-after on exceed,
fail-open store, in-memory per-isolate with documented DO graduation path.
Wired into chat + embeddings handlers. Key pool explicitly deferred: single
OPENROUTER_API_KEY until upstream 429s appear in logs; seam is apiKey() in
upstream.ts (round-robin + failure-skip when the day comes). Defaults leave
headroom under a single paid upstream key on purpose.

Verified: tsc 0, 62/62 (54 existing + 8 new). Upstream limits in the proposal
treated as shape-correct, numbers to re-check against OpenRouter docs at
implementation time of the pool.# Session 31 - upstream key pool: multi-key rotation + same-request failover (2026-10-07)

Fridays fire arrived early: upstream 429s in the logs, so the deferred pool from
Session 30 is now built. New apps/router/src/upstream-keys.ts: upstreamKeys() reads
OPENROUTER_API_KEYS (comma-separated, wins) else the singular OPENROUTER_API_KEY as a
one-key pool (fully backward compatible); UpstreamKeyPool round-robins with per-key
cooldowns from the committed table (429: 60s, 401/403: 10min likely-dead, 402: 5min,
502/503/504 + transport: 30s; unknown 4xx/5xx fail closed as terminal). Wired into
upstream.ts (chatOnce/chatStream) and embeddings.ts (embed): same-request failover
retries the IDENTICAL body on the next key, each key at most once; terminal statuses
return as-is on the first key; all-keys-limited returns the LAST upstream answer
(app.ts already maps 429 faithfully per the 2026-09-30 owner decision). Skipped
streaming bodies are drained before moving on; failover lines log key#index/total
only, never material. sharedKeyPool() singleton + reset() test seam. README deploy
table + Vercel/Workers secret lines document the plural.

Deliberately NOT changed: the failover table itself (kept the prior design; unknown
5xx fail closed rather than spraying one bad request across the pool), velocity
defaults, billing/ledger, catalog. No MINERVA_ var added (upstream creds stay
OPENROUTER_*).

Verified: router tsc --noEmit 0, 75/75 tests (62 pre-existing + 13 new in
tests/upstream-keys.test.ts: env parsing x4, classification x2, pool mechanics x3,
chatOnce failover/sad/terminal x3, chatStream failover x1). Operator still to do: set
OPENROUTER_API_KEYS (Wrangler secret or host env) alongside the singular; no code
deploy needed beyond this change.
# Session 32 - welcome-api Cloudflare Workers target (2026-10-07)

Vercel total-404s hit welcome-api too, so it got the same third-target port as
the router (Session 29) � simpler this time: no ledger drain, so src/worker.ts
is a one-line re-export of the Hono app (no ALS/waitUntil bridge), plus
wrangler.toml (name minerva-welcome, nodejs_compat, workers_dev=true),
deploy/dev:worker scripts, README section. Untouched: src/app.ts, policy.ts,
index.ts (Node/Docker), api/[[...route]].ts (Vercel fallback). Port is safe
because every dependency was already Workers-clean: lazy process.env reads,
global fetch, node:crypto (compat polyfill, same as router embeddings),
fetch-based supabase-js. No MINERVA_ROUTER_URL secret needed � the default is
already the live router workers.dev URL. One known shape limit, shared with
the router: the 300s relay AbortSignal exceeds Workers request wall-clock on
very long generations; consistent posture, not redesigned.

Verified: tsc --noEmit 0, smoke.mjs 13/13 live-server checks green,
wrangler deploy --dry-run bundles clean (811 KiB, no bindings). NOT yet done
(needs operator): 2 secrets (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY),
deploy, workers.dev verify, Custom Domain welcome-api.abbble.co.za (the
Python DEFAULT_NOUS_WELCOME_URL target).

---

# Session 30 — ABBBLE Portal sign-in runtime resolution (2026-10-07)

Desktop `pnpm dev` sign-in to ABBBLE Portal reported "Connected, but Minerva
still cannot resolve a usable provider. Minerva is not logged into ABBBLE
Portal. setup.status reports configured credentials, but runtime resolution
still failed." Root cause was a vehicle/model id split: the device flow
(`abbble` + legacy `nous` OAuth rows) persists `MINERVA_ROUTER_KEY` for the
`minerva` model provider, but explicit runtime resolution for `abbble` (and
`minerva` itself) aliased to `nous` via the Nous profile's aliases, so the
strict `setup.runtime_check {provider}` checked Nous OAuth (missing) while
`setup.status` (router key present) passed. Additionally both OAuth ids
created `abbble` sessions, so `nous` polls failed provider mismatch.

- `plugins/model-providers/nous/__init__.py` — removed `abbble`, `minerva`
  from Nous aliases (now only `nous-portal`, `nousresearch`); `nous` keeps
  its legacy OAuth identity.
- `plugins/model-providers/minerva/__init__.py` — added `abbble` to Minerva
  aliases (`minerva-router`, `abbble`); `abbble` vehicle now resolves to the
  `minerva` provider that consumes the router key. Old → new: `abbble` was
  `nous`, `minerva` was `nous`; now both are `minerva`, `nous` stays `nous`.
- `hermes_cli/web_routers/oauth.py` — `_start_abbble_device_code` takes
  `provider_id` and creates the session with it; `_DEVICE_CODE_STARTERS`
  preserves the requested id for both `abbble` and `nous` so poll matching
  succeeds.
- `apps/desktop/src/store/onboarding.ts` (+ test) — new
  `resolveModelSlugsForOAuth` maps both `abbble` and `nous` vehicles to
  `minerva` for `fetchProviderDefaultModel` + `setup.runtime_check`; the
  confirm card persists `minerva` and the strict check verifies the router
  key instead of Nous OAuth.
- `apps/desktop/src/store/onboarding.test.ts` — `nous` sign-in mock now
  returns/expects `minerva` provider + `minerva` runtime_check.

Deliberately not changed: the duplicate `nous` OAuth catalog row stays (old
installs need its disconnect for stored Nous tokens; both rows now complete
via the router key); `resolve_provider("auto")` already preferred `minerva`
when the router key exists.

Verify:
- `.venv\Scripts\python.exe -c "from hermes_cli.auth import _plugin_aliases; ..."` → `abbble:minerva`, no `minerva:nous`.
- `.venv\Scripts\python.exe` with clean `HERMES_HOME` + router key → `resolve_provider(abbble/minerva/auto)=minerva`, `resolve_runtime_provider(requested=abbble/minerva)` ok with `env:MINERVA_ROUTER_KEY`.
- `pnpm --dir apps/desktop vitest run src/store/onboarding.test.ts` → 27 passed; `src/lib/runtime-readiness.test.ts` + `src/store/onboarding-owner.test.ts` → 14 passed.

---

# Session 31 — Nous→router fallback for strict checks (2026-10-07)

Follow-up to Session 30: with old frontend code (or old `model.provider: nous`
configs) the failure moved from `setup.runtime_check` to `POST /api/model/set`:
`ABBBLE Portal is not connected: no API key or login was found for it. Add one
with 'minerva auth add nous'` with detail `Minerva is not logged into ABBBLE
Portal.` The assignment requested `nous` (fallback `providers[0]` when the
vehicle id matched no model slug), whose OAuth is gone, while only the router
key exists.

- `hermes_cli/runtime_provider.py` — new `_nous_missing_falls_back_to_router`
  + `_minerva_router_runtime_for_nous`; `_ladder_rungs` serves the Minerva
  router for explicit `nous` requests on missing/revoked Nous states when the
  router key exists, then returns (no re-raise). Live Nous sessions still
  resolve via OAuth above; with no credentials at all the original
  `nous_auth_missing` still raises (no silent OpenRouter reroute).

Deliberately not changed: `nous` stays a separate provider (old tokens keep
working); the frontend `nous→minerva` map from Session 30 remains the primary
path for new sign-ins — this is the safety net for stale callers/configs.

Verify:
- Router key only → `resolve_runtime_provider(requested=nous)` returns
  `provider=minerva, source=env:MINERVA_ROUTER_KEY` (was `nous_auth_missing`).
- No credentials → `requested=nous` still raises `nous_auth_missing`.
- `pnpm --dir apps/desktop vitest run src/store/onboarding.test.ts` → 27 passed.

---

# Session 32 — Dynamic router catalog + openrouter-free default (2026-10-07)

Two directives from the ABBBLE owner after sign-in started working: (1) the
onboarding default must be `minerva/openrouter-free` — landing on Opus failed
with "Model 'minerva/anthropic-claude-opus-4.6' was not found in this provider's
model listing" on free keys; (2) no fixed models in the router — OpenRouter
rotates frequently, so the pinned 9-model catalog is a no-go.

Default fix (engine):
- `hermes_cli/web_routers/models.py` — `GET /api/model/recommended-default`
  for `minerva` returns `minerva/openrouter-free` when listed (present on
  every tier), else the generic pick. Old → new: free keys got Opus (absent
  from their listing → set failed); now they get the free meta-router.
- `hermes_cli/models.py::get_default_model_for_provider` — `minerva` returns
  `minerva/openrouter-free` unconditionally (non-interactive fallback used by
  gateway/CLI hot paths when no model was ever selected).

Dynamic catalog (router):
- NEW `minerva-monorepo/apps/router/src/live-models.ts` — fetches OpenRouter's
  public `/models`, maps to wire shape (`minerva/<flattened>`), per-1M prices,
  `free` = both legs zero; drops unpriced entries (unmeterable = unservable)
  and wire-ID dupes. Cache TTL `MINERVA_MODELS_TTL_SECONDS` (default 3600,
  min 60); stale cache serves immediately while a background refresh runs;
  total failure → `null` so callers serve pinned. Singleflight dedupes.
- `src/app.ts` — `GET /v1/models` serves live tier-filtered with pinned
  fallback; chat resolves live-first, pinned fallback, omitted model still
  defaults to pinned `DEFAULT_FREE_MODEL`; `upgrade_required` denials name
  the live free list when reachable. Billing untouched (`chatCostUsd` uses the
  resolving entry's prices), so rotations never rewrite ledger history.
- `src/catalog.ts` — header rewritten: pinned list is now documented as the
  offline fallback + stub source, not the live catalog.
- `README.md` — new `MINERVA_MODELS_TTL_SECONDS` row, catalog section
  (live-first design, billing note, engine default).
- `tests/live-models.test.ts` (new, 6 tests) — transform/prices/dedupe,
  tier filter, spellings, failure→null, empty→null, stale-serve + background
  refresh (Date.now mock).

Deliberately not changed: stub router stays pinned (deterministic tests);
portal `/api/portal/models` was already live-first (OpenRouter → router →
pinned); engine `FALLBACK_MODELS` stays (offline fallback only, not a
catalog); `recommended_nous_default_model` untouched (legacy nous path);
`DEFAULT_MODEL` (Opus) kept for the stub fallback only.

Verify:
- `pnpm --filter @minerva/router typecheck` → exit 0.
- `pnpm --filter @minerva/router test` → 81 pass / 0 fail (75 existing + 6 new).
- Engine: `get_default_model_for_provider('minerva')` →
  `minerva/openrouter-free`; `GET /api/model/recommended-default?provider=minerva`
  with mocked payload → `minerva/openrouter-free` when listed, first model
  otherwise.
- `pnpm --dir apps/desktop vitest run src/store/onboarding.test.ts` → 27 passed.

Operator note: deploy the router for `/v1/models` to go live-dynamic; until
then the engine still reads the pinned 9 (free keys see 4 + 2 fallback = 6 in
the picker). After deploy, free keys see all live zero-price models, paid keys
the full upstream list; onboarding lands on the free meta-router on every tier.

---

# Session 33 — Free-only fallback trio (2026-10-07)

Owner directive: drop the two Anthropic paid flagships from the Minerva
fallback, then add Nemotron free. Fallbacks are now free-only so every
fallback row validates on every tier:
`openrouter-free`, `google/gemma-4-31b-it:free` (verified live: price 0/0,
ctx 262144), `nvidia/nemotron-3-ultra-550b-a55b:free` (verified live:
price 0/0, ctx 1000000).

- `plugins/model-providers/minerva/__init__.py` — `FALLBACK_MODELS` is now
  the three free wire IDs (was Opus 4.6 + Sonnet 4.6).
- `minerva-monorepo/apps/router/src/catalog.ts` — pinned offline fallback
  gains the Gemma + Nemotron free entries (grounded specs above); paid
  entries stay for paid-tier offline continuity and stub determinism.
- `tests/providers/test_minerva_profile.py` — fallback tuple updated.

Deliberately not changed: portal fallback tables (display-only, already
live-first); stub + billing-tier tests (relational assertions, still green).

Verify:
- Live OpenRouter check confirms both `:free` IDs at price 0/0.
- `pnpm --filter @minerva/router typecheck` → exit 0; `test` → 81 pass / 0 fail.
- Engine `get_provider_profile('minerva').fallback_models` → the trio.

---

# Session 34 — ABBBLE billing overview for device-key sign-ins (2026-10-07)

Desktop Settings → Billing showed no signed-in user or plan for Portal users:
`billing.state` / `subscription.state` are NAS-backed and need Nous OAuth,
which the ABBBLE device flow never mints (only `MINERVA_ROUTER_KEY`), so both
builders reported logged-out. The plans grid was already live (portal tiers);
only the account section was dead.

- Router `GET /v1/credits` now also returns `agency: {id, slug, name}` — the
  router is the only component that maps a device key to its agency (`tenant.ts`
  selects `agencies.name`, `RouterTenant.agencyName`). Also reverted a stray
  pre-existing workdir edit on that handler (`currency: summary.currency` →
  `'USD'`, the HEAD value; `CreditSummary` has no currency field and typecheck
  was red because of it).
- NEW `agent/abbble_billing.py` — ABBBLE-backed builders returning the same
  `BillingState` / `SubscriptionState` shapes: agency + balance + plan from
  router `/v1/credits`, tier catalog from portal public `/api/portal/plans`
  (price-ordered, router plan marked current; unmatched legacy plan ids still
  name themselves; free plan resolves the Free row). Paid `remaining` is
  derived as monthly grant minus router `used` (documented display math).
  Fail-open: `None` without a router key; `logged_in=True` + `error` when the
  key exists but a fetch fails. `can_change_plan=False` so surfaces render
  portal links (purchases stay portal-side); role/card unknown → those rows
  degrade to their existing disabled/portal states.
- `agent/billing_view.py::build_billing_state`,
  `agent/subscription_view.py::build_subscription_state` — fall back to the
  ABBBLE builders only when the NAS result is logged-out AND a router key is
  present. Live Nous sessions keep winning; keyless homes stay logged-out.
- NEW `tests/agent/test_abbble_billing.py` (8 tests) — keyless → None, agency
  + balance, current-tier mark, free plan, unlisted-plan naming, unreachable
  router error state, fallback-only-when-keyed for both builders, Nous-wins.

Deliberately not changed: desktop billing UI (already renders a logged-in
normal state with a portal link when `can_change_plan` is False); stub router
credits (deterministic canned bytes); `recommended_nous_default_model` and
guest-transfer settlement (legacy Nous path).

Verify:
- Functional smoke (stubbed fetchers, temp `HERMES_HOME`): all ABBBLE builder
  checks pass, incl. Nous-auth-error + key → ABBBLE state.
- `pnpm --filter @minerva/router typecheck` → exit 0; `test` → 81 pass / 0 fail.
- Desktop `use-billing-state` + `api` vitest → 51 passed.
- Note: `scripts/run_tests.sh` pytest lane unavailable in this env (no pytest
  in `.venv`); `tests/agent/test_abbble_billing.py` is written for that lane
  (real imports, temp home, module-attr patches — no source-reading).

---

# Session 35 — Agency team seats: invites + members management (2026-10-07)

Agency owners had no self-serve way to add seats — no invite endpoint or UI
existed; only the schema was ready (`agency_memberships` roles/status/
`invite_email`, RLS member-read + editor-mutate). No DB migration needed.

- NEW `apps/portal/app/lib/members.ts` — pure rules (zero deps, unit-tested):
  roles owner/manager/operator/viewer, people-management is owner/manager-only,
  only owners grant/touch owner, nobody mutates their own row, pending invites
  activate on sign-in never by hand, claim/consume split on the user's own
  active agencies.
- NEW `app/lib/members-server.ts` — service-role ops + code-enforced authz:
  `requireAgencyMember` (portal session only; router-key bearers rejected —
  headcount is never managed on a bearer credential), `claimInvitesForUser`
  (best-effort, unique-safe), Mailtrap invite mail (saved-first, reports
  `emailed: false` instead of failing the invite), `countOtherActiveOwners`.
- NEW `app/api/portal/members/route.ts` — GET roster (active/invited/
  suspended, invite emails + best-effort member emails); POST invite
  (idempotent resend per email via the unique partial index, race-safe).
- NEW `app/api/portal/members/[id]/route.ts` — PATCH role or suspend/
  reactivate, DELETE remove/cancel; last-active-owner guard (409) on every
  deactivating path.
- Claim hooks: web `auth/callback` (post-exchange) and device approve
  (pre-lookup — closes the orphan hole where an invited user minted a fresh
  personal agency since invites carry no `user_id`). Both best-effort.
- NEW `app/team` page + sidebar/mobile nav — roster, role/status actions,
  invite form; read-only for operators/viewers with the reason stated.
- NEW `apps/portal/tests/members.test.ts` (8 tests) — validation, role
  ladder, self-mutation ban, owner-row protection, invite-activation rule,
  claim split.

Deliberately not changed: RLS (stays as defense-in-depth; routes enforce in
code so managers — absent from `is_agency_editor` — can manage people);
no seat caps per plan (none exist in billing); member emails resolve
best-effort (null when the auth lookup fails); solo owners cannot
self-remove (another owner must act).

Verify:
- `pnpm --filter @minerva/portal typecheck` → exit 0.
- `pnpm --filter @minerva/portal test` → 22 pass / 0 fail (14 existing + 8 new).
- Touched files eslint-clean (full `pnpm lint` still reports 3 pre-existing
  errors + 3 warnings in untouched files: topbar/download/layout +
  anonymous/_lib, oauth/token, session route — left alone).

Operator note: needs `MAILTRAP_*` sender config for invite delivery (else
invites save with `emailed: false` and the UI says to share the signup link);
no migration to apply (022/023 already carry the schema).

---

# Session 36 — Per-seat spend allowances (2026-10-07)

Seats draw from one agency pool with no per-member guardrails: the ledger had
no member attribution and no seat-pricing SKU exists anywhere (billing package,
Stripe flows), so allowances are owner-allocated monthly caps against the
agency balance — no new money movement, no Stripe changes. A true per-seat SKU
remains a billing-catalog follow-up.

- DB `043_member_spend_allowances.sql` (new, NOT yet applied) —
  `agency_memberships.monthly_spend_cap_usd` (nullable, ≥ 0; settable on
  invited rows, applies on claim); `agency_credits_ledger.user_id` (historical
  rows stay NULL, excluded from member sums, never backfilled) + partial
  month index; `agency_credits_apply` 7-arg overload writing attribution with
  the 6-arg form kept as a back-compat wrapper (old router keeps debiting
  through deploys). No RLS change (member-read already covers the column).
- Router — `tenant.ts` resolves `memberUserId` from `agency_api_keys.
  created_by` (null for legacy keys → pool behavior); NEW `member-quota.ts`
  answers `{used, limit} | null` (fail-open: unreadable state skips
  enforcement, spend-read failure understates rather than 402s); chat gates
  run the existing quota check with it and rewrite `quota_exceeded` to
  member copy ("allowance reached ($X of $Y)… ask your owner"); chat +
  embeddings debits carry `p_user_id` (`ledger.ts`).
- Portal — PATCH `members/:id` accepts exactly one of role/status/
  `monthly_spend_cap_usd` (same owner/manager/self/last-owner guards; allowance
  edits never deactivate); POST invite accepts an optional allowance;
  GET roster carries `monthlySpendCapUsd` + `monthSpendUsd` (single-query-per-
  member sums in `monthSpendByUser`); Team UI gains per-row cap editor with
  live "$spent of $cap" lines plus an invite-time cap field.
- `tests/members.test.ts` +2 tests (allowance validation/normalization, guard
  matrix incl. invite-row caps).

Deliberately not changed: embeddings stay ungated (negligible cost, same as
agency quota posture); desktop billing overview untouched (agency-level view
stands); $0 cap means seat paused (gates deny at used ≥ 0 — intentional);
solo-owner self-mutation ban covers allowances too (no self-lockout without
recourse).

Verify:
- `pnpm --filter @minerva/router typecheck` + `test` → clean, 81 pass / 0 fail.
- `pnpm --filter @minerva/portal typecheck` → clean; `test` → 24 pass / 0 fail.
- Touched files eslint-clean.
- NOT yet done (needs operator): apply 043, redeploy router + portal.

---

# Session 37 — Paystack subscription billing, only gateway (2026-10-07)

No live payment rails existed: every billing mutation was a stub pointing at
website flows that didn't exist. Paystack is now the single gateway (platform
defaults already said so; stripe/paypal stay disabled and untouched).

- NEW `apps/portal/app/lib/paystack.ts` — client + contract: plan codes
  (`PAYSTACK_PLAN_*`), amounts from `@minerva/billing` cross-checked against
  the dashboard plan (refuse on drift), customer ensure-by-email,
  plan-attached initialize (Paystack auto-creates the subscription),
  verify-transaction ground truth, server-side disable, HMAC-SHA512 webhook
  auth, pure event router + grant math + period math.
- NEW `app/api/billing/paystack/webhook` — HMAC gate, reference idempotency,
  verify-before-grant, amount==invoice check (invoice major units vs Paystack
  minor units); initial purchases resolve the tier from the verified amount
  (prices unique per tier, metadata never trusted); renewals resolve via
  customer code; `subscription.create` stores code+token; disable/not_renew
  marks canceled (period kept); `payment_failed` marks past_due. Transient
  failures 5xx (Paystack retries), definitive states 200.
- NEW `app/api/billing/paystack/checkout` (owner-only) — customer ensure,
  initialize, open invoice row; returns the hosted checkout URL.
- NEW `app/api/billing/paystack/subscription/cancel` (owner-only) — disables
  at Paystack first (failure leaves everything untouched), then marks
  canceled. Plus GET `.../subscription` status for the manage page.
- Canceled-in-period keeps access: router `tenant.ts` + portal
  `agency-billing.ts` treat canceled-with-future-period as the paid plan
  (state stays collection-honest). Portal side also newly counts past_due
  toward plan, matching the router.
- UI — `/manage-subscription` is now a real checkout hub (subscribe/cancel
  per preselected tier, no-proration + period-end copy stated); plans-grid
  CTAs carry `?plan=` preselect; NEW `/paystack/callback` landing (webhook
  activates, page says so).
- DB `044_paystack_billing.sql` (new, NOT yet applied) — unique partial index
  on `invoices.gateway_reference` (replay idempotency), `subscriptions.
  gateway_subscription_token` (server-side disable).
- `tests/paystack.test.ts` (8 tests) — tier parsing, amount→tier, grant caps,
  period math, HMAC vectors, fail-closed secret, event routing, price-drift
  refusal. `tests/account.test.ts` CTA hrefs updated for `?plan=` preselect.
- `.env.example` — `PAYSTACK_SECRET_KEY` + plan codes. Currency follows the
  billing package (ZAR since Session 38); amounts updated accordingly.

Deliberately not changed: engine NAS billing paths (still endpoint-
unavailable by design); no proration (new purchase = fresh cycle, stated in
UI); no top-ups (same rails would serve them — follow-up with its own UI);
Stripe/PayPal schema + types untouched (legacy rows keep working); member
allowances compose (router balance gate still applies under the seat cap).

Verify:
- `pnpm --filter @minerva/portal typecheck` → clean; `test` → 32 pass / 0 fail
  (33 with the Session 39 spec test).
- `pnpm --filter @minerva/router typecheck` → clean; `test` → 81 pass / 0 fail.
- Touched files eslint-clean.
- NOT yet done (needs operator): create the plans with the Session 39
  script, set `PAYSTACK_*` env, register the webhook URL, apply 044,
  redeploy portal + router.

---

# Session 38 — ZAR billing: tiers, Paystack, displays (2026-10-07)

Paystack runs ZAR and the project bills in ZAR, but portal tiers were still
USD figures ($20/$100/$200) — taking them at face value would grant ~16x the
intended inference. All tier money is now ZAR end to end; credits stay USD
(inference costs USD), converted at `zarPerUsd` (16.39, env-overridable).

- `packages/billing` — portal tiers re-denominated: PLUS R350 / SUPER R1,650 /
  ULTRA R3,500 (converted at 16.39 and rounded up, the R3,500-agency
  precedent), `currency: planCurrency()`, `creditsForPlan` converts every
  branch (portal R350 → ~$23.49, R1,650 → ~$110.74, R3,500 → ~$234.90;
  legacy unchanged). Amounts are denominated in `planCurrency()` by contract.
- Portal Paystack lib — charge currency follows the package (`billingCurrency()`,
  now ZAR); dashboard-plan cross-check and webhook comparisons track it, so a
  currency flip fails closed instead of mischarging.
- Displays (tier PRICE only; credit balances stay $) — `PortalPlan.
  priceDisplay` (`R350`/`$20` by currency) used by homepage, plans grid, and
  manage page; subscription `dollars_per_month_display` emits the billing
  symbol (field name frozen as contract); plans `currency_note` → ZAR;
  desktop `money()` renders `R` for ZAR.
- DB `045_zar_tier_seeds.sql` (new, NOT yet applied) — registry seeds to ZAR
  figures (no live readers; keeps admin views truthful).
- Tests — router `billing-tiers` re-pinned (amounts, zar, converted grants);
  portal `paystack.test` amounts/currency re-pinned. Desktop/ui-tui/engine
  suites use static fixture strings (opaque-string contract) — untouched and
  green. `SUMMARY.md` tier table → ZAR.
- `BILLING_*_AMOUNT_CENTS` env keeps working: now denominated in the billing
  currency — set USD figures there only with `BILLING_CURRENCY=usd`.

Deliberately not changed: rollover caps (USD credit caps, not prices);
legacy agency tier; `formatMoney`/balances ($ credits); Stripe/PayPal schema.

Verify:
- Router typecheck clean; `test` → 81 pass / 0 fail.
- Portal typecheck clean; `test` → 32 pass / 0 fail.
- Desktop billing (state/api/index) → 73 passed. Touched files eslint-clean.
- NOT yet done (needs operator): recreate the three Paystack dashboard plans
  in ZAR (35000/165000/350000), apply 045, redeploy portal + router.

# Session 39 — Paystack ZAR plan provisioning script (2026-10-07)

Follow-up to the ZAR session: dashboard plan codes are operator-created, so
creation is scripted instead of click-ops. `apps/portal/scripts/create-
paystack-plans.ts` (`pnpm --filter @minerva/portal paystack:plans`) provisions
Minerva Plus/Super/Ultra as monthly ZAR plans from `@minerva/billing`
amounts — never hardcoded prices. Idempotent (exact name+amount+currency+
interval match reuses, never duplicates; paginated list); test keys run
freely, live keys refuse without `--live`; `--dry-run` previews. Prints the
`PAYSTACK_PLAN_*` env block. Run once per environment (codes differ).

- `tests/paystack.test.ts` +1 test — spec contract shared with checkout,
  four-field matcher (wrong interval rejected).
- Portal README documents the runbook (test → live, webhook URL, 044).

Verify: portal typecheck clean, `test` → 33 pass / 0 fail; script without a
key fails clean with guidance (exit 1); touched files eslint-clean.
Operator runs it with their own key — no credentials handled here.



# Session 40 � Website session recognized by billing API (2026-10-07)

Signed-in website users were sent to login/signup from plan CTAs: resolveAgencyContext (portal agency-billing.ts) accepted Bearer tokens only, but browser fetches (plans-grid to /api/billing/subscription) carry the Supabase session in cookies � so every website read resolved logged-out. No Bearer means no session proof, and none was ever sent.

- resolveAgencyContext falls back to the cookie session when no Bearer header is present (shared contextForUser/contextForAgency tail for all three credential shapes; only a missing user is 401, broken env/transport still surfaces 5xx). Backend Bearer behavior unchanged.
- No UI change needed: the grid's subscription-aware CTAs and manage-page state now resolve for website sessions as designed.

Deliberately not changed: desktop and website sessions stay separate (a desktop device sign-in holds a router key, not browser cookies � the website still correctly shows signed-out until a web sign-in; no SSO invented here); engine NAS paths untouched.

Verify: portal typecheck clean, test 33 pass / 0 fail.


# Session 41 � Session-aware overview hero (2026-10-07)

The overview hero hardcoded Create Account next to Download Minerva, so signed-in visitors were pitched signup on every visit. OverviewPage is now async and reads the Supabase session server-side (fail-open to the signed-out hero): signed in renders Go to your agency (/minerva), signed out keeps Create Account. Download Minerva unchanged.

Also kept: the account-button session-presence fix from the same investigation (email-less Discord/wallet sessions rendered the sidebar signed-out UI) � same symptom class, verified harmless.

Verify: portal typecheck clean; touched files eslint-clean.


# Session 42 — Windows runners: larger → standard hosted (2026-10-08)

Windows desktop builds queued 24h then failed with "exceeded maximum execution
time while awaiting a runner". Cause: workflows pinned GitHub Larger Runner
labels (`windows-latest-32-core`, `windows-latest-32-arm-core`) which do not
exist on this fork — no runner ever picks the job up.

- `windows-latest-32-core` → `windows-latest` (x64, free hosted)
- `windows-latest-32-arm-core` → `windows-11-arm` (arm64 hosted)
- Touched: `desktop-bundled-release.yml` (win32-x64, win32-arm64, win32-bundle
  assemble, stable-store), `desktop-bundle-smoke.yml`, `install-e2e-windows-run.yml`
  (both jobs), `tests-os.yml` (both matrix rows + header comment), `pm-bundle.yml`,
  `windows-bundle-sdk.yml` (also fixed duplicated `[arm, arm]` matrix → `[x64, arm]`),
  `windows-venv-e2e.yml`, `windows-install-update-e2e.yml`
- Deliberately not changed: `ubuntu-latest-32-core` / `ubuntu-latest-32-arm-core`
  legs (same larger-runner risk, but out of scope for this Windows-queue fix);
  no build logic, signing, or timeout values touched. Expect slower builds
  (2–4 vCPU vs 32-core) but jobs start immediately.

Verify: grep `.github` for `windows-latest-32` → 0 matches.


# Session 43 — Signing gates: fork commit builds go unsigned (2026-10-08)

Commit/channel desktop build failed at `Require Azure signing when
publishing` — `release-signing` on this fork holds only `CLOUDFLARE_R2_*`
(verified via `gh api`), so the hard `exit 1` on missing `AZURE_SIGN_*` /
`AZURE_CLIENT_ID` / `AZURE_TENANT_ID` killed every test build.

- `.github/workflows/desktop-bundled-release.yml`: both gates (`Require Azure
  signing when publishing`, `Require signing credentials when publishing`)
  now hard-fail only for real publishes (`upload_release == true` or
  `release-phase == candidate`); commit/channel test builds emit `::warning::`
  and continue UNSIGNED. `Azure login (OIDC)` already skips when
  `AZURE_CLIENT_ID` is unset, so no login hang.
- Deliberately not changed: real publish path still refuses to ship unsigned;
  no signing creds added; install still requires sideload/unsigned-allow for
  the resulting MSIX.

Verify: `git diff` shows +19/-4 in `desktop-bundled-release.yml` only; re-run
the commit build and expect a warning instead of exit 1 at the signing gate.


# Session 44 — Icon generator: multi-path portraits (2026-10-08)

Desktop build failed past signing at icon render:
`AssertionError: no <path> found in nous-girl-black.svg` from
`scripts/generate_icons.py::girl_path`. Root cause (verified, not assumed):
the fork's `assets/nous-girl-{black,white}.svg` are identical full-color
portrait illustrations (same SHA256, 2493 paired `<path>…</path>` shapes, ~120
fills, zero self-closing paths) while the script assumed the upstream
single self-closing silhouette path — icon generation never worked on this
fork, on any runner.

- `girl_path`: extract ALL path elements (paired + self-closing), strip
  editor attrs, join. `girl_layer` and every caller work unchanged.
- `girl_bbox`: new `_girl_canvas` helper reads the file's own root viewBox
  (fork: 1024) instead of the hardcoded kit `GIRL_VIEWBOX` (5487) — without
  this the portrait renders at ~19% size in the corner. Constant kept as
  fallback.
- `portrait_layer`: `drag_bottom_nodes` now applies to every descendant with
  a `d` attr (was `portrait[0]` only); skipped when distance is 0. All 2493
  paths verified M/L/C/z/Z-only, no transforms, so the drag generalizes.
- Deliberately not changed: fitted `GIRL_BOXES`, badge/ring logic, target
  list; light/dark icons are near-identical by fork art (files identical
  except tile), border stroke still differs.

Verify: ran only the failing step locally
(`.venv\Scripts\python.exe -I scripts/generate_icons.py --source . --out
<TEMP>\icons-out`) — 99/99 targets wrote + verified, `--check` prints
`[ok] all 99 targets…`, and the 1024 icon shows the full portrait correctly
registered with transparent squircle corners. pytest not run locally (no
pytest in `.venv`, no bash for `run_tests.sh` here) — `test_icon_flavors.py`
and `icons-freshness-check` ride on CI.

# Session 45 — Fork Actions spend: all workflows manual-only (2026-10-09)

Every push/PR commit was fanning out into the full upstream CI matrix
(`ci.yaml` + `docker.yml` + `nix.yml` + macOS/Windows lanes + schedules),
burning the fork's free Actions minutes. All 51 workflows under
`.github/workflows/` now trigger on `workflow_dispatch` (manual) and/or
`workflow_call` (reusable, zero cost standalone) only.

- 23 files rewritten: `push`/`pull_request`/`schedule`/`workflow_run`/
  `release` triggers removed; `workflow_dispatch` + `workflow_call` bodies
  (inputs, outputs) preserved byte-for-byte. Each carries a
  `FORK-LOCAL (abbbleco/minerva)` comment on its `on:` block.
  Removed auto triggers: ci.yaml (PR+push main), docker.yml/nix.yml
  (PR+push), install-e2e.yml (schedule+PR), pm-bundle/termux-verify
  (PR+push), plugin-catalog-ci/sandbox-image/windows-bundle-sdk/label-rerun
  (PR), archive-inputs/js-autofix (push), canary-release/osv-scanner/
  skills-index-freshness (schedule), skills-index (schedule+push),
  live-providers (schedule+push), deploy-site (release+push),
  ci-review-comment/install-e2e-red/stable-release-publication
  (workflow_run), windows-install-update-e2e/windows-venv-e2e (push on
  wine2e(-install)/**).
- 28 files untouched: 24 pure `workflow_call` lanes (cost nothing alone),
  `stable-release.yml` + `bootstrap-installer-build.yml` (already
  dispatch-only), `desktop-bundled-release.yml` (already call+dispatch).
- One lost comment restored: `stable-release-publication.yml` col-0
  `concurrency:` doc (script dropped it with the `workflow_run` body).

Deliberately not changed: job logic, runners, branch protection (still
references CI checks — runs now only exist after a manual dispatch);
`run-e2e` label flow and `wine2e/**` push lanes go quiet with their
triggers (dispatch manually instead). Nothing committed (working tree
only); push at will. To re-enable upstream behavior per file, restore its
`on:` trigger lines from `git diff`.

Verify:
- Trigger scan (PowerShell, all 51 files): only `workflow_dispatch` /
  `workflow_call` remain; 23 rewritten, 0 auto left.
- `node -e` with repo `node_modules/js-yaml`: all 51 parse, `on:` keys
  clean.
- `git diff --stat`: 23 files, +33/-182, `on:` blocks only.

# Session 46 — Unsigned test builds pass smoke + darwin verify (2026-10-09)

Commit build failed at `Install and chat on Windows`:
`windows-bundle-smoke.ps1: Artifact signature/publisher invalid`. Root
cause (verified, not assumed): Session 43 lets commit/channel builds ship
UNSIGNED (no Azure/Apple credentials on this fork) but two downstream
gates still demanded signatures — the Windows smoke's Authenticode +
publisher check (`Status -ne 'Valid'` on any unsigned MSIX, which
`Add-AppxPackage` couldn't install anyway) and the darwin leg's `Verify
the build is signed and notarized` (ran for `build_commit`/`channel`
too, so macOS commit builds were next in line).

- `tests/install/windows-bundle-smoke.ps1` — unsigned/publish-mismatch
  with no `-Tag` (commit or channel test bytes) now writes
  `smoke-skipped.txt`, warns, and exits 0 (`finally` still stops the
  transcript and records exit 0). Tag/release builds keep the hard throw.
- `desktop-bundled-release.yml` darwin verify `if:` narrowed to
  `upload_release == true || release-phase == 'candidate'` (was also
  `build_commit`/`channel`); the credential gate above already warns for
  test builds, so nothing observable is lost.

Deliberately not changed: macOS smoke (no signature gate — mounts and
runs directly); release/candidate publish path still refuses unsigned;
test-signing with a self-signed cert rejected (4 moving parts in a
security-critical test for zero publisher-identity value). Note: an
unsigned channel smoke now reports success-skipped, so channel publish
of unsigned bytes is the operator's call — same posture as Session 43.

Verify: PSParser tokenize → 0 errors; js-yaml parses the workflow
(33 jobs); `git diff --stat` → 2 files, +17/-2, gate lines only.
Uncommitted; push and re-run the commit build — expect the Windows smoke
to pass skipped with warning instead of exit 1.

# Session 47 — Assemble job skips Azure login without credentials (2026-10-09)

Follow-up to Session 46: the commit build next failed at `Assemble and
stage the Windows universal bundle` → `Azure login (OIDC)` →
`SERVICE_PRINCIPAL: client-id and tenant-id are not supplied`. Root cause:
Session 43 guarded the per-arch build legs' login/token steps with
`if: vars.AZURE_CLIENT_ID != ''` but the assemble job's identical pair
had no guard — and the fork sets no `AZURE_CLIENT_ID`, so azure/login
fails before doing anything the commit path needs (commit/channel
assembles exit early with `--no-upload` and never sign).

- `desktop-bundled-release.yml` assemble job: same
  `if: vars.AZURE_CLIENT_ID != ''` on `Azure login (OIDC)` + `Mint
  federated token for the signing dlib`, with a FORK-LOCAL comment.
  Upstream (creds present) unaffected; fork tag/release assembles would
  fail later at the actual signing call with a clear missing-creds error.

Deliberately not changed: Apple key step (writes an empty file when
secrets absent — harmless, notarize never runs unsigned); R2 staging
(fork holds `CLOUDFLARE_R2_*`); publish jobs (commit builds never reach
them).

Verify: js-yaml parses the workflow (33 jobs); `git diff` → the two
`if:` lines + comment only. Uncommitted; push and re-run.

# Session 48 — Minerva-Setup.exe bootstrap rebrand (2026-10-13)

Why: the bundled MSIX is ~1.9 GB because `HERMES_DESKTOP_VARIANT=bundled`
embeds the whole agent payload (`build/agent-payload`: Python 3.14 + all
extras + Node/Chromium) via `extraResources` in
`apps/desktop/electron-builder.config.cjs`. That is by design for an
offline self-contained package — it cannot slim down without dropping the
payload. The small-footprint answer is the Tauri bootstrap installer
(`apps/bootstrap-installer`, ~5–10 MB, LTO/size-opt/stripped release
profile), which provisions a source install at runtime via
install.ps1/install.sh. It existed but was still branded `Hermes-Setup.exe`
and pointed at upstream. This session rebrands it to `Minerva-Setup.exe`.

Renamed identity/origin (old → new):
- `[[bin]] Hermes-Setup` → `Minerva-Setup` (`src-tauri/Cargo.toml`;
  package `hermes-bootstrap` → `minerva-bootstrap`, lib
  `hermes_bootstrap_lib` → `minerva_bootstrap_lib` + `src/main.rs`;
  author mail → `hello@abbble.co.za`).
- `tauri.conf.json`: productName `Hermes` → `Minerva Setup`, identifier
  `com.nousresearch.minerva.setup` → `co.abbble.minerva.setup`, window
  title + shortDescription. `index.html` title, npm scope
  `@hermes/bootstrap-installer` → `@minerva/bootstrap-installer`
  (+ `package-lock.json` workspace/link entries), mac manifest
  `hermes-setup.manifest` → `minerva-setup.manifest` (assembly
  `NousResearch.Hermes.Setup` → `Abbble.Minerva.Setup`).
- Download origin: `install_script.rs` fetched install.ps1/sh from
  `NousResearch/hermes-agent` (upstream product!) → `abbbleco/minerva`,
  matching the desktop's own `bootstrap-runner.ts`; UA
  `hermes-setup/0.0.1` → `minerva-setup/0.0.1`.
- Staged updater binary (`installer_dest()`): `hermes-setup(.exe)` →
  `minerva-setup(.exe)`; desktop `resolveStagedUpdaterBinary` probes the
  new name first with legacy fallback so pre-rebrand installs keep
  updating. New vitest cases: preference + fallback.
- Desktop-app discovery was stale for the whole fork (resolvers probed
  only `Minerva.exe`/`Hermes.app`/`hermes` while `product-identity.cjs`
  emits Minerva names and E2E already waits for `Minerva.exe`/
  `Minerva.app`): Rust `resolve_hermes_desktop_exe`, Python
  `_desktop_packaged_executable_in`, and the mac asar lock-probe paths
  now probe Minerva names first with Hermes fallback (additive; old
  trees still resolve). New Rust test `..._finds_minerva_build`.
- macOS uninstall sweep keeps legacy `~/Library/Caches` ids and adds
  `Minerva Setup` + `co.abbble.minerva.setup`.
- Workflows: `bootstrap-installer-build.yml` builds/signs/uploads
  `Minerva-Setup.exe`/`.dmg`; `stable-release.yml` Cargo jq selects
  `minerva-bootstrap`; install-E2E defaults →
  `https://minerva-assets.abbble.co.za/Minerva-Setup.(exe|dmg)`;
  docs/tests/AHK/comments updated (`rust-tests.yml`,
  `classify_changes.py`, install guides + zh-Hans, `main.py`,
  `main_desktop.py`, `update_cmd_windows.py`, `update_lock.py`,
  `backend-probes.ts`, `checkout.ts`, `update-marker.ts`,
  `windows.ps1`, `updater-process.test.ts`, dmg/e2e drivers,
  entitlements test message).

Deliberately not changed: MSIX bundled target (still the offline
self-contained package); `install.ps1`/`install.sh` default clone URL
(still upstream — fork-wide origin decision, `HERMES_REPO_URL` override
exists; E2E always passes it); ACP `hermes-setup` setup-profile id,
Docker `01-hermes-setup` hook, `setup-hermes.ps1` (different features);
installed-app discovery (`/Applications/Hermes.app`,
`gui_uninstall.py`, `doctor_platform.py` — needs a product decision on
old/new coexistence); historical comments naming old builds.
New bundle id means Gatekeeper treats Minerva-Setup as a new app
(one-time approval) and mac caches start fresh.

Verify: vitest `updater-process.test.ts` 30/30 (incl. 2 new),
`desktop-mac-entitlements` 4/4, `tsc -p tsconfig.electron.json`
clean; live `_desktop_packaged_executable_in` probe (empty→None,
legacy→Minerva.exe, new→Minerva.exe); `py_compile` on all touched
Python; PS Parser 0 errors on edited ps1; JSON parses
(tauri/package/package-lock); no `cargo`/`pytest`/`bash` on this box
so Rust unit tests + full Python suite ride CI (`rust-tests.yml`,
`bootstrap-installer.yml`). windows-e2e.ps1 kept LF/no-BOM.
Uncommitted.

# Session 49 - Project map excludes tooling noise (2026-12-01)

`local_tools/gen_project_map.py`: extended `SKIP_DIRS` so the generated
MAP.md no longer lists Python/tooling noise: `__pycache__`, `.pytest_cache`,
`.pytest-cache`, `.mypy_cache`, `.ruff_cache`, `.tox`, `.nox`, `.eggs`,
`.hypothesis`, `.ipynb_checkpoints`, `.venv`/`venv`/`env`, `.minerva`,
`.github`, `.turbo`, `.next`, `.nuxt`, `.svelte-kit`, `.cache`,
`.parcel-cache`, `.yarn`, `.pnpm-store`, `coverage`, `htmlcov`, `dist`.
The generated header text now names these exclusions as well. No endpoints,
identity/origin mappings or migrations involved; MAP.md itself was not
regenerated here.

Verify: `python -m py_compile local_tools/gen_project_map.py` clean; imported
the module and asserted all seven user-requested dirs are in `SKIP_DIRS`
(37 entries total). Uncommitted.

# Session 50 - Project map: gitignored paths added (2026-12-01)

`local_tools/gen_project_map.py`: audited every `.gitignore` in the tree plus
`git status --ignored`, then extended the map's exclusions from 37 → 81 dirs
and 1 → 37 files. Added dirs cover local tooling/editor state (`.direnv`,
`.docusaurus`, `.vercel`, `.nyc_output`, `.pnp`, `.windsurf`, `.claude`,
`.kilocode`, `.cursor`, `.gemini`, `.zed`, `.worktrees`, ...), Minerva flat-install
runtime roots (`.hermes-docker`, `.hermes-runtime`, `.hermes-sandbox`,
`.notebooklm-*`, `.pip-cache`, `.uv-cache`, `.probe-home`) and generated/scratch
trees (`_pycache__`, `venv.old`, `MagicMock`, `browser-use`, `agent-browser`,
`mini-swe-agent`, `models-dev-upstream`, `wandb`, `blob-report`,
`playwright-report`, `test-results`, `testlogs`, `temp_vision_images`,
`web_dist`, `ignored`, `infographic*`). Added files cover ignored env/secrets
(`.env*`, `.op.env`, `.mcp.json`, `opencode.json`), generated markers/locks
(`.bytecode-fingerprint*`, `.hermes-bootstrap-complete`, `.lazy-refresh-incomplete`,
`.update-incomplete*`, `.web_ui_build.lock`, `install-stamp.json`,
`test_durations.json`, `cli-config.yaml`, `.install_method`, ...), tsc/vite
output (`next-env.d.ts`, `vite.config.js`, `vite.config.d.ts`) and OS noise.
New `SKIP_FILE_SUFFIXES = (".pyc", ".pyo", ".tsbuildinfo", ".bak")` with an
`is_skipped_file()` helper shared by the tree walk and recursive file counts,
so `# N files` labels match the emitted tree.

Deliberately NOT excluded: generic names that are real source somewhere in
this checkout — `docs/`, `data/` (re-included in .gitignore for the desktop
connectors), `hooks/`, `profiles/`, `kanban/`, `platforms/` (gateway + plugins),
`.env.example` (tracked), and `build/`/`dist/` were already excluded by the
original script; `build/` does hide tracked `scripts/build/` but removing it
would reintroduce the large `apps/desktop/build/` tree, so left as-is.
No endpoints, identity/origin mappings or migrations involved.

Verify: `python -m py_compile` clean; generated MAP.md into a temp path via
monkeypatched `OUTPUT` — 20,415 tree lines / ~806 KB, no `__pycache__`,
`node_modules`, `.pytest_cache`, `.turbo/`, `.next/`, `next-env.d.ts` or
`.env.local` in the tree body; asserted the safe-name guard set is absent
from both skip sets. Uncommitted.

# Session 51 - MAP.md regenerated (2026-12-01)

Ran `python local_tools/gen_project_map.py` at the checkout root. `MAP.md`
was written (new untracked file, 20,415 tree lines / 806,031 bytes) with the
expanded exclusion sets from sessions 49-50. Verified the file round-trips as
UTF-8 with intact box-drawing characters (no U+FFFD). The generated header is
still the inherited LAMAT/Flutter wording and still says
`python tools/gen_project_map.py` although the script lives in `local_tools/`;
left unchanged because it is outside this session's request. Uncommitted.

# Session 52 - Compact MAP.index.md for AI context (2026-12-01)

`local_tools/gen_project_map.py`: the script now writes two files in one run —
the unchanged full `MAP.md` and a new `MAP.index.md` (directories only, no
file entries). The index uses ASCII tree glyphs (`|-`, `` `- ``, 2-space
indent) instead of box-drawing characters because they tokenize far more
cheaply, and shows recursive file counts only on top-level directories to
keep the index compact. `walk()` gained `include_files`, `ascii_tree` and
`top_counts_only` kwargs; `write_output()` centralises writing and now reports
real UTF-8 byte sizes (the old `len(body)` printed a character count).
`MAP.md`/`MAP.index.md` were added to `SKIP_FILES` so the maps do not list
themselves. Docstring usage corrected to `python local_tools/gen_project_map.py`.

Generated both files: `MAP.md` 20,415 lines / 1,051,901 B; `MAP.index.md`
1,453 lines / 29,882 B (~29,474 chars of tree body, roughly 7.4k tokens vs
~200k for the full map). Verified the index body has zero file lines, no
excluded dirs (`__pycache__`, `node_modules`), and neither map lists itself.
No endpoints, identity/origin mappings or migrations involved. Uncommitted.

# Session 53 - AGENTS.md map-reading rule (2026-12-01)

Added a `## Project maps — read the index, not the full tree` section near the
top of root `AGENTS.md` (after "Never give up on the right solution", before
"What Minerva Is"). It instructs agents to read `MAP.index.md` once at chat
start as the only default-context map, treat `MAP.md` as a ~1 MB on-disk
reference that must never be loaded wholesale (use grep/targeted reads), and
regenerate both via `python local_tools/gen_project_map.py` instead of
hand-editing. Ties the rule to the existing prompt-caching invariant. No
endpoints, identity/origin mappings or migrations involved. Uncommitted.

# Session 54 - AGENTS.md: no structure crawling (2026-12-01)

Extended the map-reading section of root `AGENTS.md` with a hard rule against
crawling the project to discover structure (recursive `find`, `rglob("**/*")`,
`Get-ChildItem -Recurse`, whole-tree listings). Agents must start from
`MAP.index.md`, consult `MAP.md` via grep/targeted reads for file-level paths,
regenerate the maps if they look stale, and only walk a specific subtree as a
last resort. Explicitly scoped to structure discovery: content search (grep
for a symbol) remains allowed. No endpoints, identity/origin mappings or
migrations involved. Uncommitted.


---

# Session 55 - Strict agency billing enforcement + key/member lifecycle (2026-12-01)

Owner decision: billing strictness is DEFAULT and MANDATORY for every agency.
No per-agency opt-out flag was added. Implemented P0-P2 from the tenancy review.

## Router - strict gates (`apps/router/src/`)
- `gates.ts`: a failed balance or allowance read now DENIES with new codes
  `credits_unavailable` / `quota_unavailable` (402). `quota: undefined` means
  "gate not applicable" (embeddings); `quota: null` means "read failed".
  Free models stay exempt from the balance gate (they cost $0) but NOT from
  the member allowance gate.
- `member-quota.ts`: tagged result `{state: uncapped | ok | error}` so callers
  can distinguish "no cap set" from "cap unreadable"; missing membership, bad
  values and ledger read failures are all `error` (deny).
- `app.ts`: chat passes the member allowance into the gate; embeddings pass
  `undefined` (not gated by member cap by design). Added one webhook per event
  (warning at 80%, exceeded, unavailable) via `afterWork` so inference is never
  delayed. Added `POST /v1/internal/webhooks/drain`, protected by
  `MINERVA_WEBHOOK_DRAIN_SECRET` (`x-webhook-secret` header); returns 503 when
  unconfigured, 401 on a bad secret.
- `tenant.ts`: keys with a non-null `created_by` now revalidate the owning
  membership (active + non-viewer) on every request. Suspended/removed/demoted
  members lose access immediately; failed lookup is 401 (auth fails closed).
  Guest/legacy keys (null `created_by`) stay agency-pool credentials.
- `ledger.ts` / `app.ts`: debits now call `agency_credits_apply_capped` with
  `p_member_cap`; a concurrent call that would cross the cap returns
  `cap_exceeded` and writes NO ledger row. Residual: a burst can still receive
  free inference before the atomic debit refuses it; the ledger cannot exceed
  the cap.
- `velocity.ts`: documented the ownership decision - this in-process limiter is
  the router's only RPM guard; `agency_rate_take()` (migration 022) remains the
  portal intake limiter. No second hot-path limiter added.
- `stub.ts` + tests: added the two new denial scenarios and strict-contract
  tests (gates.test.ts, membership.test.ts, webhooks.test.ts).

## Portal (`apps/portal/app/`)
- `api/portal/keys/route.ts`: added `GET` (agency-scoped key inventory, never
  secrets) and `PATCH` (`status=revoked`, with revoked_at/by/reason). Viewers
  cannot revoke; a revoked key stops authenticating on the next router request.
- `minerva/minerva-connect.tsx`: key inventory with per-machine revoke buttons.
- `api/portal/device/approve/route.ts` + `lib/device-agency.ts`: a user in
  several agencies must now choose one explicitly (`agencySlug`); the old
  "first non-viewer row wins" guess is gone. Added 409 `org_selection_required`,
  deterministic ordering, and unit tests (`tests/device-agency.test.ts`).
  New users with no membership still get a personal agency provisioned.
- `device/device-approve.tsx`: agency picker on the device approval screen.
- `team/team-client.tsx`: caps are documented as strict; pre-attribution spend
  is explicitly excluded from cap totals.

## New webhook module (`apps/router/src/webhooks.ts`)
- Emits `member.quota.warning`, `member.quota.exceeded`, `member.cap.unavailable`
  into `webhook_deliveries` (migration 022's retryable log), HMAC-SHA256 signs
  the exact body (`x-minerva-signature`), immediate POST with backoff on
  failure, deduped per member/month. `drainWebhooks()` retries due deliveries.

## Migrations
- NEW `packages/database/migrations/046_strict_spend_caps.sql` - adds
  `agency_credits_apply_capped(...)` with an atomic, row-locked member cap check
  and idempotency; self-contained `ADD COLUMN IF NOT EXISTS` guards so an
  install that skipped 043 still applies. NOT APPLIED in this workspace (no
  live Supabase here). Must be applied before deploying the new router debits.

## Deliberately NOT changed
- No hard seat caps and no per-seat SKU: seats are free; the agency token/credit
  pool remains the cost control (owner's earlier decision).
- No fail-open toggle or per-agency strictness config: the owner made strict
  mandatory for all agencies.
- No shared-store rate limiter: documented the in-process/intake split instead.
- Guest keys stay un-attributed (agency pool), so no member cap applies to them.

## Verify commands and results
- `pnpm --filter @minerva/router typecheck` -> exit 0.
- `pnpm --filter @minerva/router test` -> 88 pass / 0 fail.
- `pnpm --filter @minerva/portal typecheck` -> exit 0.
- `pnpm --filter @minerva/portal test` -> 36 pass / 0 fail.
- `pnpm exec eslint` on all touched portal files -> no output (clean).
- Migration 046 was reviewed by hand only; no DB was available for an apply test.

---

# Session 56 - Per-member usage leaderboard for agency owners (2026-12-01)

Request: the agency owner must see who spends most and be able to cap each seat.
Attribution and per-seat caps already existed (043 + member-quota.ts + Team UI);
the missing piece was an owner-facing ranking with request/token detail and a
visible unattributed bucket.

- NEW `packages/database/migrations/047_member_usage_rollup.sql` - read-only
  SECURITY DEFINER RPC `agency_member_usage(agency_id, since)` grouping inference
  ledger rows by user_id (including the NULL/pool bucket) into spend_usd,
  requests, prompt_tokens, completion_tokens. Revoked from PUBLIC; self-contained
  ADD COLUMN IF NOT EXISTS guard for installs that skipped 043. NOT APPLIED here
  (no live DB); apply before deploying the updated portal.
- `apps/portal/app/lib/members-server.ts` - replaced the one-query-per-member
  `monthSpendByUser` with `memberUsageRollup()` returning `{readable, byUser,
  unattributed, total}`; an unreadable aggregate is flagged, never shown as $0.
- `apps/portal/app/api/portal/members/route.ts` - GET now returns per-member
  requests/tokens plus agency totals and the unattributed bucket.
- NEW `apps/portal/app/lib/spend-view.ts` - pure `rankBySpend`, `shareOfTotal`,
  `formatTokens`; unit-tested in `tests/spend-view.test.ts`.
- `apps/portal/app/team/team-client.tsx` - new "Spend this month" leaderboard
  (ranked by USD, share bar, requests/tokens, cap displayed), explicit
  unattributed row, and a note that usage follows the key's minting member.
  The existing per-seat cap inputs and owner/manager guards are unchanged.

Deliberately not changed: attribution still follows `agency_api_keys.created_by`
(one key per machine), pre-attribution rows stay NULL and unguessed, viewer
seats still cannot mint keys or set caps, and no monthly request-count cap was
added for paid plans (USD remains the enforced unit).

Verify:
- `pnpm --filter @minerva/portal typecheck` -> exit 0.
- `pnpm --filter @minerva/portal test` -> 39 pass / 0 fail.
- `pnpm exec eslint` on touched portal files -> no output (clean).
- Migration 047 reviewed by hand only; no DB was available for an apply test.

---

# Session 57 - Machine keys bill to the using member (2026-12-01)

Request: agency owners must see who spends most and cap each seat. Attribution previously
followed `agency_api_keys.created_by` (who minted the key), so an owner provisioning a
laptop for a teammate paid the teammate's spend under their own seat and cap.

- NEW `packages/database/migrations/048_per_key_member_attribution.sql` - adds
  `agency_api_keys.attributed_user_id` (FK auth.users, ON DELETE SET NULL) and backfills
  existing keys to their creator so behaviour is unchanged by default.
- `apps/router/src/tenant.ts` - `memberUserId` now resolves from
  `attributed_user_id ?? created_by`; membership revalidation checks the attributed
  member (owner/manager/operator active); guest/legacy keys stay pool credentials.
- `apps/portal/app/lib/key-attribution.ts` - pure `checkKeyAssignment()` rule: owners/
  managers may provision a key for any active non-viewer member; operators only for
  themselves; viewers cannot own keys. Unit-tested in `tests/key-attribution.test.ts`.
- `apps/portal/app/api/portal/keys/route.ts` - POST accepts `memberUserId` to bill a new
  key to another member; PATCH supports reassignment (`attributed_user_id`) alongside
  revoke; inventory selects `attributed_user_id`.
- `apps/portal/app/api/portal/device/approve/route.ts` - accepts `memberUserId` when a
  user in several agencies approves a device for a teammate; same assignment rule.
- `apps/portal/app/minerva/minerva-connect.tsx` - key inventory shows who each key
  bills to (assigned-member badge when different from the minter).
- The existing leaderboard (`memberUsageRollup`) now shows spend against the using
  member, not the minter, because ledger debits carry the attributed user_id.

Deliberately not changed: ledger rows are immutable — reassignment affects future
debts only; pre-048 rows follow their creator until reassigned.

Verify:
- `pnpm --filter @minerva/router typecheck` -> exit 0; router tests 88 pass / 0 fail.
- `pnpm --filter @minerva/portal typecheck` -> exit 0; portal tests 42 pass / 0 fail.
- `pnpm exec eslint` on touched portal files -> clean.
- Migration 048 reviewed by hand only; no DB apply test available.

# Session 56 — WhatsApp bots SaaS on the Meta Cloud API (2026-12-01)

New capability, deliberately at the edge: a dashboard plugin plus a desktop pane. One
core edit only.

- NEW `plugins/whatsapp_bots/` — `store.py` (SQLite: bots, kb_documents, kb_chunks
  FTS5, messages, onboarding states), `secrets.py` (Fernet at rest), `meta.py` (Graph
  API + `X-Hub-Signature-256`), `kb.py` (text/URL ingest, chunking, BM25 retrieval),
  `engine.py` (grounded replies via `agent.auxiliary_client.call_llm`), `webhook.py`
  (tenant resolution, dedupe, send), `dashboard/` (FastAPI router + no-build tab).
- `hermes_cli/dashboard_auth/public_paths.py` — added
  `/api/plugins/whatsapp_bots/webhook`. Meta cannot hold a dashboard session, so the
  path must be public; the handler verifies each bot's app secret before any work and
  rejects unsigned calls unless `WHATSAPP_BOTS_ALLOW_UNSIGNED=1`.
- NEW `apps/desktop/src/api/whatsapp-bots.ts` and
  `apps/desktop/src/plugins/minerva-whatsapp/{plugin.tsx,whatsapp-bots-pane.tsx}` —
  left pane, docked beside Bots/Goals/Leads.

Deliberately not changed: `plugins/platforms/whatsapp/` (the Baileys bridge that lets an
operator drive their own Minerva) and `gateway/platforms/whatsapp_cloud.py` (the
single-tenant Cloud adapter). That adapter is one phone number per process, configured by
env; bots are N rows in SQLite sharing one webhook endpoint, which the platform registry
(one instance per `Platform` enum) cannot express.

Design notes:
- Credentials are Fernet ciphertext; key at `<HERMES_HOME>/whatsapp_bots/.key` (0600) or
  `WHATSAPP_BOTS_SECRET_KEY`. Reads return `token_set` + a masked preview, never the token.
- Knowledge base is SQLite FTS5/BM25 in the profile DB — no embedding service, no new
  dependency, works offline inside a tenant container. Only `kb.retrieve` changes if
  vectors are wanted later.
- Replies run in a bounded detached task (`asyncio.Semaphore(8)`) after an immediate
  200, so Meta's retry window is never missed; every inbound `wamid` is deduped before a
  reply is generated.

Known limits:
- CJK retrieval is weak under the `unicode61` tokenizer (a whole CJK run is one token).
- Desktop Embedded Signup hands off to the dashboard tab — Meta's JS SDK needs a real
  browser tab; the pane offers manual credential creation plus the hand-off button.
- No template management or proactive sends; bots only answer inbound messages.

Verify:
- `compile()` on every new/changed Python file -> OK.
- `node --check plugins/whatsapp_bots/dashboard/dist/index.js` -> OK.
- `tsc -p apps/desktop/tsconfig.json --noEmit` -> no errors in the new files. 12
  pre-existing `Cannot find name 'hermes'` errors remain in
  `local-models-settings.test.tsx` and `projects.test.ts` (test globals only).
- `eslint` on the new desktop files -> clean. The one `@/api/*` import carries a
  scoped `no-restricted-imports` disable: the plugin SDK exposes gateway JSON-RPC but no
  REST helper, and `minerva-leads/leads-pane.tsx` imports `@/api/leads` the same way.
- No runtime test: no Meta credentials here, and the Python suite is not runnable in
  `.venv` (no pytest). First live check must be a real Embedded Signup against the
  partner app.

# Session 57 — WhatsApp onboarding brought to Embedded Signup v4 compliance (2026-12-01)

Session 56 shipped onboarding against the v2-era shape. Meta's docs (read this session)
show v2/v3 deprecated 15 Oct 2026, so this session rewrites the flow to v4 and closes the
compliance gaps.

- `plugins/whatsapp_bots/store.py` — bots gain `business_id`, `onboarding_status`,
  `partner_mode`, `coexistence`, `registered_at`, `token_expires_at`,
  `registration_pin_enc`, `data_localization_region`, `last_account_event(_at)`;
  additive `ALTER TABLE` migration (a fresh `CREATE TABLE IF NOT EXISTS` never alters an
  existing DB). New `onboarding_events` audit table and `data_deletion_requests` table.
- `plugins/whatsapp_bots/meta.py` — `exchange_code` now returns `{access_token,
  expires_in, token_type}` (the code is only valid 5 minutes); `register_phone` validates
  the 6-digit PIN and supports `data_localization_region` (ZA included);
  `deregister_phone`; `share_credit_line`; `token_problems()` (app id + scopes) and
  `token_expiry()` from `debug_token`; default Graph version v27.0.
- `plugins/whatsapp_bots/dashboard/plugin_api.py` — v4 session events
  (`FINISH` / `FINISH_WHATSAPP_BUSINESS_APP_ONBOARDING` / `CANCEL` / `ERROR`),
  coexistence skips registration, multi-WABA ownership resolution, token verified before
  use, per-step results instead of all-or-nothing, `POST /bots/{id}/finish-onboarding`
  retry, `POST /bots/{id}/deregister`, `GET /bots/{id}/onboarding`, and a Meta data
  deletion callback + status page.
- Re-authorisation: because the standard ES configuration issues a ~60-day business
  token, `onboarding/complete` now refreshes an existing bot's token in place instead of
  409ing — and only skips registration when the number really is registered.
- `plugins/whatsapp_bots/webhook.py` — handles `account_update`,
  `phone_number_name_update` and `message_template_status_update`; restriction, ban,
  deletion and deauthorisation downgrade the bot instead of leaving it "active".
- `hermes_cli/dashboard_auth/public_paths.py` — plus the two data-deletion paths (Meta
  cannot hold a session; the POST verifies Meta's `signed_request`).
- Dashboard tab: v4 modal (event-aware, required PIN, region picker) and an Onboarding
  card (warnings, customer-side steps, retry, audit trail). Desktop: types only.

Deliberately not changed: `plugins/platforms/whatsapp/` and
`gateway/platforms/whatsapp_cloud.py` remain untouched.

Verify:
- `compile()` + AST reference check across the plugin -> OK.
- `node --check` on the dashboard tab -> OK.
- `tsc -p apps/desktop/tsconfig.json --noEmit` -> no errors in the touched files.
- `eslint` on the desktop additions -> clean.
- No live Meta call: no partner credentials or test number here. The first real check is
  an Embedded Signup against the partner app, then a register + inbound message.

# Session 58 — WhatsApp billing on the existing subscription, partner secrets in the portal (2026-12-01)

Two owner decisions drove this session: every WhatsApp payment runs through the Solution
Partner credit line so messaging can be marked up inside the existing subscription, and no
partner credential may live on a tenant container.

**Billing — same subscription, not a second one**

- Meta's model changed on 1 Oct 2026: **service messages are billable** after 1,000
  delivered service messages per business number per month (previously free). That is the
  cost basis for the markup.
- `plugins/whatsapp_bots/store.py` — `usage_counters` (bot, period, category, pricing_type,
  subtype) and `messages` pricing columns. `apply_status()` counts a delivery exactly once:
  Meta attaches `pricing` to only ONE of sent/delivered/read, and `billable` is deprecated
  in favour of `type` + `category`.
- `plugins/whatsapp_bots/webhook.py` — passes `statuses[].pricing` into `apply_status`.
- NEW `apps/portal/app/api/whatsapp/usage/route.ts` — accepts ABSOLUTE counts, stores the
  delta in `whatsapp_usage`, and debits the **existing** `agency_credits_apply` ledger with
  kind `whatsapp`. Each ledger line is keyed on the absolute count, so a retried report is a
  no-op rather than a double charge.
- NEW `apps/portal/app/api/whatsapp/entitlement/route.ts` — paid = active paid subscription
  AND active agent row. The container gates bot creation, onboarding, preview and (cached
  5 min) every reply on it; a definitive "not paid" suspends the bot instead of billing us.
- `packages/database/migrations/049_whatsapp_billing.sql` — `whatsapp_usage`, the
  `whatsapp` ledger kind, and per-instance token storage.

**Secrets — portal is the trust root**

- Containers no longer need `META_APP_SECRET`, `WHATSAPP_CREDIT_LINE_ID` or
  `WHATSAPP_SYSTEM_TOKEN`. The portal performs the code exchange
  (`/api/whatsapp/exchange`, returns the token plus validity/scope/WABA diagnostics), the
  credit-line share (`/api/whatsapp/credit-line`), and webhook signature verification.
- NEW `apps/portal/app/api/whatsapp/webhook/route.ts` — one callback URL for all tenants:
  verify `X-Hub-Signature-256` with the app secret, resolve the owning container from
  `whatsapp_numbers`, forward only that tenant's slice with the container's instance token.
  Containers trust a request carrying `X-WhatsApp-Forwarded: portal` + their own token.
- NEW `apps/portal/app/api/whatsapp/numbers/route.ts` + migration 050 — phone_number_id to
  container routing, written on bot create/onboard and cleared on delete.
- Instance tokens: hash for inbound auth, AES-256-GCM ciphertext for forwarding
  (`WHATSAPP_TOKEN_ENC_KEY`, 32 bytes base64). No service-role key reaches a container.

Deliberately kept in the container: the per-agency **business token**, encrypted at rest
(`secrets.py`). It is scoped to that agency's own number, and the send path must not depend
on the portal being reachable. Centralising it would turn one portal compromise into every
tenant's token.

Verify:
- `compile()` + AST reference check across the plugin -> OK; `node --check` on the tab -> OK.
- `tsc -p apps/portal` -> 0 errors (all new routes).
- `tsc -p apps/desktop` -> no errors in touched files; `eslint` clean.
- No live Meta or Supabase call for the code paths. Migrations 049/050 **were applied** to
  the eu-central-1 Supabase project on 2026-12-01 (with the three pre-existing pending
  files 046-048), and the schema was verified afterwards: 50 tracked migrations,
  `whatsapp_usage` + `whatsapp_numbers` present, `agency_agents.instance_token_hash/_enc`
  present, ledger kind constraint includes `whatsapp`, RLS enabled on both new tables.

# Session 59 — Tenant agent provisioning (2026-12-01)

Session 58 left instance-token minting as a manual step. This session makes it a supported
operation with an auditable path.

- NEW `apps/portal/app/lib/agent-provisioning.ts` — `mintInstanceToken()` (`wai_` + 32
  random bytes), hash + AES-GCM ciphertext, `provisionAgent()` upsert on `agency_agents`,
  and `instanceEnv()` (portal URL + token + public app id/config id; never the secret).
- NEW `apps/portal/app/api/agents/provision/route.ts` — `GET` reports provisioning state
  (never mints), `POST` provisions or rotates. **Owner-only**, `dashboard_url` must be
  HTTPS (the portal forwards customer messages there), and the raw token is returned
  exactly once.
- NEW `apps/portal/scripts/provision-agent.ts` — ops CLI (`--agency`, `--name`,
  `--dashboard-url`, `--rotate`, `--status`, `--write-env`). `--write-env` writes a 0600
  file instead of printing the token, so it never lands in terminal scrollback or CI logs.
- NEW `apps/portal/tests/agent-provisioning.test.ts` — token shape/uniqueness, ciphertext
  round-trip, and the "token only when minted" env rule.

Safety rules baked in: re-running provisioning **keeps** the existing token unless
`rotate: true` (rotation disconnects the running container until its env is updated), and a
missing `dashboard_url` is reported as a warning because webhook forwarding cannot work
without it.

Verify:
- `tsc -p apps/portal` -> 0 errors (scripts and tests are inside the tsconfig include).
- `node --import tsx --test tests/agent-provisioning.test.ts` -> 3/3 pass.
- CLI usage guard exercised under tsx. No token was minted here on purpose: it would have
  been written into this transcript.

# Session 60 — Durable webhook relay for local installs (2026-12-01)

Local installs sit behind NAT, so the portal cannot forward Meta events to them over HTTP.
This session adds a durable queue plus a backend poller, and a plugin lifecycle hook to
host it.

- `hermes_cli/web_server_dashboard.py` — mounted plugin modules may expose
  `async def startup(app)` / `shutdown(app)`; collected into a module-level registry with
  `plugin_lifecycle_hooks()`.
- `hermes_cli/web_server.py` — `_lifespan` runs those hooks after `start_background_bootstrap`
  and shuts them down in the `finally` block (reverse order). This is the general
  extension point plugins lacked.
- `packages/database/migrations/051_whatsapp_event_relay.sql` — `whatsapp_events`
  (agency, phone_number_id, entry_id, payload, attempts, delivered_at), pending index,
  RLS on with no member policy (service role only).
- `apps/portal/app/api/whatsapp/webhook/route.ts` — when an agent has no `dashboard_url`,
  events are inserted into the queue instead of forwarded; response reports
  `{forwarded, queued, failed}`.
- NEW `apps/portal/app/api/whatsapp/relay/events/route.ts` — GET claims a batch
  (`attempts + 1`, dead-letter at 10), POST acks ids. At-least-once; wamid dedupe absorbs
  the overlap.
- NEW `plugins/whatsapp_bots/relay.py` — one asyncio task per process, one request per
  tick for the whole tenant (not per bot), 3s default, exponential backoff to 30s,
  fast-drain while a backlog exists.
- `plugins/whatsapp_bots/portal.py` — `fetch_events()` / `ack_events()`.
- Gating: the portal's entitlement response now carries `transport` (`direct` when the
  agent has a public URL, else `relay`). The worker starts only for `relay`; a cloud
  container never polls. Unknown transport requires an explicit
  `WHATSAPP_RELAY_POLL_SECONDS` before polling, so an unattended cloud backend cannot
  poll blindly.

Why not cron: `cron/__init__.py` — the scheduler ticks every 60s and jobs run isolated
agent sessions, so a 3s job is impossible and would be ~28,800 sessions/bot/day.

Verify:
- `compile()` + AST reference check across plugin and both core files -> OK.
- `tsc -p apps/portal` -> 0 errors (webhook, relay route, instance type).
- Migration 051 applied to eu-central-1 and verified: `whatsapp_events` present, 51
  tracked migrations, RLS enabled.
- No runtime exercise of the worker: it needs a live portal + tenant token.

# Session 61 - Retired fontconfig pin (2026-12-02)

CI's `scripts/ci/archive_inputs.py` could not download
`fontconfig_2.18.3_aarch64.deb`: the rolling Termux pool deleted that archive on
the 2.18.4 rebuild, and archive.org refused the historical fallback (403).
`pm/termux_runtime_libs.json` - the fontconfig row now pins
`fontconfig_2.18.4_aarch64.deb`, version `2.18.4`, and the pool index's SHA256
`c0e36ace6e698259bb362925f377e0c3d728079ee124d7c3655de6900da43b10`.

No identity/origin mapping, endpoints, or migrations in this session. No other
pins were touched: a repair repins only retired rows, and no other table or
lock row was found stale in the fetch used to confirm this one. The R2 archive
cache is keyed by digest, so the new sha256 naturally selects a new object; no
R2 mutation was performed here.

Verify:
- Fetched `https://packages.termux.dev/apt/termux-main/dists/stable/main/binary-aarch64/Packages` -> fontconfig stanza: Version 2.18.4, `Filename: pool/main/f/fontconfig/fontconfig_2.18.4_aarch64.deb`, `SHA256: c0e36ace6e698259bb362925f377e0c3d728079ee124d7c3655de6900da43b10`.
- `python -c "import json,pathlib; ..."` -> table parses; fontconfig sha256 is 64 lowercase hex chars and equals the index value.
- `git diff -- pm/termux_runtime_libs.json` -> only the fontconfig row changed (sha256, url, version).
- CI re-run not performed from this machine (no runner credentials).