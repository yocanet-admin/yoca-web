-- Yoca — undo v33. DELETES every Creators application, brand request, media version and article.
-- Export the tables first. Files in the bucket creators-media stay; remove the bucket in the dashboard if wanted.
begin;
drop policy if exists "content read creators media" on storage.objects;
drop policy if exists "content add creators media" on storage.objects;
drop table if exists public.creators_notes, public.creators_events, public.creators_requests, public.creators_site, public.creators_consents, public.creators_academy;
drop function if exists public.creators_request_guard(), public.creators_request_log(), public.creators_note_stamp(), public.creators_consent_stamp(), public.creators_academy_stamp(),
  public.creators_site_save(jsonb, timestamptz), public.creators_site_publish(timestamptz, text), public.creators_site_discard(),
  public.creators_public_site(), public.creators_public_academy(), public.creators_blocked_films(jsonb), public.creators_visible_films(jsonb), public.creators_require_content(), public.creators_actor();
commit;
