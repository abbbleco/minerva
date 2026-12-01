import { contextBridge, ipcRenderer, webFrame, webUtils } from 'electron'

import type { DesktopProfileRoute } from './desktop-profile'
import type { HudModifierApi, HudModifierStatus } from './hud-modifier-types'
import { customWindowControlsEnabled } from './window-controls'

// Which translucency the OS can back. Asked synchronously because the renderer
// needs it before its first paint, and answered by main because deciding it
// needs `os.release()` — a sandboxed preload may only require electron, events,
// timers and url, so importing node:os here throws before contextBridge runs
// and takes the ENTIRE bridge down with it (window.hermesDesktop undefined =>
// "Desktop IPC bridge is unavailable"). No reply means no glass, which degrades
// to an ordinary opaque window rather than a page thinned over nothing.
const translucencySupport = ipcRenderer.sendSync('minerva:translucency:support')
const hudWindowing = ipcRenderer.sendSync('minerva:hud:windowing')
const hudNativeDrag = hudWindowing?.nativeDrag === true

const launchFlags: { localModels?: boolean; guestOnboarding?: boolean } | undefined =
  ipcRenderer.sendSync('minerva:feature-flags')

// Local, sanitized skin payload for the first renderer theme paint. This does
// not wait on `gateway.ready`, so an unreachable remote primary cannot force
// the built-in palette over the skin configured on this machine.
const localSkin = ipcRenderer.sendSync('minerva:skin:local')

import { unwrapExpectedNotFound } from './api-expected-404'

