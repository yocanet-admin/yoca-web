-- ═══════════════════════════════════════════════════════════════
-- Yoca — v31 rollback: restores the pre-v31 grants and policies.
-- Only needed if the app is rolled back to a build whose contact / check-up
-- routes still insert with the anon key. Nothing here touches rows.
-- ═══════════════════════════════════════════════════════════════
begin;

grant insert on public.contact_submissions, public.checkup_submissions to anon, authenticated;
drop policy if exists "anon insert contact" on public.contact_submissions;
create policy "anon insert contact" on public.contact_submissions for insert to anon, authenticated with check (true);
drop policy if exists "anon insert checkup" on public.checkup_submissions;
create policy "anon insert checkup" on public.checkup_submissions for insert to anon, authenticated with check (true);

drop policy if exists "content read insights media" on storage.objects;
drop policy if exists "content read team photos" on storage.objects;
drop policy if exists "public read insights media" on storage.objects;
create policy "public read insights media" on storage.objects for select using (bucket_id = 'insights');
drop policy if exists "public read team photos" on storage.objects;
create policy "public read team photos" on storage.objects for select using (bucket_id = 'team-photos');
update storage.buckets set allowed_mime_types = null, file_size_limit = null where id in ('insights', 'team-photos');

-- TRUNCATE and the anon grants on admin/CRM/audit tables are intentionally NOT restored.

commit;
