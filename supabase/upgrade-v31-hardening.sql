-- ═══════════════════════════════════════════════════════════════
-- Yoca — v31: hardening (additive, no data change, no schema change)
--
-- Run in the Supabase SQL editor AFTER the app build that contains
-- "forms write with the service role only" is live (the contact / check-up
-- API routes no longer rely on the anon INSERT policies removed here).
-- Order: deploy app → run this file. Rollback: rollback-v31-hardening.sql.
--
-- What changes (and why)
--  1. Visitor forms: the anon/authenticated INSERT policies on
--     contact_submissions and checkup_submissions are dropped. They were
--     written when the tables had four columns; today a visitor holding the
--     public anon key could POST straight to PostgREST, bypassing the server's
--     rate limit, honeypot, length caps and duplicate check, and set
--     admin-only pipeline fields (status, note, follow_up_on, ai_summary…).
--     The server writes these rows with the service role (lib/supabase
--     getSupabaseServiceRole), so visitors need no table privilege at all.
--  2. Public storage buckets: the SELECT policies on storage.objects for the
--     public buckets "insights" and "team-photos" had no role restriction, so
--     anyone with the anon key could LIST the buckets (public buckets serve
--     objects by URL without any policy). They are replaced by SELECT policies
--     for content roles only (editors/admins still see and overwrite their
--     uploads). The buckets get a MIME allow-list and a size limit so an
--     editor cannot upload HTML/SVG or very large files to a public URL.
--  3. Defence in depth: TRUNCATE is revoked from anon/authenticated on every
--     public table (the project rule since v21, applied to the tables that
--     were created before it), and anon loses its table privileges on the
--     admin/CRM/audit tables it has no policy for anyway.
--  Not in this file: hiding insights.language_reviewed_by / source_hash from
--     anon. A column-level REVOKE has no effect while the table-level SELECT
--     grant exists, so that needs a view or a column move (follow-up).
--
-- Idempotent; safe to re-run. Nothing here deletes rows.
-- ═══════════════════════════════════════════════════════════════
begin;

-- 1. Visitor forms: server-only writes ─────────────────────────────
drop policy if exists "anon insert contact" on public.contact_submissions;
drop policy if exists "anon insert checkup" on public.checkup_submissions;
revoke insert on public.contact_submissions, public.checkup_submissions from anon, authenticated;

-- 2. Public buckets: no listing, images only, bounded size ────────
drop policy if exists "public read insights media" on storage.objects;
drop policy if exists "public read team photos" on storage.objects;
drop policy if exists "content read insights media" on storage.objects;
create policy "content read insights media" on storage.objects for select to authenticated
  using (bucket_id = 'insights' and public.can_content());
drop policy if exists "content read team photos" on storage.objects;
create policy "content read team photos" on storage.objects for select to authenticated
  using (bucket_id = 'team-photos' and public.can_content());
update storage.buckets
   set allowed_mime_types = array['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif'],
       file_size_limit = 10485760 -- 10 MB
 where id in ('insights', 'team-photos');

-- 3. Table privileges ─────────────────────────────────────────────
revoke truncate on all tables in schema public from anon, authenticated;
alter default privileges for role postgres in schema public revoke truncate on tables from anon, authenticated;
do $$
declare t text;
begin
  foreach t in array array[
    'admin_users', 'audit_log', 'spam_log', 'cockpit_settings', 'monitored_sites',
    'clients', 'client_contacts', 'deals', 'activities', 'ai_runs',
    'insight_revisions', 'insight_images', 'case_study_results', 'policy_backup_v12'
  ] loop
    if to_regclass('public.' || t) is not null then
      execute format('revoke all on public.%I from anon', t);
    end if;
  end loop;
end;
$$;

-- Self-check ──────────────────────────────────────────────────────
do $$
begin
  if exists (select 1 from pg_policies where schemaname = 'public'
              and tablename in ('contact_submissions', 'checkup_submissions')
              and cmd = 'INSERT' and 'anon' = any(roles)) then
    raise exception 'v31 kontrolü: anon INSERT politikası hâlâ var.';
  end if;
  if exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects'
              and policyname in ('public read insights media', 'public read team photos')) then
    raise exception 'v31 kontrolü: açık depo listeleme politikası hâlâ var.';
  end if;
  if exists (select 1 from storage.buckets where id in ('insights', 'team-photos') and allowed_mime_types is null) then
    raise exception 'v31 kontrolü: açık depolarda MIME sınırı yok.';
  end if;
end;
$$;

commit;
