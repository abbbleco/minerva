import { connectionScoped, hermesApi, profileScoped } from './client'

/**
 * WhatsApp Bots API — the agency-facing Cloud API bots backed by the
 * `whatsapp_bots` dashboard plugin (`/api/plugins/whatsapp_bots/`).
 *
 * Separate from `@/api/messaging`'s WhatsApp bridge: that one is how the
 * operator talks to their own Minerva; these are customer-support bots with
 * their own numbers, knowledge bases and conversation logs.
 */

export interface WhatsAppBot {
  id: string
  name: string
  agency_id: string
  phone_number_id: string
  waba_id: string
  display_phone: string
  business_name: string
  business_id: string
  status: string
  onboarding_status: string
  partner_mode: string
  coexistence: boolean
  registered_at: number
  token_expires_at: number
  token_days_left: number
  data_localization_region: string
  last_account_event: string
  last_account_event_at: number
  kb_mode: string
  kb_url: string
  system_prompt: string
  greeting: string
  handoff_keywords: string
  token_set: boolean
  token_preview: string
  app_secret_set: boolean
  verify_token_set: boolean
  pin_set: boolean
  kb_documents: number
  kb_chunks: number
  created_at: number
  updated_at: number
}

export interface WhatsAppBilling {
  mode: string
  /** False on a self-hosted install with no portal binding. */
  managed?: boolean
  billing_ready?: boolean
  credit_line_configured: boolean
  currency: string
  service_rate_usd: number
  markup_percent: number
  free_tier_messages_per_number: number
}

export interface WhatsAppEntitlement {
  configured: boolean
  paid: boolean
  plan: string
  billing_state: string
  whatsapp_enabled: boolean
  credit_line_configured?: boolean
  upgrade_url?: string
  credits_balance_usd?: number | null
  reason?: string
}

export interface WhatsAppBotsConfig {
  app_id: string
  config_id: string
  graph_version: string
  signup_ready: boolean
  has_app_secret: boolean
  webhook_verified_by: string
  partner_mode: string
  billing: WhatsAppBilling
  billing_ready: boolean
  entitlement: WhatsAppEntitlement
  data_regions: string[]
  required_permissions: string[]
  recommended_webhook_fields: string[]
  whatsapp_manager_url: string
  allow_unsigned: boolean
  webhook_url: string
  webhook_path: string
  dashboard_url: string
  verify_token_env: boolean
}

export interface WhatsAppKbDocument {
  id: string
  bot_id: string
  kind: string
  title: string
  source_url: string
  char_count: number
  fetched_at: number
  created_at: number
}

export interface WhatsAppMessage {
  id: string
  bot_id: string
  wa_id: string
  direction: string
  body: string
  status: string
  created_at: number
}

export interface WhatsAppBotDraft {
  name: string
  business_name?: string
  phone_number_id?: string
  waba_id?: string
  display_phone?: string
  access_token?: string
  app_secret?: string
  verify_token?: string
  kb_mode?: string
  kb_url?: string
  system_prompt?: string
  greeting?: string
}

const BASE = '/api/plugins/whatsapp_bots'

function scope() {
  return { ...profileScoped(), ...connectionScoped() }
}

export function getWhatsAppBotsConfig(): Promise<WhatsAppBotsConfig> {
  return hermesApi<WhatsAppBotsConfig>({ ...scope(), path: `${BASE}/config` })
}

export function listWhatsAppBots(): Promise<{ bots: WhatsAppBot[] }> {
  return hermesApi<{ bots: WhatsAppBot[] }>({ ...scope(), path: `${BASE}/bots` })
}

export function createWhatsAppBot(draft: WhatsAppBotDraft): Promise<WhatsAppBot> {
  return hermesApi<WhatsAppBot>({ ...scope(), path: `${BASE}/bots`, method: 'POST', body: draft })
}

export function patchWhatsAppBot(
  botId: string,
  patch: Partial<WhatsAppBotDraft> & { status?: string }
): Promise<WhatsAppBot> {
  return hermesApi<WhatsAppBot>({
    ...scope(),
    path: `${BASE}/bots/${encodeURIComponent(botId)}`,
    method: 'PATCH',
    body: patch
  })
}

export function deleteWhatsAppBot(botId: string): Promise<{ deleted: boolean; id: string }> {
  return hermesApi<{ deleted: boolean; id: string }>({
    ...scope(),
    path: `${BASE}/bots/${encodeURIComponent(botId)}`,
    method: 'DELETE'
  })
}

export function listWhatsAppKnowledge(
  botId: string
): Promise<{ documents: WhatsAppKbDocument[]; stats: { documents: number; chunks: number } }> {
  return hermesApi({
    ...scope(),
    path: `${BASE}/bots/${encodeURIComponent(botId)}/kb`
  })
}

export function addWhatsAppKnowledgeText(
  botId: string,
  body: { title: string; content: string }
): Promise<{ document: WhatsAppKbDocument; stats: { documents: number; chunks: number } }> {
  return hermesApi({
    ...scope(),
    path: `${BASE}/bots/${encodeURIComponent(botId)}/kb/text`,
    method: 'POST',
    body
  })
}

export function addWhatsAppKnowledgeUrl(
  botId: string,
  url: string
): Promise<{ document: WhatsAppKbDocument; stats: { documents: number; chunks: number } }> {
  return hermesApi({
    ...scope(),
    path: `${BASE}/bots/${encodeURIComponent(botId)}/kb/url`,
    method: 'POST',
    body: { url }
  })
}

export function deleteWhatsAppKnowledgeDocument(
  botId: string,
  docId: string
): Promise<{ deleted: boolean; stats: { documents: number; chunks: number } }> {
  return hermesApi({
    ...scope(),
    path: `${BASE}/bots/${encodeURIComponent(botId)}/kb/${encodeURIComponent(docId)}`,
    method: 'DELETE'
  })
}

export function previewWhatsAppReply(
  botId: string,
  text: string
): Promise<{ reply: string; handoff: boolean; sources: string[] }> {
  return hermesApi({
    ...scope(),
    path: `${BASE}/bots/${encodeURIComponent(botId)}/preview`,
    method: 'POST',
    body: { text }
  })
}

export function listWhatsAppMessages(
  botId: string,
  limit = 25
): Promise<{ messages: WhatsAppMessage[] }> {
  return hermesApi({
    ...scope(),
    path: `${BASE}/bots/${encodeURIComponent(botId)}/messages?limit=${limit}`
  })
}

/** Dashboard origin for the Embedded Signup hand-off (Meta's JS SDK needs a real
 *  browser tab, which the desktop does not provide). Prefers the backend's explicit
 *  `dashboard_url` — `request.base_url` is loopback when the caller used IPC. */
export function dashboardOrigin(config: WhatsAppBotsConfig | undefined): string {
  const explicit = (config?.dashboard_url ?? '').trim().replace(/\/+$/, '')

  if (explicit) {
    return explicit
  }

  const url = config?.webhook_url ?? ''
  const marker = '/api/plugins/whatsapp_bots/'
  const index = url.indexOf(marker)

  return index > 0 ? url.slice(0, index) : ''
}
