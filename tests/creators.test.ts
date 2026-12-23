import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createTurns } from '../components/creators/turns';
import { BUILT_IN_ARTICLES, listed } from '../lib/creators/academy';
import { CREATORS_COPY } from '../lib/creators/copy';
import { closedFor, LIVE_PROJECT, mayNotify, TEST_PROJECT } from '../lib/creators/environment';
import { sniff } from '../lib/creators/files';
import { BUDGETS, CATEGORIES, fingerprint, missing, PLATFORMS, readSubmission, SERVICES, USAGE } from '../lib/creators/request';
import { BUILT_IN, linesToText, problems, publicSite, readDoc, replaceVideo, sameMoment, setSlot, showsFile, textToLines } from '../lib/creators/site';
import { canOpen, creatorsHome } from '../lib/admin/roles';

const id = '11111111-2222-3333-4444-555555555555';
const clip = { id: 'film-new', src: `/media/creators/${id}.mp4`, width: 1080, height: 1920 };

test('the built-in document survives reading and can be published', () => {
  assert.deepEqual(readDoc(JSON.parse(JSON.stringify(BUILT_IN))), BUILT_IN);
  assert.deepEqual(problems(BUILT_IN).filter((p) => p.stop), []);
});

test('unknown fields and foreign addresses do not get through; an unmarked film counts as real', () => {
  const raw = JSON.parse(JSON.stringify(BUILT_IN));
  raw.secret = 'x'; raw.films.opening.phone = '+90'; delete raw.films.opening.kind; raw.films.phone.src = 'https://example.com/a.mp4'; raw.product = 'javascript:alert(1)';
  const doc = readDoc(raw)!;
  assert.equal(JSON.stringify(doc).includes('+90') || 'secret' in doc, false);
  assert.equal(doc.films.opening?.kind, 'real');
  assert.equal(doc.films.phone, null);
  assert.equal(doc.product, '');
});

test('a new video is real, hidden and unpaired, so the old room is never shown with it', () => {
  const doc = setSlot(BUILT_IN, 'phone', { ...replaceVideo(BUILT_IN.films.phone, clip), poster: '/creators/film/phone.webp', visible: true, kind: 'concept' });
  assert.deepEqual(doc.pair, { offset: 0, marks: [], place: null });
  assert.equal(publicSite(doc).pair, null);
  const room = { ...doc.films.room!, shoot: 'a' };
  assert.ok(publicSite({ ...doc, films: { ...doc.films, room, phone: { ...doc.films.phone!, shoot: 'a' } } }).pair);
  assert.equal(replaceVideo(BUILT_IN.films.opening, clip).kind, 'real');
  assert.equal(replaceVideo(BUILT_IN.films.opening, clip).visible, false);
});

test('blocked and hidden films are left out; the opening falls back to the concept film', () => {
  const doc = setSlot(BUILT_IN, 'opening', { ...replaceVideo(BUILT_IN.films.opening, clip), visible: true });
  assert.equal(showsFile(publicSite(doc), `${id}.mp4`), true);
  const site = publicSite(doc, ['film-new', 'concept-bag']);
  assert.equal(site.opening.id, 'concept-opening');
  assert.equal(showsFile(site, `${id}.mp4`), false);
  assert.deepEqual(site.examples.map((f) => f.id), ['concept-coffee']);
});

test('the same moment in both angles, with marks and with a plain offset', () => {
  const { pair } = BUILT_IN;
  assert.equal(sameMoment(0.5, 'phone', pair), 1.5);
  assert.equal(sameMoment(4.25, 'room', pair), 3.25);
  assert.equal(sameMoment(3, 'phone', { offset: 2, marks: [] }), 5);
  assert.equal(sameMoment(5, 'room', { offset: 2, marks: [] }), 3);
  assert.equal(sameMoment(1, 'room', { offset: 2, marks: [] }), 0);
});

test('captions: own format, pasted srt, clear errors', () => {
  const lines = [{ from: 0, to: 2.5, text: 'Bir' }, { from: 62.7, to: 64, text: 'İki' }];
  assert.deepEqual(textToLines(linesToText(lines)), { lines, error: null });
  assert.deepEqual(textToLines('1\n00:00:01,000 --> 00:00:02,500\nMerhaba\nbütün satır\n\n2\n00:00:03,000 --> 00:00:04,000\nSon').lines, [{ from: 1, to: 2.5, text: 'Merhaba bütün satır' }, { from: 3, to: 4, text: 'Son' }]);
  assert.match(textToLines('00:03 > 00:01 a').error!, /1\. satır/);
  assert.match(textToLines('bozuk').error!, /anlaşılamadı/);
});

test('turns: one film at a time, a press goes first, an ended film lets the next one in', () => {
  const t = createTurns(); const on: Record<string, boolean> = {};
  const [a, b] = [Symbol('a'), Symbol('b')];
  const tell = (n: string) => (mine: boolean) => { on[n] = mine; };
  t.join(a, tell('a')); t.join(b, tell('b'));
  assert.deepEqual(on, { a: true });
  t.take(b, tell('b')); assert.deepEqual(on, { a: false, b: true });
  assert.equal(t.pass(b), true); assert.deepEqual(on, { a: true, b: false });
  t.leave(a); assert.deepEqual(on, { a: false, b: true });
  assert.equal(t.pass(b), false);
});

