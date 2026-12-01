/**
 * Minerva WhatsApp Bots — the agency's customer-support bots on the official
 * Meta WhatsApp Business Platform (Cloud API).
 *
 * Docked beside Bots/Goals/Leads. Pick a bot, grow its knowledge base, preview
 * an answer. Embedded Signup itself runs in the dashboard tab because Meta's JS
 * SDK needs a real browser tab; the pane hands off there in one click.
 *
 * Deliberately NOT the WhatsApp bridge: that adapter connects the operator's own
 * Minerva to WhatsApp and is untouched by this plugin.
 */

import type { PluginContext } from '@hermes/plugin-sdk'

import { WhatsAppBotsPane } from './whatsapp-bots-pane'

const ID = 'minerva-whatsapp'

export default {
  id: ID,
  name: 'WhatsApp Bots',
  description:
    'Customer-support bots on the official Meta Cloud API — per-bot knowledge bases and reply previews. Ships with the app; disable here if unwanted.',
  register(ctx: PluginContext) {
    ctx.register({
      id: 'pane',
      area: 'panes',
      title: 'WhatsApp Bots',
      data: {
        placement: 'left',
        width: '340px',
        collapsible: true,
        hideOnly: true,
        tabTitleText: () => 'WhatsApp Bots',
        dock: {
          pane: 'sessions',
          pos: 'center',
          enforce: true
        }
      },
      render: () => <WhatsAppBotsPane />
    })
  }
}
