import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

// The plugin SDK exposes gateway JSON-RPC only, not REST; `minerva-leads` imports
// `@/api/leads` the same way. Move this to the SDK when it grows an HTTP helper.
// eslint-disable-next-line no-restricted-imports
import {
  addWhatsAppKnowledgeText,
  addWhatsAppKnowledgeUrl,
  createWhatsAppBot,
  dashboardOrigin,
  deleteWhatsAppKnowledgeDocument,
  getWhatsAppBotsConfig,
  listWhatsAppBots,
  listWhatsAppKnowledge,
  previewWhatsAppReply,
  type WhatsAppBot
} from '@/api/whatsapp-bots'

/**
 * WhatsApp Bots pane — the agency's customer-support bots on the official Meta
 * Cloud API. Compact management surface: pick a bot, grow its knowledge base,
 * preview an answer. The rich surface (conversation log, settings, Embedded
 * Signup) lives in the dashboard tab, because Meta's JS SDK needs a real
 * browser tab; "Connect with Meta" hands off there.
 */

function errorMessage(error: unknown): string {
  if (error instanceof Error) {return error.message}

  return String(error)
}

export function WhatsAppBotsPane() {
  const queryClient = useQueryClient()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState<string | null>(null)

  const [kbUrl, setKbUrl] = useState('')
  const [kbTitle, setKbTitle] = useState('')
  const [kbText, setKbText] = useState('')
  const [previewText, setPreviewText] = useState('')
  const [previewReply, setPreviewReply] = useState<{ reply: string; handoff: boolean } | null>(null)

  const [draft, setDraft] = useState({
    name: '',
    business_name: '',
    phone_number_id: '',
    waba_id: '',
    access_token: '',
    app_secret: ''
  })

  const configQuery = useQuery({
    queryKey: ['whatsapp-bots', 'config'],
    queryFn: () => getWhatsAppBotsConfig()
  })

  const botsQuery = useQuery({
    queryKey: ['whatsapp-bots', 'list'],
    queryFn: () => listWhatsAppBots()
  })

  const bots = botsQuery.data?.bots ?? []
  const selected: WhatsAppBot | null = bots.find(bot => bot.id === selectedId) ?? bots[0] ?? null

  const kbQuery = useQuery({
    queryKey: ['whatsapp-bots', 'kb', selected?.id ?? ''],
    queryFn: () => listWhatsAppKnowledge(selected?.id ?? ''),
    enabled: Boolean(selected?.id)
  })

  function refresh() {
    void queryClient.invalidateQueries({ queryKey: ['whatsapp-bots'] })
  }

  async function run(key: string, task: () => Promise<void>) {
    setBusy(key)
    setError(null)

    try {
      await task()
    } catch (caught) {
      setError(errorMessage(caught))
    } finally {
      setBusy(null)
    }
  }

  function addUrl() {
    if (!selected || !kbUrl.trim()) {return}
    void run('url', async () => {
      await addWhatsAppKnowledgeUrl(selected.id, kbUrl.trim())
      setKbUrl('')
      refresh()
    })
  }

  function addText() {
    if (!selected || !kbText.trim()) {return}
    void run('text', async () => {
      await addWhatsAppKnowledgeText(selected.id, {
        title: kbTitle.trim() || 'Untitled document',
        content: kbText
      })
      setKbTitle('')
      setKbText('')
      refresh()
    })
  }

  function removeDocument(docId: string) {
    if (!selected) {return}
    void run(`doc:${docId}`, async () => {
      await deleteWhatsAppKnowledgeDocument(selected.id, docId)
      refresh()
    })
  }

  function preview() {
    if (!selected || !previewText.trim()) {return}
    void run('preview', async () => {
      const result = await previewWhatsAppReply(selected.id, previewText.trim())
      setPreviewReply({ reply: result.reply, handoff: result.handoff })
    })
  }

  function createBot() {
    if (!draft.name.trim()) {return}
    void run('create', async () => {
      const bot = await createWhatsAppBot({
        name: draft.name.trim(),
        business_name: draft.business_name.trim(),
        phone_number_id: draft.phone_number_id.trim(),
        waba_id: draft.waba_id.trim(),
        access_token: draft.access_token.trim(),
        app_secret: draft.app_secret.trim()
      })

      setSelectedId(bot.id)
      setDraft({
        name: '',
        business_name: '',
        phone_number_id: '',
        waba_id: '',
        access_token: '',
        app_secret: ''
      })
      refresh()
    })
  }

  function openDashboard() {
    const origin = dashboardOrigin(configQuery.data)

    if (!origin) {
      setError('Dashboard origin unknown. Open the dashboard manually to run Meta signup.')

      return
    }

    const url = `${origin}/whatsapp-bots`

    if (window.hermesDesktop?.openExternal) {
      void window.hermesDesktop.openExternal(url)
    } else {
      window.open(url, '_blank', 'noreferrer')
    }
  }

  const config = configQuery.data
  const documents = kbQuery.data?.documents ?? []
  const stats = kbQuery.data?.stats ?? { documents: 0, chunks: 0 }

  return (
    <div className="flex h-full flex-col gap-2 overflow-hidden p-3 text-sm">
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <div className="text-xs font-medium">WhatsApp Bots</div>
          <div className="text-[11px] opacity-60">Cloud API · customer support</div>
        </div>
        <button
          className="rounded border border-white/15 px-2 py-1 text-xs"
          onClick={refresh}
          type="button"
        >
          Refresh
        </button>
      </div>

      {error ? <div className="text-[11px] text-rose-300">{error}</div> : null}

      {bots.length ? (
        <select
          className="w-full rounded border border-white/10 bg-white/5 px-2 py-1.5 text-sm"
          onChange={event => setSelectedId(event.target.value)}
          value={selected?.id ?? ''}
        >
          {bots.map(bot => (
            <option key={bot.id} value={bot.id}>
              {bot.name} · {bot.display_phone || bot.phone_number_id || 'no number'}
            </option>
          ))}
        </select>
      ) : (
        <div className="rounded border border-white/10 bg-white/5 px-2 py-2 text-[11px] opacity-70">
          {botsQuery.isLoading ? 'Loading bots…' : 'No bots yet. Create one below.'}
        </div>
      )}

      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">
        {selected ? (
          <>
            <div className="rounded border border-white/10 bg-white/5 px-2 py-1.5 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate">{selected.display_phone || selected.phone_number_id}</span>
                <span className="opacity-60">
                  {selected.status}
                  {selected.onboarding_status !== 'active' ? ` · ${selected.onboarding_status}` : ''}
                </span>
              </div>
              <div className="opacity-60">
                {stats.documents} docs · {stats.chunks} chunks
                {selected.app_secret_set ? '' : ' · webhook UNSIGNED'}
              </div>
            </div>

            <details className="rounded border border-white/10 bg-white/5 px-2 py-1.5">
              <summary className="cursor-pointer text-xs font-medium">Knowledge base</summary>
              <div className="mt-2 flex flex-col gap-2">
                <div className="flex gap-1">
                  <input
                    className="min-w-0 flex-1 rounded border border-white/10 bg-transparent px-2 py-1 text-xs"
                    onChange={event => setKbUrl(event.target.value)}
                    placeholder="https://client.example.com/help"
                    value={kbUrl}
                  />
                  <button
                    className="rounded border border-white/15 px-2 py-1 text-xs"
                    disabled={busy === 'url' || !kbUrl.trim()}
                    onClick={addUrl}
                    type="button"
                  >
                    {busy === 'url' ? '…' : 'Fetch'}
                  </button>
                </div>
                <input
                  className="w-full rounded border border-white/10 bg-transparent px-2 py-1 text-xs"
                  onChange={event => setKbTitle(event.target.value)}
                  placeholder="Document title"
                  value={kbTitle}
                />
                <textarea
                  className="min-h-[70px] w-full rounded border border-white/10 bg-transparent px-2 py-1 text-xs"
                  onChange={event => setKbText(event.target.value)}
                  placeholder="Paste FAQ, policies, pricing…"
                  value={kbText}
                />
                <button
                  className="self-start rounded border border-white/15 px-2 py-1 text-xs"
                  disabled={busy === 'text' || !kbText.trim()}
                  onClick={addText}
                  type="button"
                >
                  {busy === 'text' ? 'Indexing…' : 'Add document'}
                </button>
                {documents.map(document => (
                  <div className="flex items-center gap-2 text-[11px]" key={document.id}>
                    <span className="min-w-0 flex-1 truncate">{document.title}</span>
                    <span className="opacity-50">{document.char_count}</span>
                    <button
                      className="rounded border border-white/15 px-1.5 py-0.5"
                      disabled={busy === `doc:${document.id}`}
                      onClick={() => removeDocument(document.id)}
                      type="button"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </details>

            <details className="rounded border border-white/10 bg-white/5 px-2 py-1.5">
              <summary className="cursor-pointer text-xs font-medium">Try it</summary>
              <div className="mt-2 flex flex-col gap-2">
                <textarea
                  className="min-h-[54px] w-full rounded border border-white/10 bg-transparent px-2 py-1 text-xs"
                  onChange={event => setPreviewText(event.target.value)}
                  placeholder="What is your return window?"
                  value={previewText}
                />
                <button
                  className="self-start rounded border border-white/15 px-2 py-1 text-xs"
                  disabled={busy === 'preview' || !previewText.trim()}
                  onClick={preview}
                  type="button"
                >
                  {busy === 'preview' ? 'Thinking…' : 'Preview reply'}
                </button>
                {previewReply ? (
                  <div className="rounded border-l-2 border-emerald-400/60 bg-white/5 px-2 py-1.5 text-[11px] whitespace-pre-wrap">
                    {previewReply.reply}
                    {previewReply.handoff ? (
                      <div className="mt-1 opacity-60">Would hand off to a human.</div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </details>
          </>
        ) : null}

        <details className="rounded border border-white/10 bg-white/5 px-2 py-1.5">
          <summary className="cursor-pointer text-xs font-medium">Add a bot</summary>
          <div className="mt-2 flex flex-col gap-2">
            <button
              className="self-start rounded border border-white/15 px-2 py-1 text-xs"
              onClick={openDashboard}
              type="button"
            >
              Connect with Meta (opens dashboard)
            </button>
            <div className="text-[11px] opacity-60">
              Embedded Signup needs a real browser tab. Or paste existing credentials:
            </div>
            <input
              className="w-full rounded border border-white/10 bg-transparent px-2 py-1 text-xs"
              onChange={event => setDraft({ ...draft, name: event.target.value })}
              placeholder="Bot name"
              value={draft.name}
            />
            <input
              className="w-full rounded border border-white/10 bg-transparent px-2 py-1 text-xs"
              onChange={event => setDraft({ ...draft, business_name: event.target.value })}
              placeholder="Business name"
              value={draft.business_name}
            />
            <input
              className="w-full rounded border border-white/10 bg-transparent px-2 py-1 text-xs"
              onChange={event => setDraft({ ...draft, phone_number_id: event.target.value })}
              placeholder="Phone number ID"
              value={draft.phone_number_id}
            />
            <input
              className="w-full rounded border border-white/10 bg-transparent px-2 py-1 text-xs"
              onChange={event => setDraft({ ...draft, waba_id: event.target.value })}
              placeholder="WABA ID"
              value={draft.waba_id}
            />
            <input
              className="w-full rounded border border-white/10 bg-transparent px-2 py-1 text-xs"
              onChange={event => setDraft({ ...draft, access_token: event.target.value })}
              placeholder="Permanent access token"
              type="password"
              value={draft.access_token}
            />
            <input
              className="w-full rounded border border-white/10 bg-transparent px-2 py-1 text-xs"
              onChange={event => setDraft({ ...draft, app_secret: event.target.value })}
              placeholder="App secret (webhook signatures)"
              type="password"
              value={draft.app_secret}
            />
            <button
              className="self-start rounded border border-white/15 px-2 py-1 text-xs"
              disabled={busy === 'create' || !draft.name.trim()}
              onClick={createBot}
              type="button"
            >
              {busy === 'create' ? 'Creating…' : 'Create bot'}
            </button>
            {config && !config.signup_ready ? (
              <div className="text-[11px] opacity-60">
                Embedded Signup is not configured on this instance (META_APP_ID / META_CONFIG_ID).
              </div>
            ) : null}
          </div>
        </details>
      </div>
    </div>
  )
}
