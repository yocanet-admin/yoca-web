-- Yoca Creators v35 — the team notification, channel by channel.
--
-- notify_channels keeps the result of e-mail and Telegram separately:
--   { "email": "sent" | "failed" | "unknown" | "skipped" | "sending", "telegram": … }
-- failed   the service refused: nothing was delivered, it may be tried again
-- unknown  no clear answer (time-out, 5xx): it may have been delivered, nothing retries it by itself
-- sending  an administrator's "send again" holds this channel right now
-- notify_status stays as the summary the lists read (v33). Rows from before this file keep {}.
--
-- The two functions are for the server only (service role). A claim is one atomic step, so two
-- presses of "send again" can never send the same channel twice.
-- Idempotent. Rollback: rollback-v35-creators-notify.sql.

alter table public.creators_requests add column if not exists notify_channels jsonb not null default '{}'::jsonb;

create or replace function public.creators_notify_claim(p_id uuid, p_channel text, p_from text)
returns boolean language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if p_channel not in ('email', 'telegram') or p_from not in ('failed', 'unknown') then return false; end if;
  update public.creators_requests set notify_channels = jsonb_set(notify_channels, array[p_channel], '"sending"'::jsonb)
   where id = p_id and notify_channels ->> p_channel = p_from;
  get diagnostics n = row_count;
  return n = 1;
end;
$$;

create or replace function public.creators_notify_done(p_id uuid, p_channel text, p_result text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare c jsonb;
begin
  if p_channel not in ('email', 'telegram') or p_result not in ('sent', 'failed', 'unknown', 'skipped') then raise exception 'creators_notify_done: bad argument' using errcode = '22023'; end if;
  update public.creators_requests set notify_channels = jsonb_set(notify_channels, array[p_channel], to_jsonb(p_result))
   where id = p_id returning notify_channels into c;
  if c is null then return null; end if;
  update public.creators_requests set notify_status = case
      when c ->> 'email' in ('failed', 'unknown') or c ->> 'telegram' in ('failed', 'unknown') then 'error'
      when c ->> 'email' = 'sent' or c ->> 'telegram' = 'sent' then 'sent'
      else 'skipped' end
   where id = p_id;
  return c;
end;
$$;

revoke all on function public.creators_notify_claim(uuid, text, text) from public, anon, authenticated;
revoke all on function public.creators_notify_done(uuid, text, text) from public, anon, authenticated;
grant execute on function public.creators_notify_claim(uuid, text, text) to service_role;
grant execute on function public.creators_notify_done(uuid, text, text) to service_role;