test('forms: what is required, codes only, UGC without any follower count', () => {
  const creator = { kind: 'creator', key: id, name: 'A', email: 'a@b.co', services: ['ugc', 'x'], portfolio: 'https://a.b', categories: ['food'], languages: ['tr'], bio: 'Kısa tarif videoları çekiyorum.', adult: true, locale: 'az', source: 'evil', followers: 5 };
  const read = readSubmission(creator);
  assert.ok(read.ok);
  assert.deepEqual([read.value.services, read.value.source, read.value.locale, 'followers' in read.value.data], [['ugc'], 'direct', 'az', false]);
  assert.deepEqual(missing('brand', { email: 'x' }), ['company', 'name', 'email', 'services', 'summary']);
  assert.equal(readSubmission({ ...creator, key: '1' }).ok, false);
  assert.equal(fingerprint(read.value), fingerprint({ ...read.value, name: 'a', data: Object.fromEntries(Object.entries(read.value.data).reverse()) }));
});

test('every language has the same lists as the codes, and three complete guides', () => {
  for (const [locale, { form, services }] of Object.entries(CREATORS_COPY)) {
    assert.deepEqual([form.kinds.length, form.needs.length, form.categories.length, form.platformNames.length, form.usages.length, form.budgets.length], [SERVICES.length, SERVICES.length, CATEGORIES.length, PLATFORMS.length, USAGE.length, BUDGETS.length], locale);
    assert.deepEqual(services.main.map((s) => s.key), [...SERVICES]);
    const guides = listed(BUILT_IN_ARTICLES, locale as 'tr');
    assert.equal(guides.length, 3);
    for (const g of guides) assert.ok((g.text[locale as 'tr'].body.match(/^- /gm) ?? []).length >= 7 && /^## /m.test(g.text[locale as 'tr'].body));
  }
});

test('files are recognised by their first bytes; iPhone MOV is not an MP4', () => {
  const b = (s: string) => Uint8Array.from(s, (c) => c.charCodeAt(0));
  assert.deepEqual([b('\0\0\0 ftypisom'), b('\0\0\0 ftypqt  '), b('RIFFxxxxWEBP'), b('\xff\xd8\xff\xe0'), b('hello world!')].map(sniff), ['mp4', 'mov', 'webp', 'jpg', null]);
});

test('Creators Admin: admin everything, editor media and Academy, finance nothing', () => {
  assert.deepEqual(['/admin/creators', '/admin/creators/brands', '/admin/creators/media', '/admin/creators/academy'].map((p) => canOpen('editor', p)), [false, false, true, true]);
  assert.equal(canOpen('finance', '/admin/creators/media'), false);
  assert.deepEqual([creatorsHome('admin'), creatorsHome('editor'), creatorsHome('finance')], ['/admin/creators', '/admin/creators/media', null]);
});

test('a preview may use only the confirmed test project; live, unknown or missing close Creators', () => {
  const at = (ref: string) => `https://${ref}.supabase.co`;
  assert.equal(closedFor('preview', at(TEST_PROJECT)), null);
  assert.equal(closedFor('preview', at(LIVE_PROJECT)), 'live');
  assert.equal(closedFor('preview', at('abcdefghijklmnopqrst')), 'unknown');
  assert.equal(closedFor('preview', undefined), 'missing');
  assert.equal(closedFor('preview', ''), 'missing');
  assert.equal(closedFor('preview', `https://${TEST_PROJECT}.supabase.co.evil.example`), 'unknown');
  assert.equal(closedFor('preview', `http://${TEST_PROJECT}.supabase.co`), 'unknown');
  assert.equal(closedFor('preview', `https://proxy.example/${LIVE_PROJECT}`), 'live');
  assert.equal(closedFor('local', at(LIVE_PROJECT)), 'live');
  assert.equal(closedFor('development', 'http://127.0.0.1:54331'), null);
  assert.equal(closedFor('production', at(LIVE_PROJECT)), null);
});

test('outside production a message goes to a capture address or nowhere', () => {
  assert.equal(mayNotify({ VERCEL_ENV: 'preview', RESEND_API_KEY: 'k' }), false);
  assert.equal(mayNotify({ VERCEL_ENV: 'preview', NOTIFY_RESEND_ENDPOINT: 'http://x', TELEGRAM_BOT_TOKEN: 't' }), false);
  assert.equal(mayNotify({ VERCEL_ENV: 'preview', NOTIFY_RESEND_ENDPOINT: 'http://x', NOTIFY_TELEGRAM_API: 'http://x', RESEND_API_KEY: 'k', TELEGRAM_BOT_TOKEN: 't' }), true);
  assert.equal(mayNotify({ VERCEL_ENV: 'preview' }), true);
  assert.equal(mayNotify({ VERCEL_ENV: 'production', RESEND_API_KEY: 'k' }), true);
});
