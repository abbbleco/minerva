-- 051: Durable webhook relay queue for tenants without a public callback URL.
--
-- Cloud containers receive events over HTTP because the portal can reach them. A local
-- install behind NAT cannot, so the portal verifies Meta's signature and parks the event
-- here; the install polls, dispatches, and acks. The table is the source of truth — the
-- poll is only a doorbell, so a restart or crash mid-reply cannot lose a customer message.
--
-- ``attempts`` bounds redelivery: a row that keeps failing is dead-lettered (delivered_at
-- set) rather than looping forever. The container also dedupes on wamid, so at-least-once
-- delivery is safe.
--
-- Safe to re-run.

BEGIN;

CREATE TABLE IF NOT EXISTS whatsapp_events (
  id               bigserial PRIMARY KEY,
  agency_id        uuid NOT NULL REFERENCES agencies(id) ON DELETE CASCADE,
  phone_number_id  text NOT NULL DEFAULT '',
  entry_id         text NOT NULL DEFAULT '',
  payload          jsonb NOT NULL,
  attempts         integer NOT NULL DEFAULT 0,
  created_at       timestamptz NOT NULL DEFAULT now(),
  delivered_at     timestamptz
);

-- The poller's only query: oldest undelivered rows for one agency.
CREATE INDEX IF NOT EXISTS whatsapp_events_pending_idx
  ON whatsapp_events (agency_id, id)
  WHERE delivered_at IS NULL;

CREATE INDEX IF NOT EXISTS whatsapp_events_created_idx
  ON whatsapp_events (created_at);

-- Service-role only: rows carry customer message bodies and are read exclusively by the
-- relay route after instance-token auth. No member policy, same posture as agency_agents.
ALTER TABLE whatsapp_events ENABLE ROW LEVEL SECURITY;

COMMIT;
