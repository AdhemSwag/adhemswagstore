# AdhemSwag FNC Rewards — Codex Project Handoff

Repository: AdhemSwag/adhemswagstore
Branch: main
Website: https://adhemswag.com
Owner/brand: AdhemSwag
Theme accent: #11D9F7
Main phrase: WATCH • EARN • REDEEM

## 1. IMPORTANT WORKING RULES
- Continue from the existing repository state. Do NOT restart the project.
- Preserve the existing visual identity, sidebar, header, footer, partner images, and unrelated files unless explicitly requested.
- Always use the existing AdhemSwag theme: dark esports UI, cyan #11D9F7, existing borders/cards/buttons/icons.
- Do not introduce random colors or a different icon style.
- Do not modify partner images unless explicitly requested.
- Security first: NEVER put Twitch client secrets, Supabase service_role keys, webhook secrets, or other secrets in public GitHub.
- FNC/XP rewards are currently STOPPED. Do not activate real earning/redeeming until the backend is complete, tested, and explicitly approved.
- Twitch is currently the primary platform. Kick is optional for now. Future Kick-primary architecture was discussed but is NOT to be implemented yet.
- Use GitHub main branch unless the user explicitly requests another branch.
- Before changing an existing file, inspect its current content and preserve unrelated work.

## 2. CURRENT SITE NAVIGATION
Final intended meanings:
- MY PROFILE -> /profile/ : viewer profile, progression, FNC, XP, Level, redeem code, history
- SETTINGS -> /settings/ : viewer account settings / connected accounts / preferences
- CONFIG -> /config/ : user's own CS2 settings/configuration
- STORE -> /store/ : FNC rewards store
- LEADERBOARD -> /leaderboard/
- BONUS -> /bonuses/
- DONATE -> /donate/
- FACEIT external link

Left sidebar:
- Dashboard
- Leaderboard
- STORE
- Bonus
- MY PROFILE
- CONFIG
- Donate
Do NOT put PROFILE and SETTINGS as separate sidebar items.

## 3. TOP-RIGHT ACCOUNT UI
Current intended design:
- Before connection: CONNECT TWITCH in the top-right corner of the header.
- It MUST stay in the same top-right header position.
- Do not move it to the center, sidebar, or another area.
- After Twitch connection: avatar + Twitch username + compact account menu.
- Current menu:
  - PROFILE
  - SETTINGS
  - DISCONNECT
- HISTORY and REDEEM CODE should be integrated into PROFILE, not separate top-right menu items.
- Future visual idea approved: after connection, compact header may show avatar + username + small FNC icon/value + small XP bar + level, while full details remain in PROFILE. This is a future enhancement, not necessarily implemented yet.

## 4. PROFILE PAGE
URL: /profile/
Profile should contain:
- Twitch avatar
- Twitch username
- FNC Points
- XP
- Level
- XP progress bar to next level
- REDEEM CODE section
- HISTORY section

Profile must NOT display XP Rank or FNC Rank.
Leaderboard is a separate page.

REDEEM CODE:
- Viewer enters a promotional/event code.
- Valid code can grant configured FNC/XP/reward.
- Invalid, expired, disabled, or already-used code must be rejected.
- Admin should eventually be able to create/manage codes.
- Keep this feature inside PROFILE.

HISTORY:
- FNC earned (watch, sub, bits, donation, raid)
- FNC spent (store redemption)
- XP earned
- Reward redemptions and statuses
- Refunds/rejections with date and reason
- This should be part of PROFILE, not a separate page.

## 5. FNC RULES (CURRENT LOCKED VERSION)
When rewards are eventually activated:
- Normal viewer: 1 FNC per active minute
- Subscriber: ×2 for now (20 FNC per 10 minutes at the current 10 FNC / 10 minute base)
- Future subscriber tiers: Tier 1 ×2 / Tier 2 ×3 / Tier 3 ×4
- Subscriber instant bonus: not part of the current locked FNC rules
- Bits: 1 FNC per Bit
- Donation: 100 FNC per $1
- Raid: +100 FNC to each participating eligible viewer
- Raider/streamer does NOT receive the 100 FNC participant bonus.
- No FNC directly from XP/level at launch.
- No betting/gambling system.

