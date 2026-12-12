-- ═══════════════════════════════════════════════════════════════
-- Yoca — v32: published insights no longer expose internal review columns
--
-- `language_reviewed_by` holds the e-mail of the admin who checked a
-- translation and `source_hash` is an internal fingerprint. The anon SELECT
-- policy on public.insights (published rows) returned every column, so a
-- visitor with the public anon key could read reviewer e-mails via PostgREST.
--
-- A column-level REVOKE has no effect while a table-level SELECT grant exists,
-- so the anon role's table-level SELECT is replaced by SELECT on an explicit
-- column list (every column except the two above). The RLS policy (PUBLISHED
-- and publish_at <= now()) is unchanged. `authenticated` (editors, admins)
-- and `service_role` keep the full table grant.
--
-- App requirement: the public reader must not use `select=*` for the anon
-- role (lib/insights.ts selects explicit columns since the same release).
-- Run AFTER that build is live. A column added to public.insights later must
-- be granted to anon here as well if the public site needs it:
--   grant select (new_column) on public.insights to anon;
--
-- Idempotent; safe to re-run. No data change. Rollback: rollback-v32-insights-columns.sql.
-- ═══════════════════════════════════════════════════════════════
begin;

revoke select on public.insights from anon;
grant select (
  id, group_id, locale, slug, title, excerpt, body_md, cover_url, cover_alt, cover_caption,
  category_key, tags, author_name, author_role, status, publish_at, featured,
  related_service, related_product, related_insight_id, cta_type, seo_title, meta_description,
  canonical_override, og_title, og_description, og_image, noindex, sources, faq, reading_minutes,
  created_at, updated_at, source_insight_id, language_reviewed, language_reviewed_at
) on public.insights to anon;

-- Self-check: anon has no SELECT on the two internal columns, but still on the public ones.
do $$
begin
  if exists (select 1 from information_schema.role_table_grants
              where table_schema = 'public' and table_name = 'insights' and grantee = 'anon' and privilege_type = 'SELECT') then
    raise exception 'v32 kontrolü: anon tablo düzeyinde SELECT yetkisini hâlâ taşıyor.';
  end if;
  if exists (select 1 from information_schema.column_privileges
              where table_schema = 'public' and table_name = 'insights' and grantee = 'anon'
                and privilege_type = 'SELECT' and column_name in ('language_reviewed_by', 'source_hash')) then
    raise exception 'v32 kontrolü: anon iç sütunları okuyabiliyor.';
  end if;
  if not exists (select 1 from information_schema.column_privileges
                  where table_schema = 'public' and table_name = 'insights' and grantee = 'anon'
                    and privilege_type = 'SELECT' and column_name = 'body_md') then
    raise exception 'v32 kontrolü: anon yayın sütunlarını okuyamıyor.';
  end if;
end;
$$;

commit;
