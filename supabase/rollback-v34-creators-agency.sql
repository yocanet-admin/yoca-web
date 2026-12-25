-- Yoca — undo of v34. Refuses while there are rows that only v34 allows: export and settle them first.
begin;
do $$
begin
  if exists (select 1 from public.creators_requests where not (cardinality(services) between 1 and 2 and services <@ array['ugc', 'influencer'])) then
    raise exception 'v34 geri alınmadı: yeni hizmet kodlarıyla kayıt var.';
  end if;
end;
$$;
alter table public.creators_requests drop constraint if exists creators_requests_services;
alter table public.creators_requests add constraint creators_requests_services_check check (cardinality(services) between 1 and 2 and services <@ array['ugc', 'influencer']);
create or replace function public.creators_visible_films(p_doc jsonb) returns table (film_id text, kind text, label text)
language sql immutable set search_path = public as $$
  select f ->> 'id', coalesce(f ->> 'kind', 'real'), coalesce(f -> 'name' ->> 'tr', f ->> 'id')
    from (
      select value as f from jsonb_each(case when jsonb_typeof(p_doc -> 'films') = 'object' then p_doc -> 'films' else '{}'::jsonb end)
      union all
      select value from jsonb_array_elements(case when jsonb_typeof(p_doc -> 'examples') = 'array' then p_doc -> 'examples' else '[]'::jsonb end)
    ) films
   where jsonb_typeof(f) = 'object' and coalesce((f ->> 'visible')::boolean, false);
$$;
commit;
