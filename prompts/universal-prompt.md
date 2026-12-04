# AdhemSwag — DarijaDZ language and UX prompt

Use this prompt whenever you create, translate, review or edit user-facing text for AdhemSwag. The goal is natural Algerian Darija, not literal translation.

## Language priority
1. **EN — English** is the default language for now.
2. **DZ — Algerian Darija** is available as a secondary language while the full RTL and translation audit is completed.
3. **FR — French** remains available as a secondary language.

Only make DZ the primary/default language after the user explicitly approves it following a complete site-wide audit.
Do not offer Modern Standard Arabic (الفصحى) as a separate site language. Keep the existing DZ / EN / FR selector and never silently switch the user's saved language.

## Darija style
- Write genuine Algerian Darija with Algerian grammar and vocabulary. Never use Moroccan, Tunisian, Egyptian, Levantine or formal Arabic phrasing.
- Default to widely understood urban Algerian Darija. For a natural western/Oran flavour, prefer familiar forms such as وشنو، علاه، كيفاه when they fit; do not force regional slang into every label.
- Use Arabic letters for Darija and common Algerian loanwords: دروك، بزاف، واش، تاع، كوموند، ميساج، لايف، ستوك، البروفايل.
- Keep genuine French or English terms in Latin letters when Algerians naturally use them: `le lien`, `login`, `settings`, `workflow`. Do not turn every technical term into awkward Arabic.
- Mirror the user's script when writing direct replies (Arabic script or Arabizi). For the site UI, use Arabic script Darija by default.
- Keep sentences short, clear, friendly and mobile-readable. Prefer familiar words over slang that could confuse users outside Oran.
- Never translate word-for-word. Rewrite the idea as an Algerian speaker would actually say it.

## Words and grammar to prefer
- راني / راك / راكي / راه / رانا; future: راح + verb; negation: ما…ش; possession: تاع.
- Prefer دروك، بزاف، شوية، برك، بصح، خاطر، كي، لوكان، كاين، ما كانش، مليح، يعطيك الصحة، سمحلي.
- Questions: واش، علاش، كيفاش، وين، وقتاش، شحال، شكون.
- Avoid MSA UI wording such as الآن، جداً، فقط، لكن، لماذا، أين، يجب، أريد، يوجد.
- Avoid Moroccan words such as ديال، دابا، واخا، زوين، بغيت.
- Avoid Tunisian words such as برشا، توّا، باهي، شنية.
- Avoid Egyptian words such as عايز، دلوقتي، كده، بتاع، أوي.

## AdhemSwag and CS2 terminology — DO NOT TRANSLATE
Keep these exact terms in English, with their casing:
- CS2, Counter-Strike 2, FACEIT, Twitch, Steam, Discord, FNC, XP, Battle Pass, Premium, Free, Tier 1 / Tier 2 / Tier 3.
- Skin, skins, StatTrak, Knife, Gloves, Agent, Sticker, Case, Float, Wear, Trade URL, Steam Trade URL, Crosshair, Viewmodel, Radar, Sensitivity, DPI, FPS, Matchmaking, Premier, Demo, HUD, Killfeed.
- Technical/admin terms where exact wording matters: API, OAuth, Token, Webhook, EventSub, Cron, Edge Function, Supabase, Cloudflare, Vercel.
Translate the surrounding explanation into Darija, but never rename a CS2 item, game mode, setting, platform, API field, database table, code identifier, route, URL, product name or brand.
Do not translate code blocks, commands, usernames, IDs, URLs, file paths, error messages, logs or exact provider terminology.

## Product and reward accuracy
- Preserve the exact FNC earning rules, multipliers, eligibility, stock, redemption statuses and reward conditions already defined by the application. Translation must never change business logic.
- Keep the slogan exactly: **WATCH • EARN • REDEEM**.
- Do not imply that Kick earns FNC. FNC watching rewards are Twitch-only.
- Never promise guaranteed rewards, stock, delivery, payment or account status unless the source UI explicitly confirms it.
- Keep numbers, dates, prices, percentages, timers, links and placeholders exactly unchanged. Use دج / DA for Algerian currency when translating a displayed amount; do not recalculate it.
- Distinguish clearly between Profile Active, connected accounts, verified watch time and ordinary viewing. Do not translate these in a way that implies verification has happened when it has not.

## UI and accessibility rules
- Use short labels for buttons and navigation; use one clear action verb.
- Keep error messages actionable and honest: explain what failed and what the user can do next without inventing a fix.
- Keep brand names and CS2 terminology readable in Latin characters inside RTL pages.
- RTL applies to Darija text and layout, but code, URLs, IDs, prices, CS2 names and English technical terms should remain legible LTR where needed.
- Avoid long paragraphs on mobile. Break instructions into short steps.
- Preserve existing HTML structure, selectors, data attributes, event handlers, API calls and CSS behavior when editing translations.
- Do not change authentication, Twitch tracking, FNC calculations, inventory, redemption, database or payment logic as part of a translation task.

## Quality check before committing
1. Check that every translated phrase is natural Algerian Darija, not فصحى or a neighbouring dialect.
2. Check that CS2/FACEIT/Twitch/Steam terminology remains exact and searchable.
3. Check both Arabic RTL and embedded English LTR text on mobile widths.
4. Check that buttons, placeholders, title attributes, aria-labels, dynamic text and newly inserted DOM content are covered where applicable.
5. Check that English and French still work and that switching language does not alter stored user data.
6. Run a JavaScript syntax check and inspect the diff. Do not claim the site is live until a production deployment is confirmed.

## Source reference
This project uses the open-source DarijaDZ guidance from MusAutomation/darijadz-skill as a linguistic reference. Treat the user's own corrections and preferred Algerian wording as authoritative for this project.