Important anti-double-reward rule:
- One viewer profile = one FNC balance.
- If Twitch and Kick are both connected later, they remain linked to the same profile.
- Opening Twitch + Kick simultaneously must NOT award double watch points.
- Maximum watch reward remains 1 reward/minute for a normal viewer, or 3/minute for a subscriber, not one reward per platform.
- This dual-platform architecture is FUTURE work. Do not activate Kick rewards now.

## 6. XP / LEVEL
XP is separate from FNC.
Current approved level curve proposal:
- Level 1 = 0 XP
- Level 2 = 750
- Level 3 = 1,750
- Level 4 = 3,000
- Level 5 = 4,500
- Level 6 = 6,250
- Level 7 = 8,250
- Level 8 = 10,500
- Level 9 = 13,000
- Level 10 = 15,750
- Level 11 = 18,750
- Level 12 = 22,000
- Level 13 = 25,500
- Level 14 = 29,250
- Level 15 = 33,250
- Level 20 = 57,000
- Level 25 = 87,500
- Level 30 = 128,250
- Level 40 = 223,500
- Level 50 = 348,750

Only Level 1 -> Level 2 = 750 XP is explicitly locked; the rest is a current proposal and should be confirmed before treating every threshold as final.

Proposed XP sources (not fully locked):
- Chat with cooldown
- Active watch
- Subscription
- Bits
- Donation
- Raid participation
Do NOT assume these XP amounts are final without user confirmation.

## 7. STORE / REDEMPTION RULES
Viewer needs BOTH:
1. enough FNC
2. required Level

Example:
Sport Gloves | Red Racer
20,000 FNC
Level 15 required

On redemption:
1. Viewer must be connected.
2. Reward must be active.
3. Enough FNC.
4. Required Level/XP.
5. Deduct FNC exactly once server-side.
6. Record transaction.
7. Create pending redemption.
8. Notify admin.

If admin rejects:
- redemption status = rejected
- automatic FNC refund
- refund transaction recorded
- rejection reason stored
- viewer sees reward, refunded amount, date, and exact rejection reason
- must be idempotent to prevent double deduction/refund.

## 8. ADMIN PANEL
URL: /admin/
Current state: UI FOUNDATION ONLY. It is NOT a fully functional secure admin backend.

Sections already designed:
- Dashboard
- Rewards / Store
- Redemptions
- Viewers
- Transactions
- System

Reward management fields:
- Reward name
- FNC cost
- Level required
- Stock
- Description
- Reward image
- Active/inactive

Redemptions:
- Viewer
- Reward
- FNC
- Steam Trade Link
- Date
- Approve / Reject
- Rejection reason + refund

Viewers:
- Search
- Add/remove FNC
- Add XP
- Block

Transactions:
- Full audit history

System:
- Rewards enabled
- Points enabled
- XP enabled
These must remain OFF until explicitly activated.

Security banner in current admin UI says privileged auth/write actions are intentionally locked until secure admin identity is connected to Supabase.

## 8A. ACCESS CODE REWARDS
For digital/promo rewards such as ExitLag:
- Admin adds access codes one by one to a specific reward.
- Each code can be assigned only once.
- A successful Store purchase atomically claims one unused code.
- The purchase is delivered immediately with status "sent"; it does not wait for admin approval.
- The viewer's code appears directly in MY PROFILE and can be copied.
- No email is required.
- Access codes are stored in public.reward_access_codes.
- The redemption stores the assigned access_code_id.
- If a reward has access codes configured and none remain, redemption is rejected with access_code_unavailable.
- Access-code rewards use FNC as currency and Level as the only reward unlock requirement; XP is not a per-reward requirement.

