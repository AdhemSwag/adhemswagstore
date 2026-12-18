# Cloudflare Workers backup

Clean source exports of the four Worker scripts currently listed in the AdhemSwag Cloudflare account, captured on 2026-12-18. These are recovery/review snapshots only; they are not wired into deployment and do not change production.

Worker settings, bindings metadata, and secret values are intentionally excluded. Never commit credentials or tokens. Recreate bindings and schedules from the Cloudflare dashboard/API configuration when restoring.

## Worker notes

- `adhemswag-live-status-cache/worker.js`: live-status response cache.
- `adhemswag-twitch-chat/worker.js`: deployed dashboard-created Hello World template only; it is not the IRC ingestion worker.
- `adhemswag-twitch-eventsub-relay/worker.js`: EventSub Durable Object relay.
- `adhemswag-twitch-irc/worker.js`: Twitch IRC Durable Object bridge.

The exports contain source only. Verify current bindings, Durable Object migrations, cron triggers, and secrets before any restoration.
