-- Yoca — v31 check (READ ONLY: one SELECT, writes nothing)
-- Before v31: the first three lines say "açık"; after: every line "ok".
select 'ziyaretçi formu anon INSERT politikası' as kontrol,
       case when exists (select 1 from pg_policies where schemaname = 'public'
                          and tablename in ('contact_submissions', 'checkup_submissions')
                          and cmd = 'INSERT' and 'anon' = any(roles)) then 'açık' else 'ok' end as sonuc
union all
select 'açık depo listeleme politikası',
       case when exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects'
                          and policyname in ('public read insights media', 'public read team photos')) then 'açık' else 'ok' end
union all
select 'açık depolarda MIME/boyut sınırı',
       case when exists (select 1 from storage.buckets where id in ('insights', 'team-photos') and allowed_mime_types is null) then 'açık' else 'ok' end
union all
select 'anon TRUNCATE yetkisi olan tablo sayısı',
       count(*)::text from information_schema.role_table_grants
 where table_schema = 'public' and grantee in ('anon', 'authenticated') and privilege_type = 'TRUNCATE';