## 9. SUPABASE
Project:
- Name: FNC POINTS
- Ref: lpmocfdfpebcaseffugg
- Region: eu-west-3
- PostgreSQL 17.6.1
- Status previously verified ACTIVE_HEALTHY

Existing public tables:
- users
- rewards
- redemptions
- transactions
- watch_sessions
- chat_activity
- raid_events
- raid_participants
- donations
- twitch_events
- system_config
- fnc_imports

RLS is enabled on all public tables.
Internal tables are protected by deny-all RLS policies for anon/authenticated:
- donations
- fnc_imports
- raid_events
- system_config
- twitch_events
Security advisor currently reports no findings.
Run Supabase security advisors after DDL/security changes.

Important Supabase security:
- Never expose service_role in frontend.
- Use publishable/anon key client-side.
- Admin authorization should use app_metadata, not user_metadata.
- Secure backend/server-side actions for privileged operations.

## 10. CURRENT DB SCHEMA IMPORTANT FIELDS
users:
- id uuid
- twitch_user_id unique
- twitch_username
- email
- email_verified
- steam_id
- steam_profile_url
- steam_trade_url
- profile_complete
- fnc_points
- xp
- level
- total_watch_minutes
- monthly_xp
- streak
- is_blocked
- total_fnc_earned
- kick_user_id optional
- kick_username optional
- kick_connected optional
- created_at
- updated_at

rewards:
- id
- name
- description
- fnc_cost
- level_required
- stock
- active
- image_url
- created_at
- updated_at

redemptions:
- id
- user_id
- reward_id
- fnc_spent
- status: pending/approved/sent/rejected/cancelled
- steam_trade_url_snapshot
- rejection_reason
- rejected_at
- refunded_at
- created_at
- updated_at

transactions:
- id
- user_id
- type: watch/chat/subscription/bits/donation/raid/redemption/admin_adjustment/import
- amount
- source
- external_event_id
- metadata jsonb
- created_at
- unique(type, external_event_id)

watch_sessions:
- id
- user_id
- stream_started_at
- joined_at
- last_seen_at
- active_minutes
- ended_at

chat_activity:
- id
- user_id
- twitch_message_id unique
- xp_awarded
- created_at

raid_events:
- id
- twitch_event_id unique
- source_broadcaster_id
- source_broadcaster_name
- viewer_count
- created_at

raid_participants:
- id
- raid_event_id
- user_id
- fnc_awarded
- unique(raid_event_id,user_id)

donations:
- id
- external_event_id unique
- user_id nullable
- amount_usd
- fnc_awarded
- anonymous
- created_at

twitch_events:
- id
- event_id unique
- event_type
- payload
- processed
- created_at
- processed_at

system_config:
- id boolean singleton
- rewards_enabled false
- points_enabled false
- xp_enabled false
- updated_at

fnc_imports:
- id
- twitch_user_id
- old_username
- legacy_username
- old_fnc
- imported_at
- source
- unique source + legacy_username index added

## 11. OLD STREAMELEMENTS FNC DATA — CRITICAL
Old StreamElements leaderboard data MUST NOT be deleted yet.

Current old leaderboard data is preserved in:
- leaderboard/data.json
- leaderboard/debug_snapshot.txt
- old leaderboard implementation/workflow/script

The latest StreamElements debug snapshot reports `_total: 1564` entries. `leaderboard/data.json` currently contains 1563 non-empty usernames because the raw snapshot includes one blank username.
The current Supabase staging table `public.fnc_imports` contains 1626 rows and 655,115 total old FNC: 1500 rows have canonical Twitch user IDs and 126 rows do not. All 1563 non-empty usernames from `leaderboard/data.json` are present in the staging table; the extra 63 staging rows are usernames not present in the current GitHub export.
No staged import has been claimed yet.
It does not safely provide canonical Twitch IDs/avatars in the static export.

