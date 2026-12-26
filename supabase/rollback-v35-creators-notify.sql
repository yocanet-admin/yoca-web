-- Rollback of v35: the per-channel result goes, the summary (notify_status) stays as it is.
drop function if exists public.creators_notify_claim(uuid, text, text);
drop function if exists public.creators_notify_done(uuid, text, text);
alter table public.creators_requests drop column if exists notify_channels;