contextBridge.exposeInMainWorld('hermesDesktop', {
  glassSupported: translucencySupport?.glass === true,
  translucencySupported: translucencySupport?.translucency === true,
  // Launch-flag fact: the app was started with --local, so the renderer may
  // show the local-models surfaces. Static for the window's lifetime.
  localModelsEnabled: launchFlags?.localModels === true,
  // Launch-flag fact: the Nous free tier is on for this launch
  // (HERMES_GUEST_ONBOARDING=1 or --guest-onboarding). Read-only; the same
  // decision is stamped onto every backend the app spawns.
  guestOnboardingEnabled: launchFlags?.guestOnboarding === true,
  localSkin: localSkin && typeof localSkin === 'object' ? localSkin : null,
  getConnection: (profile, opts) => ipcRenderer.invoke('minerva:connection', profile, opts),
  // Loopback origin that hosts YouTube's player for the file:// renderer.
  getEmbedHostOrigin: () => ipcRenderer.invoke('minerva:embed-host:origin'),
  // Registry-scoped backend resolution: { connectionId, profile } → descriptor.
  getConnectionFor: payload => ipcRenderer.invoke('minerva:connection:for', payload),
  getProfileRoutes: profiles => ipcRenderer.invoke('minerva:plugin-profile-routes', profiles),
  revalidateConnection: () => ipcRenderer.invoke('minerva:connection:revalidate'),
  touchBackend: (profile, options) => ipcRenderer.invoke('minerva:backend:touch', profile, options),
  getPoolLimits: () => ipcRenderer.invoke('minerva:pool-limits:get'),
  setPoolLimits: limits => ipcRenderer.invoke('minerva:pool-limits:set', limits),
  getGatewayWsUrl: profile => ipcRenderer.invoke('minerva:gateway:ws-url', profile),
  // Registry-scoped fresh WS URL: { connectionId, profile } → result shape of
  // getGatewayWsUrl, minted against that connection's backend.
  getGatewayWsUrlFor: payload => ipcRenderer.invoke('minerva:gateway:ws-url-for', payload),
  // Union agent roster across every registered connection.
  getAgentRoster: () => ipcRenderer.invoke('minerva:agents:roster'),
  openSessionWindow: (sessionId, opts) => ipcRenderer.invoke('minerva:window:openSession', sessionId, opts),
  openSessionInTerminal: (sessionId, opts) => ipcRenderer.invoke('minerva:window:openInTerminal', sessionId, opts),
  openWindow: (options?: DesktopProfileRoute) => ipcRenderer.invoke('minerva:window:openInstance', options),
  openBrowserWindow: tabId => ipcRenderer.invoke('minerva:window:openBrowser', tabId),
  windowRelay: {
    send: payload => ipcRenderer.send('minerva:window:relay', payload),
    onMessage: callback => {
      const listener = (_event, payload) => callback(payload)
      ipcRenderer.on('minerva:window:relay', listener)

      return () => ipcRenderer.removeListener('minerva:window:relay', listener)
    }
  },
  onBrowserPopoutClosed: callback => {
    const listener = (_event, tabId) => callback(tabId)
    ipcRenderer.on('minerva:browser-popout:closed', listener)

    return () => ipcRenderer.removeListener('minerva:browser-popout:closed', listener)
  },
  claimAmbientCue: key => ipcRenderer.invoke('minerva:ambient:claim', key),
  windowControls: {
    custom: customWindowControlsEnabled(),
    minimize: () => ipcRenderer.send('minerva:window-control', 'minimize'),
    toggleMaximize: () => ipcRenderer.send('minerva:window-control', 'toggle-maximize'),
    close: () => ipcRenderer.send('minerva:window-control', 'close')
  },
  wakeIndicator: {
    getState: () => ipcRenderer.invoke('minerva:wake-indicator:get'),
    setState: state => ipcRenderer.send('minerva:wake-indicator:set', state),
    onState: callback => {
      const listener = (_event, state) => callback(state)
      ipcRenderer.on('minerva:wake-indicator:state', listener)

      return () => ipcRenderer.removeListener('minerva:wake-indicator:state', listener)
    }
  },
  chatOnboarding: {
    grow: request => ipcRenderer.send('minerva:chat-onboarding:grow', request),
    soloBoot: () => ipcRenderer.send('minerva:chat-onboarding:solo-boot')
  },
  petOverlay: {
    // Main renderer → main process: window lifecycle + drag. `request` is
    // `{ bounds, screen }`; resolves with the screen bounds it actually used.
    open: request => ipcRenderer.invoke('minerva:pet-overlay:open', request),
    close: () => ipcRenderer.invoke('minerva:pet-overlay:close'),
    setBounds: bounds => ipcRenderer.send('minerva:pet-overlay:set-bounds', bounds),
    setIgnoreMouse: ignore => ipcRenderer.send('minerva:pet-overlay:ignore-mouse', ignore),
    // Flip the overlay focusable (and focus it) while the composer needs keys.
    setFocusable: focusable => ipcRenderer.send('minerva:pet-overlay:set-focusable', focusable),
    // Main renderer → overlay (forwarded by main): push the latest pet state.
    pushState: payload => ipcRenderer.send('minerva:pet-overlay:state', payload),
    // Overlay → main renderer (forwarded by main): pop back in / composer submit.
    control: payload => ipcRenderer.send('minerva:pet-overlay:control', payload),
    // Overlay subscribes to state pushes.
    onState: callback => {
      const listener = (_event, payload) => callback(payload)
      ipcRenderer.on('minerva:pet-overlay:state', listener)

      return () => ipcRenderer.removeListener('minerva:pet-overlay:state', listener)
    },
    // Main renderer subscribes to overlay control messages.
    onControl: callback => {
      const listener = (_event, payload) => callback(payload)
      ipcRenderer.on('minerva:pet-overlay:control', listener)

      return () => ipcRenderer.removeListener('minerva:pet-overlay:control', listener)
    }
  },
  // HUD mode: the chrome-free floating chat. A full app renderer (own gateway)
  // sized as a floating bar, so it mounts the real composer. Main owns the
  // window; `onChanged` keeps every window's toggle truthful.
  hud: {
    nativeDrag: hudNativeDrag,
    windowing: {
      clientPlacement: hudWindowing?.clientPlacement !== false,
      controlDrag: hudWindowing?.controlDrag === true,
      nativeDrag: hudNativeDrag,
      solid: hudWindowing?.solid === true,
      workspaceTransfer: hudWindowing?.workspaceTransfer === true
    },
    open: request => ipcRenderer.invoke('minerva:hud:open', request),
    close: () => ipcRenderer.invoke('minerva:hud:close'),
    setIgnoreMouse: ignore => ipcRenderer.send('minerva:hud:ignore-mouse', ignore),
    beginMove: () => ipcRenderer.send('minerva:hud:begin-move'),
    endMove: () => ipcRenderer.send('minerva:hud:end-move'),
    moveBy: delta => ipcRenderer.send('minerva:hud:move-by', delta),
    setWorkspaceTransfer: transferring => ipcRenderer.send('minerva:hud:workspace-transfer', transferring),
    setBounds: bounds => ipcRenderer.send('minerva:hud:set-bounds', bounds),
    resetLayout: () => ipcRenderer.invoke('minerva:hud:reset-layout'),
    // Whether the band covers the window below the bar. Main pairs it with the
    // user's translucency setting to decide the native frost (macOS vibrancy /
    // Windows 11 DWM backdrop) — see hudFrostFor.
    setFrost: showing => ipcRenderer.invoke('minerva:hud:frost', showing),
    // The HUD tells main which session it is on; main hands that back to the
    // app window when the HUD closes, so the app can re-home onto it.
    setSession: sessionId => ipcRenderer.send('minerva:hud:session', sessionId),
    onGoto: callback => {
      const listener = (_event, sessionId) => callback(sessionId)
      ipcRenderer.on('minerva:hud:goto', listener)

      return () => ipcRenderer.removeListener('minerva:hud:goto', listener)
    },
    onChanged: callback => {
      const listener = (_event, state) => callback(state)
      ipcRenderer.on('minerva:hud:changed', listener)

      return () => ipcRenderer.removeListener('minerva:hud:changed', listener)
    },
    // Linux only, and silent elsewhere: where the cursor is, in page
    // coordinates, or null when it has left the window. Stands in for the
    // mousemove that `setIgnoreMouseEvents(true, { forward: true })` delivers on
    // macOS and Windows but not here.
    onCursor: callback => {
      const listener = (_event, point) => callback(point)
      ipcRenderer.on('minerva:hud:cursor', listener)

      return () => ipcRenderer.removeListener('minerva:hud:cursor', listener)
    },
    // Main's game-overlay watch: whether a fullscreen app (a game) is under
    // the HUD, so the renderer can step back to the low-opacity overlay
    // treatment while one owns the screen.
    onGameOverlay: callback => {
      const listener = (_event, state) => callback(state)
      ipcRenderer.on('minerva:hud:game-overlay', listener)

      return () => ipcRenderer.removeListener('minerva:hud:game-overlay', listener)
    }
  },
  hudModifier: {
    getSettings: () => ipcRenderer.invoke('minerva:hud-modifier:settings:get'),
    setEnabled: enabled => ipcRenderer.invoke('minerva:hud-modifier:settings:set', enabled),
    openPermissionSettings: () => ipcRenderer.invoke('minerva:hud-modifier:permission'),
    onStatus: callback => {
      const listener = (_event: Electron.IpcRendererEvent, status: HudModifierStatus) => callback(status)
      ipcRenderer.on('minerva:hud-modifier:status', listener)

      return () => ipcRenderer.removeListener('minerva:hud-modifier:status', listener)
    }
  } satisfies HudModifierApi,
  // macOS native screenshot gesture; captures require a main-issued request.
  screenshot:
    process.platform === 'darwin'
      ? {
          getSettings: () => ipcRenderer.invoke('minerva:screenshot:settings:get'),
          setEnabled: enabled => ipcRenderer.invoke('minerva:screenshot:settings:set', enabled),
          openPermissionSettings: kind => ipcRenderer.invoke('minerva:screenshot:permission', kind),
          capture: requestId => ipcRenderer.invoke('minerva:screenshot:capture', requestId),
          onStatus: callback => {
            const listener = (_event, status) => callback(status)
            ipcRenderer.on('minerva:screenshot:status', listener)

            return () => ipcRenderer.removeListener('minerva:screenshot:status', listener)
          },
          onRequest: callback => {
            const channel = 'minerva:screenshot:request'
            const listener = (_event, requestId) => callback(requestId)

            if (ipcRenderer.listenerCount(channel) === 0) {
              ipcRenderer.send('minerva:screenshot:subscribe', true)
            }

            ipcRenderer.on(channel, listener)

            return () => {
              ipcRenderer.removeListener(channel, listener)

              if (ipcRenderer.listenerCount(channel) === 0) {
                ipcRenderer.send('minerva:screenshot:subscribe', false)
              }
            }
          }
        }
      : undefined,
  // Quick Entry: the global-hotkey mini composer window. Main owns the OS
  // shortcut + the persisted preference; the quick window only captures text
  // and hands it back, and the primary renderer submits it through the normal
  // prompt path.
  quickEntry: {
    getSettings: () => ipcRenderer.invoke('minerva:quick-entry:settings:get'),
    setSettings: patch => ipcRenderer.invoke('minerva:quick-entry:settings:set', patch),
    // Invoke returns the delivery result so the draft is not lost (#85590).
    submit: payload => ipcRenderer.invoke('minerva:quick-entry:submit', payload),
    // Main cannot invoke the primary renderer, so it receives this ack (#85590).
    ackSubmit: (correlationId, result) => ipcRenderer.send('minerva:quick-entry:ack', { correlationId, result }),
    dismiss: () => ipcRenderer.send('minerva:quick-entry:dismiss'),
    // Primary renderer → main → quick window: gateway connection state + the
    // recent-session options the target picker offers. Main caches the latest
    // payload so a freshly spawned quick window starts from truth.
    pushState: payload => ipcRenderer.send('minerva:quick-entry:state', payload),
    // Quick window subscribes to those pushes.
    onState: callback => {
      const listener = (_event, payload) => callback(payload)
      ipcRenderer.on('minerva:quick-entry:state', listener)

      return () => ipcRenderer.removeListener('minerva:quick-entry:state', listener)
    },
    // Main → primary renderer: a submit captured by the quick window.
    onSubmit: callback => {
      const listener = (_event, payload) => callback(payload)
      ipcRenderer.on('minerva:quick-entry:submit', listener)

      return () => ipcRenderer.removeListener('minerva:quick-entry:submit', listener)
    },
    // Main → quick window: you were just summoned (reset draft + refocus).
    onShown: callback => {
      const listener = () => callback()
      ipcRenderer.on('minerva:quick-entry:shown', listener)

      return () => ipcRenderer.removeListener('minerva:quick-entry:shown', listener)
    },
    // Main → quick window: the outcome of a submit whose relay already timed
    // out. Delivery is now KNOWN — reconcile the unknown state instead of
    // leaving the user to resend a prompt that may already be delivered.
    onLateResult: callback => {
      const listener = (_event, payload) => callback(payload)
      ipcRenderer.on('minerva:quick-entry:late-result', listener)

      return () => ipcRenderer.removeListener('minerva:quick-entry:late-result', listener)
    }
  },
  getBootProgress: () => ipcRenderer.invoke('minerva:boot-progress:get'),
  getConnectionConfig: profile => ipcRenderer.invoke('minerva:connection-config:get', profile),
  saveConnectionConfig: payload => ipcRenderer.invoke('minerva:connection-config:save', payload),
  applyConnectionConfig: payload => ipcRenderer.invoke('minerva:connection-config:apply', payload),
  testConnectionConfig: payload => ipcRenderer.invoke('minerva:connection-config:test', payload),
  // Opt-in OS-keychain encryption for stored gateway secrets (default off —
  // see secret-storage-policy.ts). get never touches the OS keychain.
  getSecretStorageEncryption: () => ipcRenderer.invoke('minerva:secret-storage:get'),
  setSecretStorageEncryption: (on: boolean) => ipcRenderer.invoke('minerva:secret-storage:set', on),
  // v2 multi-connection registry: named agent sources (local / remote / cloud / ssh).
  connections: {
    list: () => ipcRenderer.invoke('minerva:connections:list'),
    save: payload => ipcRenderer.invoke('minerva:connections:save', payload),
    remove: id => ipcRenderer.invoke('minerva:connections:remove', id),
    setPrimary: id => ipcRenderer.invoke('minerva:connections:set-primary', id),
    setLaunchMode: mode => ipcRenderer.invoke('minerva:connections:set-launch-mode', mode),
    setLastUsed: id => ipcRenderer.invoke('minerva:connections:set-last-used', id),
    test: id => ipcRenderer.invoke('minerva:connections:test', id),
    updateManaged: id => ipcRenderer.invoke('minerva:connections:update-managed', id),
    // Fan out `minerva update` to every eligible registered connection.
    // Optional excludeIds skips rows the caller updates through another path.
    updateAll: options => ipcRenderer.invoke('minerva:connections:update-all', options),
    // Registry lifecycle push (main → renderer): a connection was removed or
    // materially edited, so secondaries scoped to it must be disposed (and,
    // for edits, re-dialed at the new target).
    onChanged: callback => {
      const listener = (_event, payload) => callback(payload)
      ipcRenderer.on('minerva:connections:changed', listener)

      return () => ipcRenderer.removeListener('minerva:connections:changed', listener)
    }
  },
  sshConfigHosts: () => ipcRenderer.invoke('minerva:ssh-config:hosts'),
  sshResolveHost: host => ipcRenderer.invoke('minerva:ssh-config:resolve', host),
  probeConnectionConfig: remoteUrl => ipcRenderer.invoke('minerva:connection-config:probe', remoteUrl),
  // `options` lets a registry-editor draft sign in BEFORE it is saved: the
  // main process settles the draft's connection id up front so the login
  // window writes into the per-connection cookie jar the saved entry will
  // read (not the legacy shared jar an unsaved URL would fall back to).
  oauthLoginConnectionConfig: (remoteUrl, options) =>
    ipcRenderer.invoke('minerva:connection-config:oauth-login', remoteUrl, options),
  oauthLogoutConnectionConfig: remoteUrl => ipcRenderer.invoke('minerva:connection-config:oauth-logout', remoteUrl),
  // Minerva Cloud: one portal login powers discovery + silent per-agent sign-in
  // (cloud-auto-discovery Phase 3).
  cloud: {
    status: () => ipcRenderer.invoke('minerva:cloud:status'),
    login: () => ipcRenderer.invoke('minerva:cloud:login'),
    logout: () => ipcRenderer.invoke('minerva:cloud:logout'),
    discover: org => ipcRenderer.invoke('minerva:cloud:discover', org),
    agentSignIn: dashboardUrl => ipcRenderer.invoke('minerva:cloud:agent-sign-in', dashboardUrl)
  },
  profile: {
    getDefault: () => ipcRenderer.invoke('minerva:profile:default:get'),
    setDefault: (route: DesktopProfileRoute) => ipcRenderer.invoke('minerva:profile:default:set', route),
    onDefaultChanged: (callback: (route: DesktopProfileRoute | null) => void) => {
      const listener = (_event: Electron.IpcRendererEvent, route: DesktopProfileRoute | null) => callback(route)
      ipcRenderer.on('minerva:profile:default:changed', listener)

      return () => ipcRenderer.removeListener('minerva:profile:default:changed', listener)
    },
    get: () => ipcRenderer.invoke('minerva:profile:get'),
    remember: name => ipcRenderer.invoke('minerva:profile:remember', name),
    set: name => ipcRenderer.invoke('minerva:profile:set', name)
  },
  // The handler resolves an expected 404 with a sentinel instead of rejecting
  // (Electron logs a stack for every rejected invoke). Turn it back into the
  // rejection the renderer expects — see electron/api-expected-404.ts.
  api: request => ipcRenderer.invoke('minerva:api', request).then(unwrapExpectedNotFound),
  notify: payload => ipcRenderer.invoke('minerva:notify', payload),
  claimStartupLatency: () => ipcRenderer.invoke('minerva:startup-latency:claim'),
  requestMicrophoneAccess: () => ipcRenderer.invoke('minerva:requestMicrophoneAccess'),
  readWindowBelow: () => ipcRenderer.invoke('minerva:window:readBelow'),
  readFileDataUrl: filePath => ipcRenderer.invoke('minerva:readFileDataUrl', filePath),
  readFileDataUrlForAttach: filePath => ipcRenderer.invoke('minerva:readFileDataUrlForAttach', filePath),
  dataUrlReadMax: {
    get: () => ipcRenderer.invoke('minerva:data-url-read-max:get'),
    set: maxMb => ipcRenderer.invoke('minerva:data-url-read-max:set', maxMb)
  },
  readFileText: filePath => ipcRenderer.invoke('minerva:readFileText', filePath),
  readPluginSource: (filePath: string) => ipcRenderer.invoke('minerva:readPluginSource', filePath),
  selectPaths: options => ipcRenderer.invoke('minerva:selectPaths', options),
  selectSavePath: options => ipcRenderer.invoke('minerva:selectSavePath', options),
  writeClipboard: text => ipcRenderer.invoke('minerva:writeClipboard', text),
  readClipboard: () => ipcRenderer.invoke('minerva:readClipboard'),
  saveGatewayFile: payload => ipcRenderer.invoke('minerva:saveGatewayFile', payload),
  saveImageFromUrl: url => ipcRenderer.invoke('minerva:saveImageFromUrl', url),
  contextMenuEdit: command => ipcRenderer.invoke('minerva:context-menu:edit', command),
  contextMenuCopyImage: () => ipcRenderer.invoke('minerva:context-menu:copy-image'),
  contextMenuSpellcheck: action => ipcRenderer.invoke('minerva:context-menu:spellcheck', action),
  contextMenuGuestAddWord: payload => ipcRenderer.invoke('minerva:context-menu:guest-add-word', payload),
  onContextMenuSpellcheck: callback => {
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('minerva:context-menu-spellcheck', listener)

    return () => ipcRenderer.removeListener('minerva:context-menu-spellcheck', listener)
  },
  saveImageBuffer: (data, ext, name) => ipcRenderer.invoke('minerva:saveImageBuffer', { data, ext, name }),
  capturePreview: payload => ipcRenderer.invoke('minerva:capturePreview', payload),
  savePastedText: text => ipcRenderer.invoke('minerva:savePastedText', { text }),
  saveClipboardImage: () => ipcRenderer.invoke('minerva:saveClipboardImage'),
  getPathForFile: file => {
    try {
      return webUtils.getPathForFile(file) || ''
    } catch {
      return ''
    }
  },
  normalizePreviewTarget: (target, baseDir) => ipcRenderer.invoke('minerva:normalizePreviewTarget', target, baseDir),
  watchPreviewFile: url => ipcRenderer.invoke('minerva:watchPreviewFile', url),
  watchDirectory: dir => ipcRenderer.invoke('minerva:watchDirectory', dir),
  stopPreviewFileWatch: id => ipcRenderer.invoke('minerva:stopPreviewFileWatch', id),
  setActiveWork: payload => ipcRenderer.send('minerva:active-work', payload),
  setTitleBarTheme: payload => ipcRenderer.send('minerva:titlebar-theme', payload),
  setNativeTheme: mode => ipcRenderer.send('minerva:native-theme', mode),
  setTranslucency: payload => ipcRenderer.send('minerva:translucency', payload),
  setKeepAwake: on => ipcRenderer.send('minerva:keep-awake', on),
  minimizeToTray: {
    get: () => ipcRenderer.invoke('minerva:minimize-to-tray:get'),
    set: on => ipcRenderer.invoke('minerva:minimize-to-tray:set', on),
    onChanged: callback => {
      const listener = (_event, status) => callback(status)
      ipcRenderer.on('minerva:minimize-to-tray:changed', listener)

      return () => ipcRenderer.removeListener('minerva:minimize-to-tray:changed', listener)
    }
  },
  setDisableF12: blocked => ipcRenderer.send('minerva:devtools:disable-f12', blocked),
  setF12ShortcutActive: active => ipcRenderer.send('minerva:f12ShortcutActive', Boolean(active)),
  onF12Shortcut: callback => {
    const listener = (_event, input) => callback(input)
    ipcRenderer.on('minerva:f12-shortcut', listener)

    return () => ipcRenderer.removeListener('minerva:f12-shortcut', listener)
  },
  setPreviewShortcutActive: active => ipcRenderer.send('minerva:previewShortcutActive', Boolean(active)),
  setPreviewGuestHidden: (webContentsId, hidden) =>
    ipcRenderer.send('minerva:preview-guest-hidden', { webContentsId, hidden: Boolean(hidden) }),
  openExternal: url => ipcRenderer.invoke('minerva:openExternal', url),
  mcpOauth: {
    // One-shot loopback listener for MCP OAuth against remote backends: bind
    // on this machine, hand redirectUri to mcp.servers.oauth.start, then wait
    // for the provider redirect and relay code/state via oauth.callback.
    listen: () => ipcRenderer.invoke('minerva:mcp-oauth:listen'),
    wait: (id, timeoutMs) => ipcRenderer.invoke('minerva:mcp-oauth:wait', id, timeoutMs),
    cancel: id => ipcRenderer.invoke('minerva:mcp-oauth:cancel', id)
  },
  openPreviewInBrowser: url => ipcRenderer.invoke('minerva:openPreviewInBrowser', url),
  reachPreviewUrl: url => ipcRenderer.invoke('minerva:preview:reach', url),
  setActiveConnectionRoute: route => ipcRenderer.send('minerva:connection:active-route', route),
  fetchLinkTitle: url => ipcRenderer.invoke('minerva:fetchLinkTitle', url),
  resolveFavicon: url => ipcRenderer.invoke('minerva:resolveFavicon', url),
  sanitizeWorkspaceCwd: cwd => ipcRenderer.invoke('minerva:workspace:sanitize', cwd),
  settings: {
    getDefaultProjectDir: () => ipcRenderer.invoke('minerva:setting:defaultProjectDir:get'),
    setDefaultProjectDir: dir => ipcRenderer.invoke('minerva:setting:defaultProjectDir:set', dir),
    pickDefaultProjectDir: () => ipcRenderer.invoke('minerva:setting:defaultProjectDir:pick')
  },
  zoom: {
    // Current zoom of this window, as { level, percent }.
    get: () => ipcRenderer.invoke('minerva:zoom:get'),
    // Synchronous zoom factor (1 = 100%). Coordinate math needs it in the
    // same tick as the event it converts, so no IPC round-trip here.
    factor: () => webFrame.getZoomFactor(),
    setPercent: percent => ipcRenderer.send('minerva:zoom:set-percent', percent),
    // Fires on every zoom change, including the Ctrl/Cmd +/-/0 shortcuts,
    // so the settings UI can stay in sync with the keyboard.
    onChanged: callback => {
      const listener = (_event, payload) => callback(payload)
      ipcRenderer.on('minerva:zoom:changed', listener)

      return () => ipcRenderer.removeListener('minerva:zoom:changed', listener)
    }
  },
  revealLogs: () => ipcRenderer.invoke('minerva:logs:reveal'),
  getRecentLogs: () => ipcRenderer.invoke('minerva:logs:recent'),
  // Fire-and-forget: persists a renderer error-boundary catch (with component
  // stack) to desktop.log so crashes survive the window (#79428).
  reportRendererError: report => ipcRenderer.send('minerva:logs:renderer-error', report),
  logLine: (line: string): void => ipcRenderer.send('minerva:logs:renderer-line', line),
  readDir: dirPath => ipcRenderer.invoke('minerva:fs:readDir', dirPath),
  gitRoot: startPath => ipcRenderer.invoke('minerva:fs:gitRoot', startPath),
  revealPath: targetPath => ipcRenderer.invoke('minerva:fs:reveal', targetPath),
  openDir: dirPath => ipcRenderer.invoke('minerva:fs:openDir', dirPath),
  desktopPluginsRoot: () => ipcRenderer.invoke('minerva:fs:desktopPluginsRoot'),
  reconcileDesktopPlugins: () => ipcRenderer.invoke('minerva:fs:reconcileDesktopPlugins'),
  logsRoot: (profile?: string) => ipcRenderer.invoke('minerva:fs:logsRoot', profile),
  renamePath: (targetPath, newName) => ipcRenderer.invoke('minerva:fs:rename', targetPath, newName),
  writeTextFile: (filePath, content) => ipcRenderer.invoke('minerva:fs:writeText', filePath, content),
  trashPath: targetPath => ipcRenderer.invoke('minerva:fs:trash', targetPath),
  git: {
    worktreeList: repoPath => ipcRenderer.invoke('minerva:git:worktreeList', repoPath),
    worktreeAdd: (repoPath, options) => ipcRenderer.invoke('minerva:git:worktreeAdd', repoPath, options),
    worktreeRemove: (repoPath, worktreePath, options) =>
      ipcRenderer.invoke('minerva:git:worktreeRemove', repoPath, worktreePath, options),
    branchSwitch: (repoPath, branch) => ipcRenderer.invoke('minerva:git:branchSwitch', repoPath, branch),
    branchList: repoPath => ipcRenderer.invoke('minerva:git:branchList', repoPath),
    baseBranchList: repoPath => ipcRenderer.invoke('minerva:git:baseBranchList', repoPath),
    repoStatus: repoPath => ipcRenderer.invoke('minerva:git:repoStatus', repoPath),
    fileDiff: (repoPath, filePath) => ipcRenderer.invoke('minerva:git:fileDiff', repoPath, filePath),
    scanRepos: (roots, options) => ipcRenderer.invoke('minerva:git:scanRepos', roots, options),
    review: {
      list: (repoPath, scope, baseRef) => ipcRenderer.invoke('minerva:git:review:list', repoPath, scope, baseRef),
      diff: (repoPath, filePath, scope, baseRef, staged) =>
        ipcRenderer.invoke('minerva:git:review:diff', repoPath, filePath, scope, baseRef, staged),
      stage: (repoPath, filePath) => ipcRenderer.invoke('minerva:git:review:stage', repoPath, filePath),
      unstage: (repoPath, filePath) => ipcRenderer.invoke('minerva:git:review:unstage', repoPath, filePath),
      revert: (repoPath, filePath) => ipcRenderer.invoke('minerva:git:review:revert', repoPath, filePath),
      revParse: (repoPath, ref) => ipcRenderer.invoke('minerva:git:review:revParse', repoPath, ref),
      commit: (repoPath, message, push) => ipcRenderer.invoke('minerva:git:review:commit', repoPath, message, push),
      commitContext: repoPath => ipcRenderer.invoke('minerva:git:review:commitContext', repoPath),
      push: repoPath => ipcRenderer.invoke('minerva:git:review:push', repoPath),
      shipInfo: repoPath => ipcRenderer.invoke('minerva:git:review:shipInfo', repoPath),
      prList: (repoPath, branches, numbers) =>
        ipcRenderer.invoke('minerva:git:review:prList', repoPath, branches, numbers),
      createPr: repoPath => ipcRenderer.invoke('minerva:git:review:createPr', repoPath)
    }
  },
  terminal: {
    attach: id => ipcRenderer.invoke('minerva:terminal:attach', id),
    cwd: id => ipcRenderer.invoke('minerva:terminal:cwd', id),
    dispose: id => ipcRenderer.invoke('minerva:terminal:dispose', id),
    resize: (id, size) => ipcRenderer.invoke('minerva:terminal:resize', id, size),
    start: options => ipcRenderer.invoke('minerva:terminal:start', options),
    write: (id, data) => ipcRenderer.invoke('minerva:terminal:write', id, data),
    onData: (id, callback) => {
      const channel = `hermes:terminal:${id}:data`
      const listener = (_event, payload) => callback(payload)
      ipcRenderer.on(channel, listener)

      return () => ipcRenderer.removeListener(channel, listener)
    },
    onExit: (id, callback) => {
      const channel = `hermes:terminal:${id}:exit`
      const listener = (_event, payload) => callback(payload)
      ipcRenderer.on(channel, listener)

      return () => ipcRenderer.removeListener(channel, listener)
    }
  },
  onClosePreviewRequested: callback => {
    const listener = () => callback()
    ipcRenderer.on('minerva:close-preview-requested', listener)

    return () => ipcRenderer.removeListener('minerva:close-preview-requested', listener)
  },
  onPreviewNav: callback => {
    const listener = (_event, command) => callback(command)
    ipcRenderer.on('minerva:preview-nav', listener)

    return () => ipcRenderer.removeListener('minerva:preview-nav', listener)
  },
  onOpenFolderRequested: callback => {
    const listener = () => callback()
    ipcRenderer.on('minerva:open-folder-requested', listener)

    return () => ipcRenderer.removeListener('minerva:open-folder-requested', listener)
  },
  onOpenUpdatesRequested: callback => {
    const listener = () => callback()
    ipcRenderer.on('minerva:open-updates', listener)

    return () => ipcRenderer.removeListener('minerva:open-updates', listener)
  },
  onDeepLink: callback => {
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('minerva:deep-link', listener)

    return () => ipcRenderer.removeListener('minerva:deep-link', listener)
  },
  signalDeepLinkReady: () => ipcRenderer.invoke('minerva:deep-link-ready'),
  probePluginRepo: payload => ipcRenderer.invoke('minerva:plugin:probe', payload),
  installDesktopPlugin: payload => ipcRenderer.invoke('minerva:plugin:installDesktop', payload),
  removeDesktopPlugin: payload => ipcRenderer.invoke('minerva:plugin:removeDesktop', payload),
  onWindowStateChanged: callback => {
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('minerva:window-state-changed', listener)

    return () => ipcRenderer.removeListener('minerva:window-state-changed', listener)
  },
  onFocusSession: callback => {
    const listener = (_event, sessionId) => callback(sessionId)
    ipcRenderer.on('minerva:focus-session', listener)

    return () => ipcRenderer.removeListener('minerva:focus-session', listener)
  },
  onNotificationAction: callback => {
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('minerva:notification-action', listener)

    return () => ipcRenderer.removeListener('minerva:notification-action', listener)
  },
  onNotificationActivate: callback => {
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('minerva:notification-activate', listener)

    return () => ipcRenderer.removeListener('minerva:notification-activate', listener)
  },
  onExternalOpenFailed: callback => {
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('minerva:external-open-failed', listener)

    return () => ipcRenderer.removeListener('minerva:external-open-failed', listener)
  },
  onPreviewFileChanged: callback => {
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('minerva:preview-file-changed', listener)

    return () => ipcRenderer.removeListener('minerva:preview-file-changed', listener)
  },
  onBackendExit: callback => {
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('minerva:backend-exit', listener)

    return () => ipcRenderer.removeListener('minerva:backend-exit', listener)
  },
  // Cooperative pool retirement (main → renderer): the pooled backend under
  // `poolKey` is being stopped for a foreground open. Park that scope; do not
  // redial into the slot it vacated.
  onPoolBackendRetiring: callback => {
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('minerva:pool:retiring', listener)

    return () => ipcRenderer.removeListener('minerva:pool:retiring', listener)
  },
  // Soft gateway-mode apply finished tearing down the primary backend. Renderer
  // should wipe session lists + re-dial without a window reload.
  onConnectionApplied: callback => {
    const listener = () => callback()
    ipcRenderer.on('minerva:connection:applied', listener)

    return () => ipcRenderer.removeListener('minerva:connection:applied', listener)
  },
  onPowerResume: callback => {
    const listener = () => callback()
    ipcRenderer.on('minerva:power-resume', listener)

    return () => ipcRenderer.removeListener('minerva:power-resume', listener)
  },
  // AC ↔ battery transitions; renderers slow their backstop polls on battery.
  getOnBattery: () => ipcRenderer.invoke('minerva:power-battery:get'),
  onBatteryChanged: callback => {
    const listener = (_event, onBattery) => callback(Boolean(onBattery))
    ipcRenderer.on('minerva:power-battery', listener)

    return () => ipcRenderer.removeListener('minerva:power-battery', listener)
  },
  onBootProgress: callback => {
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('minerva:boot-progress', listener)

    return () => ipcRenderer.removeListener('minerva:boot-progress', listener)
  },
  // First-launch bootstrap progress -- emitted by the install.ps1 stage
  // runner in main.ts (apps/desktop/electron/bootstrap-runner.ts).
  // Renderer's install overlay subscribes to live events and queries the
  // current snapshot via getBootstrapState() to recover after a devtools
  // reload mid-bootstrap.
  getBootstrapState: () => ipcRenderer.invoke('minerva:bootstrap:get'),
  probeLocalBackend: () => ipcRenderer.invoke('minerva:local-backend:probe'),
  continueBootstrapLocal: () => ipcRenderer.invoke('minerva:bootstrap:continue-local'),
  recycleBackend: profile => ipcRenderer.invoke('minerva:backend:recycle', profile),
  resetBootstrap: () => ipcRenderer.invoke('minerva:bootstrap:reset'),
  repairBootstrap: () => ipcRenderer.invoke('minerva:bootstrap:repair'),
  cancelBootstrap: () => ipcRenderer.invoke('minerva:bootstrap:cancel'),
  onBootstrapEvent: callback => {
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('minerva:bootstrap:event', listener)

    return () => ipcRenderer.removeListener('minerva:bootstrap:event', listener)
  },
  getVersion: () => ipcRenderer.invoke('minerva:version'),
  relaunchApp: () => ipcRenderer.invoke('minerva:app:relaunch'),
  getMachineProfile: () => ipcRenderer.invoke('minerva:machine:profile'),
  getRemoteDisplayReason: () => ipcRenderer.invoke('minerva:get-remote-display-reason'),
  uninstall: {
    summary: () => ipcRenderer.invoke('minerva:uninstall:summary'),
    run: mode => ipcRenderer.invoke('minerva:uninstall:run', { mode })
  },
  updates: {
    check: opts => ipcRenderer.invoke('minerva:updates:check', opts),
    apply: opts => ipcRenderer.invoke('minerva:updates:apply', opts),
    getBranch: () => ipcRenderer.invoke('minerva:updates:branch:get'),
    setBranch: name => ipcRenderer.invoke('minerva:updates:branch:set', name),
    onProgress: callback => {
      const listener = (_event, payload) => callback(payload)
      ipcRenderer.on('minerva:updates:progress', listener)

      return () => ipcRenderer.removeListener('minerva:updates:progress', listener)
    },
    takePendingRun: () => ipcRenderer.invoke('minerva:updates:metric:take'),
    ackPendingRun: sent => ipcRenderer.invoke('minerva:updates:metric:ack', sent),
    onPendingRun: callback => {
      const listener = () => callback()
      ipcRenderer.on('minerva:updates:metric:pending', listener)

      return () => ipcRenderer.removeListener('minerva:updates:metric:pending', listener)
    }
  },
  desktopMetrics: {
    setEnabled: (on, profile) => ipcRenderer.invoke('minerva:desktop-metrics:set-enabled', on, profile),
    takeRendererCrashes: () => ipcRenderer.invoke('minerva:desktop-metrics:crash:take'),
    ackRendererCrashes: sent => ipcRenderer.invoke('minerva:desktop-metrics:crash:ack', sent)
  },
  themes: {
    fetchMarketplace: id => ipcRenderer.invoke('minerva:vscode-theme:fetch', id),
    searchMarketplace: query => ipcRenderer.invoke('minerva:vscode-theme:search', query)
  },
  // Find-in-page (Ctrl/Cmd+F): delegates to Electron's
  // webContents.findInPage on the IPC sender's window so a Cmd+F pressed
  // in a secondary session window searches THAT window, not the primary.
  // `onFoundInPage` returns the unsubscribe fn; the renderer wires it via
  // `initFindInPageListener` in store/find-in-page.ts and tears it down
  // when the FindBar unmounts.
  findInPage: (query, options) => ipcRenderer.invoke('minerva:find-in-page', query, options),
  stopFindInPage: () => ipcRenderer.invoke('minerva:stop-find-in-page'),
  onFoundInPage: callback => {
    const listener = (_event, result) => callback(result)
    ipcRenderer.on('minerva:found-in-page', listener)

    return () => ipcRenderer.removeListener('minerva:found-in-page', listener)
  },
  // Main-process `before-input-event` forwards Ctrl/Cmd+F here so renderer
  // can open the FindBar even when the GTK compositor has already grabbed
  // the chord at the windowing layer (#81727).
  onOpenFindBarRequested: callback => {
    const listener = () => callback()
    ipcRenderer.on('minerva:open-find-bar', listener)

    return () => ipcRenderer.removeListener('minerva:open-find-bar', listener)
  }
})
