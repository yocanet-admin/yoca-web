-- Yoca — v32 check (READ ONLY)
-- Before v32: "tablo SELECT" = açık, "iç sütunlar" = açık. After: all "ok".
select 'anon tablo düzeyinde SELECT (insights)' as kontrol,
       case when exists (select 1 from information_schema.role_table_grants
                          where table_schema = 'public' and table_name = 'insights' and grantee = 'anon' and privilege_type = 'SELECT')
            then 'açık' else 'ok' end as sonuc
union all
select 'anon iç sütunlar (language_reviewed_by, source_hash)',
       case when exists (select 1 from information_schema.column_privileges
                          where table_schema = 'public' and table_name = 'insights' and grantee = 'anon'
                            and privilege_type = 'SELECT' and column_name in ('language_reviewed_by', 'source_hash'))
            then 'açık' else 'ok' end
union all
select 'anon yayın sütunu sayısı',
       count(*)::text from information_schema.column_privileges
 where table_schema = 'public' and table_name = 'insights' and grantee = 'anon' and privilege_type = 'SELECT';
