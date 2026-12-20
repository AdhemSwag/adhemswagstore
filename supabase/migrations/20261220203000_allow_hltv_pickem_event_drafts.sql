-- Allow manually curated HLTV events in the existing private Pick'em draft queue.
-- Namespaced external IDs avoid collisions with PandaScore numeric tournament IDs.
alter table public.pickem_event_drafts
  drop constraint if exists pickem_event_drafts_external_provider_check,
  drop constraint if exists pickem_event_drafts_external_event_id_check;

alter table public.pickem_event_drafts
  add constraint pickem_event_drafts_external_provider_check
    check (external_provider in ('PandaScore', 'HLTV')),
  add constraint pickem_event_drafts_external_event_id_check
    check (
      (external_provider = 'PandaScore' and external_event_id ~ '^[0-9]{1,20}$')
      or
      (external_provider = 'HLTV' and external_event_id ~ '^HLTV:[0-9]{1,20}$')
    );

-- Seed two private planning drafts only. No fixtures, public events, predictions or rewards.
insert into public.pickem_event_drafts (
  external_provider, external_event_id, name, slug, organizer,
  starts_at, ends_at, provider_tier, region, prizepool,
  event_tier, draft_status, payload, matches_payload, rewards_payload
)
values
(
  'HLTV', 'HLTV:8295', 'BLAST Bounty 2027 Season 1',
  'blast-bounty-2027-season-1', 'BLAST',
  '2027-01-14T00:00:00Z'::timestamptz, '2027-01-24T23:59:59Z'::timestamptz,
  null, 'Malta', '$1,250,000',
  'premier', 'draft',
  jsonb_build_object(
    'id', '8295', 'name', 'BLAST Bounty 2027 Season 1',
    'league', 'BLAST', 'serie', 'Bounty 2027 Season 1',
    'begin_at', '2027-01-14T00:00:00Z', 'end_at', '2027-01-24T23:59:59Z',
    'region', 'Malta', 'prizepool', '$1,250,000', 'team_count', 16,
    'videogame', 'Counter-Strike 2', 'source', 'HLTV',
    'source_url', 'https://www.hltv.org/events/8295/blast-bounty-2027-season-1',
    'date_precision', 'day', 'preparation_only', true
  ),
  '[]'::jsonb, '[]'::jsonb
),
(
  'HLTV', 'HLTV:8293', 'PGL Bucharest 2027',
  'pgl-bucharest-2027', 'PGL',
  '2027-01-17T00:00:00Z'::timestamptz, '2027-01-24T23:59:59Z'::timestamptz,
  null, 'Bucharest, Romania', '$1,000,000',
  'premier', 'draft',
  jsonb_build_object(
    'id', '8293', 'name', 'PGL Bucharest 2027',
    'league', 'PGL', 'serie', 'Bucharest 2027',
    'begin_at', '2027-01-17T00:00:00Z', 'end_at', '2027-01-24T23:59:59Z',
    'region', 'Bucharest, Romania', 'prizepool', '$1,000,000', 'team_count', 16,
    'videogame', 'Counter-Strike 2', 'source', 'HLTV',
    'source_url', 'https://www.hltv.org/events/8293/pgl-bucharest-2027',
    'date_precision', 'day', 'preparation_only', true
  ),
  '[]'::jsonb, '[]'::jsonb
)
on conflict (external_event_id) do nothing;