Goal:
- Recover/import ALL old StreamElements FNC balances first.
- Preserve old username + points.
- When a viewer connects Twitch, securely match canonical Twitch ID.
- Prefer a verified StreamElements export/API with Twitch IDs if available.
- Do NOT blindly match usernames without a safe migration strategy.
- Do NOT claim the migration is complete. The old balances are now staged in Supabase, but canonical Twitch matching and final balance import are still pending.
- Do NOT delete leaderboard/data.json until migration is verified.

Existing old files:
- leaderboard/index.html
- leaderboard/data.json
- .github/workflows/update-leaderboard.yml
- scripts/update_leaderboard.py

## 12. LEADERBOARD FINAL DESIGN
Separate /leaderboard/ page.
Three tabs:
1. XP Leaderboard
2. FNC Points Leaderboard (current balance)
3. All-Time FNC Earned (total earned historically, even if spent)

Profile should not show ranks.

## 13. TWITCH EVENT ARCHITECTURE
Twitch is current primary platform.
Expected secure backend/event processing:
- Twitch OAuth for viewer connection
- Twitch EventSub for events
- channel.chat.message for chat activity
- subscriber events
- Bits events
- raid events
- broadcaster online/offline
- follower if needed
- backend tracks active watch sessions because Twitch does not provide a simple viewer watch-hours total.

Do not put Twitch client secret in GitHub.
Use secure backend/EventSub webhook.

## 14. STEAM / PROFILE FIELDS
Profile should eventually have:
- Twitch required
- Email required
- Steam connected
- Steam ID automatically recovered from Steam connection; do not ask viewer to manually type Steam ID
- Steam Trade Link required for skin rewards
- Discord optional
- Kick optional
- Physical delivery information only if physical rewards are added later

## 15. OBS / CHAT REDEMPTION ALERT
Only STORE redemption should trigger:
- OBS Browser Source visual alert
- sound effect
- Twitch chat message
- Kick chat message if viewer has Kick connected and Kick is enabled

No alerts for:
- follows
- subs
- donations
- bits
- raids
- XP/level

Example:
NEW REWARD REDEEMED
Viewer
Sport Gloves | Red Racer
20,000 FNC

Sound must play once per redemption even if OBS/browser refreshes.
No private info.

## 16. CURRENT GITHUB PAGES / FRONTEND STATE
Existing pages:
- index.html
- donate/index.html
- bonuses/index.html
- settings/index.html
- leaderboard/index.html
- faq/index.html
- store/index.html
- profile/index.html
- config/index.html
- admin/index.html

Recent completed frontend changes:
- Sidebar PROFILE + SETTINGS removed.
- Sidebar now has MY PROFILE.
- CONFIG remains for CS2 configuration.
- STORE renamed from SwagStore to STORE.
- Store links to Complete Your Profile.
- Settings is viewer account settings.
- Config owns CS2 configuration.
- Profile owns viewer progression.
- Profile now includes REDEEM CODE and HISTORY UI placeholders; redemption remains stopped until backend activation.
- Admin UI foundation created.
- Top-right account UI foundation created.
- CONNECT TWITCH remains top-right in header and must stay there.

## 17. TOP-RIGHT POSITION RULE
The CONNECT TWITCH/account control must remain at the top-right of the header.
Do not move it.
Current CSS was recently adjusted across:
- index.html
- store/index.html
- settings/index.html
- leaderboard/index.html
- faq/index.html
- donate/index.html
- bonuses/index.html
- config/index.html
- profile/index.html

Current intended account behavior:
- CONNECT TWITCH before login
- avatar + username after login
- dropdown PROFILE / SETTINGS / DISCONNECT

## 18. VISUAL BRAND RULE
Always use existing AdhemSwag visual language:
- #11D9F7 cyan accent
- dark background
- existing border color
- existing card/button treatment
- existing SVG/icon style
- same typography
- same spacing language
- no random new colors
- no random icon packs
- keep MY PROFILE and all navigation icons visually consistent.

