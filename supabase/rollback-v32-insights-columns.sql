-- Yoca — v32 rollback: anon gets the table-level SELECT on public.insights back
-- (RLS still limits it to published rows). Needed only if the app is rolled
-- back to a build whose public reader uses `select=*`.
begin;
revoke select on public.insights from anon;
grant select on public.insights to anon;
commit;
