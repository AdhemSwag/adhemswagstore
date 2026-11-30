# AdhemSwag Twitch Chat Worker

This directory is an isolated implementation workspace. It does not change the production website or the existing Supabase reward functions.

## Goal
Receive Twitch `channel.chat.message` notifications through EventSub WebSocket and forward them to a dedicated Supabase ingestion endpoint. The existing `twitch-chat-eventsub` endpoint is a webhook receiver and validates Twitch webhook HMAC headers; WebSocket notifications do not carry those webhook headers, so they must not be forwarded to it unchanged or by forging headers.

## Important constraints before deployment
- Twitch EventSub WebSocket subscriptions use a broadcaster User Access Token with `user:read:chat`; Webhook subscriptions use an App Access Token.
- Twitch User Access Tokens expire. A persistent worker must have a secure token refresh path; the currently stored Twitch app client secret was previously rejected by Twitch as `invalid client secret`. This must be resolved or another valid Twitch OAuth app credential pair must be configured before promising unattended 24/7 operation.
- A Durable Object can own the WebSocket lifecycle, but Cloudflare plan limits, connection lifetime, reconnect behavior, and billing must be verified on the actual account. Do not promise free unlimited 24/7 operation.
- Never place Twitch client secrets, Supabase service-role keys, OAuth tokens, or shared ingestion secrets in GitHub source.
- Do not change FNC, account XP, watch-session rules, mission definitions, or Battle Pass activation as part of this integration.

## Deployment plan
1. Configure this repository as the Worker source in Cloudflare using the dedicated branch `cloudflare-twitch-chat-worker`.
2. Add a Durable Object binding and SQLite migration in the Worker configuration.
3. Add runtime secrets through Cloudflare's encrypted secrets interface only.
4. Add a dedicated Supabase Edge Function for authenticated WebSocket event ingestion. Keep it separate from the existing signed Twitch webhook receiver.
5. Test with a non-rewarding diagnostic mode first: verify Twitch notification receipt, event ID deduplication, and Supabase storage.
6. Only after end-to-end verification, connect the ingestion to the existing chat XP/mission pipeline without changing its existing eligibility or cooldown rules.

## Current status
- Dedicated Git branch created.
- No Worker source deployed from this branch yet.
- No Cloudflare secrets or Supabase production reward logic changed.