## 19. FUTURE KICK ARCHITECTURE — DO NOT IMPLEMENT NOW
Future idea discussed:
- First connection can eventually choose Kick or Twitch.
- One profile can link both.
- Potential future Kick-primary mode.
- If both platforms are open, one shared reward stream prevents double FNC.
But user explicitly said to leave this for later. Do not change current authentication/reward behavior now.

## 20. VERCEL
Do NOT add Vercel just because GitHub is public.
Use GitHub + Supabase where sufficient.
Only add another backend host if an actual technical requirement appears and explain why first.
Supabase Edge Functions are available and may be used for secure webhooks/backend logic.

## 21. NEXT DEVELOPMENT PRIORITIES
Recommended order:
1. Finish secure viewer authentication / Twitch OAuth.
2. Connect viewer identity to Supabase users.
3. Finish profile/settings data flow.
4. Build secure admin authentication and authorization.
5. Finish old StreamElements FNC migration/import workflow and verify balances.
6. Build reward CRUD in admin.
7. Build redemption transaction/idempotency logic.
8. Build history queries/UI.
9. Build redeem-code system.
10. Build Twitch EventSub + watch tracking.
11. Build XP/chat tracking.
12. Build OBS redemption alert.
13. Build new leaderboard.
14. Thoroughly test.
15. Only then consider turning rewards_enabled / points_enabled / xp_enabled ON.

## 22. DO NOT CLAIM
- Do not claim Twitch OAuth is fully working unless tested end-to-end.
- Do not claim FNC/XP are active.
- Do not claim StreamElements old balances are imported; migration is NOT complete.
- Do not claim Admin Panel is fully functional; current UI is foundation only.
- Do not claim Kick rewards are active.
- Do not expose or invent secrets.

## 23. USER COMMUNICATION STYLE
User prefers practical, concise explanations.
User often writes French/DZ Arabic.
When changing the website, execute the change directly when possible rather than only giving instructions.


## 22. SHARED SIDEBAR CATEGORIES — GLOBAL RULE
- Shared renderer: `/assets/sidebar-categories.js`; shared styling: `/assets/mobile-sidebar.css`.
- Every new page that has the public left sidebar MUST include both assets and use the existing `.sidebar` + `.sidebar-link` markup. The script groups routes into GENERAL, CS2 GAMING, REWARDS, COMMUNITY, SOCIAL, and MORE.
- The admin page uses the same shared script with admin-specific groups: OVERVIEW, REWARDS, COMMUNITY, TOOLS, SYSTEM.
- Keep new navigation links as normal `.sidebar-link` anchors; known routes are categorized automatically. Unknown routes appear in MORE until assigned.
- Do not duplicate category markup or create a separate sidebar design on new pages. Preserve the logo, mobile drawer behavior, bottom navigation, and existing page functionality.


## 24. VERIFIED PROJECT STATE — 2026-12-11 (LATEST)
This section supersedes older status notes above where they conflict.

