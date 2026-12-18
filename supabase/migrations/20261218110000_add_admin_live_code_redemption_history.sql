-- Allow authenticated admins to inspect Live Code redemptions on demand.
-- No new tables, triggers, scheduled jobs, or viewer-facing access are added.
grant select on public.live_code_redemptions to authenticated;

create policy live_code_redemptions_admin_read
on public.live_code_redemptions
for select
to authenticated
using (
  exists (
    select 1
    from public.admin_users a
    where a.user_id = (select auth.uid())
  )
);
