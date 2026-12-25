-- ═══════════════════════════════════════════════════════════════
-- Yoca — upgrade v34: Yoca Creators as an influencer and PR agency
--
-- 1. creators_requests.services accepts the new codes. Every code of v33 stays
--    valid, so old rows are untouched:
--      brand    influencer, pr, launch, ambassador, ugc, digitalpr, unsure
--      creator  influencer (campaigns), pr, event, ambassador, ugc; may be empty
-- 2. creators_visible_films() also lists the photographs of the media document,
--    so the rule of v33 holds for them too: a real photograph without an
--    approved permission is not published, and one whose permission is
--    withdrawn leaves the site at once.
-- Requires v33. Idempotent; changes no existing row. Run it BEFORE the code.
-- Undo: rollback-v34-creators-agency.sql.
-- ═══════════════════════════════════════════════════════════════
begin;

do $$
begin
  if to_regclass('public.creators_requests') is null then raise exception 'v34 durduruldu: creators_requests yok (v33 gerekli).'; end if;
end;
$$;

do $$
declare c text;
begin
  for c in select conname from pg_constraint where conrelid = 'public.creators_requests'::regclass and contype = 'c' and pg_get_constraintdef(oid) like '%services%' loop
    execute format('alter table public.creators_requests drop constraint %I', c);
  end loop;
end;
$$;
alter table public.creators_requests add constraint creators_requests_services check (
  (kind = 'brand' and cardinality(services) between 1 and 6 and services <@ array['influencer', 'pr', 'launch', 'ambassador', 'ugc', 'digitalpr', 'unsure'])
  or (kind = 'creator' and cardinality(services) between 0 and 5 and services <@ array['influencer', 'pr', 'event', 'ambassador', 'ugc']));

-- Visible films and photographs of a document.
create or replace function public.creators_visible_films(p_doc jsonb) returns table (film_id text, kind text, label text)
language sql immutable set search_path = public as $$
  select f ->> 'id', coalesce(f ->> 'kind', 'real'), coalesce(f -> 'name' ->> 'tr', f ->> 'id')
    from (
      select value as f from jsonb_each(case when jsonb_typeof(p_doc -> 'films') = 'object' then p_doc -> 'films' else '{}'::jsonb end)
      union all
      select value from jsonb_array_elements(case when jsonb_typeof(p_doc -> 'examples') = 'array' then p_doc -> 'examples' else '[]'::jsonb end)
    ) films
   where jsonb_typeof(f) = 'object' and coalesce((f ->> 'visible')::boolean, false)
  union all
  select p.value ->> 'id', coalesce(p.value ->> 'kind', 'real'), 'Fotoğraf: ' || p.key
    from jsonb_each(case when jsonb_typeof(p_doc -> 'photos') = 'object' then p_doc -> 'photos' else '{}'::jsonb end) p
   where jsonb_typeof(p.value) = 'object';
$$;
revoke all on function public.creators_visible_films(jsonb) from public, anon, authenticated;

commit;