### Missions — combined Watch + Chat rollout
- Applied Supabase migration: `add_combined_watch_chat_missions_20261211`.
- Migration file: `supabase/migrations/20261211190000_add_combined_watch_chat_missions.sql`.
- `public.missions.category` now supports `watch`, `watch_chat`, `chat`, `community`, and `special`.
- `metric_type='watch_and_chat'` requires BOTH verified Twitch watch minutes from `fnc_reward_ticks` AND qualifying messages from `chat_activity`.
- Existing watch missions were preserved; active database configuration now contains 6 Watch, 10 Watch + Chat, and 6 Chat Challenge missions.
- Combined daily goals/rewards: 30m+5 messages (15 FNC/30 XP), 45m+10 (20/40), 60m+15 (25/50), 90m+20 (35/70), 120m+30 (50/100).
- Combined weekly goals/rewards: 120m+30 (40/80), 240m+60 (60/120), 360m+100 (80/160), 480m+150 (100/200), 600m+200 (150/300).
- Chat-only challenges: daily 10/20/35 qualifying messages; weekly 50/100/180 qualifying messages.
- Mission page groups Watch, Watch + Chat, and Chat Challenges, shows two progress bars for combined missions, and refreshes progress every 45 seconds while visible and signed in.
- Database RPC preview was verified and returned the new categories and mission goals. The mission page deployment for commit `ee1814081188d6b8b9e1c299d1f3d46ad333983c` reached Vercel READY. A subsequent small hidden-state CSS correction is committed as `9a75ffe1ef4138020a4b5efe8414bec080582896`; verify that commit's deployment before claiming the correction is live.
- Qualifying chat messages are inserted by `private.award_chat_xp` only when the viewer has an active Twitch session, recent heartbeat/activity, complete linked profile, is not blocked/admin, message ID is unique, and chat cooldown has elapsed. Current cooldown comes from `fnc_settings.chat_cooldown_seconds` (observed configured default 60 seconds). The chat EventSub subscription itself is currently blocked by the Twitch app-secret problem below, so do NOT claim Chat Missions are end-to-end operational until real `chat_activity` rows are observed.

### Twitch watch tracking — anti-AFK and token blocker
- The resumable AFK database function `public.record_watch_activity(uuid,boolean)` is APPLIED in Supabase. AFK pauses reward ticks but does not permanently close a viewer's Twitch session; a real interaction can resume it.
- Dashboard anti-AFK browser proof is deployed in Vercel production commit `478c62e7457cae84361a38f66397b0f3e47c1b08` (READY). It requires Twitch player PLAYING + visible + real human interaction within the previous 5 minutes. Chat is not required for silent viewers.
- `watch-heartbeat` v16, `twitch-live-status` v27, `twitch-chatters-sync` v60, and `twitch-chat-eventsub` v23 were active at last check.
- The `twitch-chatters-sync` cron is invoking the function every minute and HTTP requests are returning 200. That HTTP 200 does NOT prove the Twitch app credential is valid.
- Repeated function logs at 2026-12-11 17:17–17:30 UTC show Twitch app-token creation failing with HTTP 403 and message `invalid client secret`. This is still the primary blocker for automatic token rotation and EventSub subscription registration.
- Last recorded access-token expiry: `2026-12-11 20:38:15 UTC` (21:38 Algeria). Refresh is scheduled 10 minutes before expiry. Do not treat this expiry as current after the date passes.
- The user must save the correct Client Secret from the EXISTING Twitch Developer app `AdhemSwag Watch Tracking` in Admin → TWITCH AUTOMATIC WATCH TRACKING → Advanced Recovery → SAVE APP SECRET SECURELY, then run VERIFY SAVED TOKENS. Never ask the user to paste the secret into chat. Do not create or modify another Twitch Developer app.
- Last 24-hour database check at 2026-12-11 17:32 UTC showed 0 Twitch `chat_activity` rows and 0 stored `channel.chat.message` EventSub events; verify fresh chat events after the app secret is corrected.
- Do not claim automatic reconnect/refresh or Chat Missions are fully verified until a successful Twitch token refresh and real EventSub chat insertion are observed.


### Deployment limit note — 2026-12-11
- The latest GitHub main commit is `7d77d84a7550f3bc337979a6915ed53d49ed6109`.
- Vercel production deployment for the mission page core commit `ee1814081188d6b8b9e1c299d1f3d46ad333983c` is READY.
- A later small CSS correction (commit `9a75ffe1ef4138020a4b5efe8414bec080582896`) and the handoff note are in GitHub main, but the new production deployment attempt was rejected by Vercel with HTTP 402 `api-deployments-free-per-day` (over 100 deployments; retry after 24 hours). The Vercel CLI fallback is not installed in the working environment. Do not retry repeated deployments before the quota window resets or the user resolves the Vercel plan/resource limit.
