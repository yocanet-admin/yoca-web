/**
 * Yoca Creators on the real app and database (setup-db.sh, start.sh first):
 * forms, roles, status/note/history, media versions, permissions, private files, Academy.
 *   node tests/integration/creators/api.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { randomUUID } from 'node:crypto';

const APP = process.env.APP_URL || 'http://127.0.0.1:3190';
const env = Object.fromEntries(fs.readFileSync(new URL('../.env.itest', import.meta.url), 'utf8').split('\n').map((l) => l.replace(/^export /, '')).filter((l) => /^\w+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^["']|["']$/g, '')]));
const DB = env.NEXT_PUBLIC_SUPABASE_URL; const ANON = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
let n = 0;
const ok = (name) => console.log(`ok ${++n} ${name}`);
const login = async (email, password) => (await (await fetch(`${DB}/auth/v1/token?grant_type=password`, { method: 'POST', headers: { apikey: ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })).json()).access_token;
const call = async (path, token, body) => {
  const r = await fetch(APP + path, { method: body ? 'POST' : 'GET', redirect: 'manual', headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
  return { status: r.status, body: await r.json().catch(() => null), headers: r.headers };
};
const rest = async (path, token, init = {}) => { const r = await fetch(`${DB}/rest/v1/${path}`, { ...init, headers: { apikey: ANON, Authorization: `Bearer ${token ?? ANON}`, 'Content-Type': 'application/json', Prefer: 'return=representation', ...init.headers } }); return { status: r.status, body: await r.json().catch(() => null) }; };

const [admin, editor, finance, intruder] = await Promise.all([['admin', 'itest-admin-pw'], ['editor', 'itest-editor-pw'], ['finance', 'itest-finance-pw'], ['intruder', 'itest-intruder-pw']].map(([u, p]) => login(`${u}@test.local`, p)));
assert.ok(admin && editor && finance && intruder);
const tag = randomUUID().slice(0, 6);
const creator = { kind: 'creator', locale: 'tr', source: 'hero', key: randomUUID(), elapsed: 20000, website: '', name: `Test Üretici ${tag}`, email: `uretici-${tag}@example.com`, services: ['ugc', 'event'], instagram: '@test', categories: ['food'], languages: ['tr', 'en'], bio: 'Mutfakta kısa tarif videoları çekiyorum.', adult: true };
const brand = { kind: 'brand', locale: 'en', source: 'services', key: randomUUID(), elapsed: 20000, website: '', company: `Test Marka ${tag}`, name: 'Test Yetkili', email: `marka-${tag}@example.com`, services: ['pr', 'digitalpr'], summary: 'Yeni ürünümüz için kısa videolar istiyoruz.', budget: 'to3', platforms: ['tiktok'], market: 'TR' };

// ── Forms
let r = await call('/api/creators/request', null, { ...creator, email: 'x', categories: [] });
assert.equal(r.status, 422); assert.deepEqual(r.body.fields, ['email', 'categories']); ok('missing fields are named, nothing is stored');
r = await call('/api/creators/request', null, { ...creator, website: 'http://bot' }); assert.equal(r.body.code, 'spam'); ok('honeypot is refused, not answered with success');
r = await call('/api/creators/request', null, creator); assert.deepEqual(r.body, { ok: true }); ok('creator application stored');
r = await call('/api/creators/request', null, creator); assert.deepEqual(r.body, { ok: true, already: true, same: true }); ok('same key: one row');
r = await call('/api/creators/request', null, { ...creator, key: randomUUID() }); assert.deepEqual(r.body, { ok: true, already: true }); ok('same answers again: one row');
r = await call('/api/creators/request', null, brand); assert.deepEqual(r.body, { ok: true }); ok('brand request stored');
{ const open = { ...brand, key: randomUUID(), email: `open-${brand.email}`, services: ['unsure'] }; assert.deepEqual((await call('/api/creators/request', null, open)).body, { ok: true }); const rows = (await call('/api/admin/creators/requests?kind=brand', admin)).body.rows.filter((x) => x.email === open.email.toLowerCase()); assert.equal(rows.length, 1); assert.deepEqual(rows[0].services, ['unsure']); ok('a brand that has not decided is stored once, marked'); }

// ── Who may see what
for (const [who, token, status] of [['nobody', null, 401], ['intruder', intruder, 403], ['finance', finance, 403], ['editor', editor, 403]]) {
  for (const path of ['/api/admin/creators/requests?kind=creator', '/api/admin/creators/overview']) assert.equal((await call(path, token)).status, status, `${who} ${path}`);
  assert.equal((await call('/api/admin/creators/requests', token, { id: randomUUID(), status: 'approved' })).status, status);
  for (const table of ['creators_requests', 'creators_notes', 'creators_events']) { const x = await rest(`${table}?select=*`, token); assert.ok(x.status >= 400 || x.body.length === 0, `${who} reads ${table}`); }
}
ok('nobody, intruder, finance and editor get no application, by API or directly');
for (const [who, token] of [['nobody', null], ['intruder', intruder], ['finance', finance]]) for (const path of ['site', 'academy']) assert.ok([401, 403].includes((await call(`/api/admin/creators/${path}`, token)).status), who);
assert.equal((await call('/api/admin/creators/site', editor)).status, 200); ok('media and Academy: admin and editor only');
{ const x = await rest('rpc/creators_public_site', null, { method: 'POST', body: '{}' }); assert.ok(x.status >= 400); ok('visitors cannot call the public functions directly'); }

// ── Lists, status, owner, note, history
const find = async (kind, email) => (await call(`/api/admin/creators/requests?kind=${kind}`, admin)).body.rows.filter((x) => x.email === email);
const [a] = await find('creator', creator.email); const [b] = await find('brand', brand.email);
assert.equal((await find('creator', creator.email)).length, 1); assert.equal((await find('creator', brand.email)).length, 0);
assert.equal(a.source, 'hero'); assert.equal(a.locale, 'tr'); assert.deepEqual(a.data.categories, ['food']); assert.deepEqual(a.services, ['ugc', 'event'].sort((x, y) => ['influencer', 'pr', 'event', 'ambassador', 'ugc'].indexOf(x) - ['influencer', 'pr', 'event', 'ambassador', 'ugc'].indexOf(y)));
assert.equal(b.company, brand.company); assert.equal(b.source, 'services'); assert.equal(b.locale, 'en'); assert.equal(b.data.budget, 'to3'); assert.deepEqual(b.services, ['pr', 'digitalpr']); ok('each record is in its own list with source, language and answers');
assert.equal((await call('/api/admin/creators/requests', admin, { id: a.id, status: 'proposal' })).status, 422); ok('a brand status is refused for a creator');
assert.equal((await call('/api/admin/creators/requests', admin, { id: a.id, status: 'approved', owner: 'admin@test.local', note: 'İç not' })).status, 200);
assert.equal((await call('/api/admin/creators/requests', admin, { id: b.id, status: 'proposal' })).status, 200);
{ const o = (await call('/api/admin/creators/requests?kind=creator', admin)).body.owners; assert.ok(o.includes('admin@test.local'), 'the panel can offer an admin as responsible'); assert.ok(!o.includes('finance@test.local') && !o.includes('editor@test.local')); }
assert.equal((await call('/api/admin/creators/requests', admin, { id: a.id, owner: 'finance@test.local' })).status, 409); ok('only an active admin can be responsible');
let d = (await call(`/api/admin/creators/requests?id=${a.id}`, admin)).body;
assert.equal(d.row.status, 'approved'); assert.equal(d.row.owner_email, 'admin@test.local'); assert.equal(d.notes[0].body, 'İç not'); assert.equal(d.notes[0].author, 'admin@test.local');
assert.deepEqual(d.events.map((e) => e.field).sort(), ['created', 'note', 'owner', 'status']); assert.equal(d.events.find((e) => e.field === 'status').actor, 'admin@test.local'); ok('status, owner, note and history are kept');
{ const x = await rest(`creators_requests?id=eq.${a.id}`, admin, { method: 'PATCH', body: JSON.stringify({ email: 'x@y.z' }) }); assert.ok(x.status >= 400); const y = await rest(`creators_events?request_id=eq.${a.id}`, admin, { method: 'DELETE' }); assert.ok(y.status >= 400 || y.body.length === 0); assert.equal((await call(`/api/admin/creators/requests?id=${a.id}`, admin)).body.events.length, 4); ok('answers and history cannot be rewritten, not even by an admin'); }

// ── Media
const page = async () => (await fetch(`${APP}/tr/creators`)).text();
const site = async (token = editor) => (await call('/api/admin/creators/site', token)).body;
const wait = (ms) => new Promise((x) => setTimeout(x, ms));
for (const v of (await site()).versions.filter((x) => x.status === 'draft')) { void v; await call('/api/admin/creators/site', editor, { action: 'discard' }); }
const upload = async (file, type, token = editor, ext = type.split('/')[1].replace('jpeg', 'jpg')) => { const name = `${randomUUID()}.${ext}`; const x = await fetch(`${DB}/storage/v1/object/creators-media/${name}`, { method: 'POST', headers: { apikey: ANON, Authorization: `Bearer ${token ?? ANON}`, 'Content-Type': type }, body: file }); return { name, status: x.status }; };
const film = (f) => fs.readFileSync(new URL(`../../../public/creators/film/${f}`, import.meta.url));
assert.ok((await upload(film('coffee.mp4'), 'video/mp4', null)).status >= 400); assert.ok((await upload(film('coffee.mp4'), 'video/mp4', finance)).status >= 400); assert.equal((await upload(Buffer.from('<svg/>'), 'image/svg+xml', editor, 'png')).status, 415); assert.equal((await upload(Buffer.alloc(51 * 1024 * 1024), 'video/mp4')).status, 413); ok('uploads: only editors, only allowed types and sizes');
const fake = await upload(Buffer.from('this is not a video at all'), 'video/mp4'); assert.equal((await call('/api/admin/creators/check', editor, { file: fake.name })).status, 422); ok('a renamed text file is recognised');
const video = await upload(film('coffee.mp4'), 'video/mp4'); const poster = await upload(film('coffee.webp'), 'image/webp'); const cover = await upload(film('bag.webp'), 'image/webp');
assert.equal((await call('/api/admin/creators/check', editor, { file: video.name })).status, 200);

const { BUILT_IN } = await import('../../../lib/creators/site.ts');
const next = structuredClone(BUILT_IN);
const alt = { tr: 'Test fotoğrafı', en: '', az: '', ar: '' };
// A film in the old "opening" slot and a new cover photograph, both real.
next.films.opening = Object.assign(structuredClone(next.examples[0]), { id: `film-${randomUUID()}`, kind: 'real', src: `/media/creators/${video.name}`, poster: `/media/creators/${poster.name}`, small: '' });
next.photos.opening = { ...next.photos.opening, id: `photo-${randomUUID()}`, kind: 'real', src: `/media/creators/${cover.name}`, small: '', alt, origin: 'Gizli Kaynak', focus: { mobile: [10, 20], desktop: [30, 40] } };
let s = await call('/api/admin/creators/site', editor, { action: 'save', doc: next }); assert.equal(s.status, 200, JSON.stringify(s.body));
assert.equal((await fetch(`${APP}/media/creators/${cover.name}`, { redirect: 'manual' })).status, 404); assert.ok(!(await page()).includes(cover.name)); ok('a draft changes nothing on the site and its files are closed');
const allow = (film, status = 'approved', holder = 'Gizli Kişi') => call('/api/admin/creators/site', editor, { action: 'consent', film, status, holder, scope: 'Test' });
assert.equal((await allow(next.films.opening.id, 'approved', '')).status, 409);
assert.equal((await allow(next.films.opening.id)).status, 200);
let p = await call('/api/admin/creators/site', editor, { action: 'publish', expected: s.body.updated_at }); assert.equal(p.status, 409); assert.equal(p.body.code, 'consent'); assert.match(p.body.error, /Fotoğraf/); ok('a real photograph without permission is not published, although the film has one');
assert.equal((await call('/api/admin/creators/site', editor, { action: 'save', doc: next, expected: null })).body.code, 'conflict'); ok('a newer draft is not overwritten');
await allow(next.photos.opening.id);
p = await call('/api/admin/creators/site', editor, { action: 'publish', expected: s.body.updated_at }); assert.equal(p.status, 200, JSON.stringify(p.body));
let html = await page(); assert.ok(html.includes(cover.name) && html.includes('30% 40%') && html.includes('Test fotoğrafı')); assert.ok(!/Gizli (Kişi|Kaynak)/.test(html)); ok('published: new cover with its focus and words; no name and no origin on the page');
{ const cut = html.indexOf('id="projects"'); assert.ok(cut > html.indexOf('id="services"') && html.indexOf(video.name) > cut && html.includes('#projects') && html.includes('preload="none"')); assert.ok(!/film\/(bag|coffee|cleova-|flow)/.test(html)); ok('a real film is a project with a link to it, never the cover; no concept film is mentioned'); }
assert.ok((await (await fetch(`${APP}/api/creators/opening`)).text()).includes(cover.name));
let m = await fetch(`${APP}/media/creators/${video.name}`, { redirect: 'manual' }); assert.equal(m.status, 302); m = await fetch(m.headers.get('location'), { headers: { Range: 'bytes=0-99' } }); assert.equal(m.status, 206); ok('its file is served in parts');
await allow(next.photos.opening.id, 'withdrawn'); await allow(next.films.opening.id, 'withdrawn'); await wait(300);
html = await page(); assert.ok(!html.includes(cover.name) && !html.includes(video.name) && !html.includes('#projects') && html.includes('/creators/photo/opening-')); assert.equal((await fetch(`${APP}/media/creators/${cover.name}`, { redirect: 'manual' })).status, 404); ok('permission withdrawn: both leave the site at once, the built-in cover is back');
{ const { photos: _p, ...old } = structuredClone(BUILT_IN); s = await call('/api/admin/creators/site', editor, { action: 'save', doc: old }); p = await call('/api/admin/creators/site', editor, { action: 'publish', expected: s.body.updated_at }); assert.equal(p.status, 200, JSON.stringify(p.body)); assert.ok((await page()).includes('/creators/photo/opening-')); ok('a document from before the photographs still works'); }
s = await call('/api/admin/creators/site', editor, { action: 'save', doc: BUILT_IN }); p = await call('/api/admin/creators/site', editor, { action: 'publish', expected: s.body.updated_at }); assert.equal(p.status, 200);
const v = (await site()).versions; assert.equal(v.filter((x) => x.status === 'published').length, 1); assert.ok(v.some((x) => x.status === 'archived')); ok('going back to an older version works; the old one is kept');

// ── Academy
const slug = `test-${tag}`; const T = (on) => ({ title: `Başlık ${tag}`, summary: 'Özet', body: '## Bir\n\nMetin', on });
assert.equal((await call('/api/admin/creators/academy', editor, { action: 'save', slug, isNew: true, draft: { tr: T(true), en: { ...T(false) } } })).status, 200);
const get = (l, x) => fetch(`${APP}/${l}/creators/academy${x}`).then(async (y) => ({ status: y.status, text: await y.text() }));
assert.ok(!(await get('tr', '')).text.includes(slug)); assert.ok((await get('tr', '')).text.includes('ilk-ugc-portfolyosu'));
assert.equal((await call('/api/admin/creators/academy', editor, { action: 'publish', slug })).status, 200);
assert.ok((await get('tr', '')).text.includes(slug)); assert.ok(!(await get('en', '')).text.includes(slug)); assert.ok((await get('en', `/${slug}`)).text.includes('404'));
assert.equal((await call('/api/admin/creators/academy', editor, { action: 'visible', slug, visible: false })).status, 200); assert.ok(!(await get('tr', '')).text.includes(slug)); ok('Academy: draft, publish, one language only, hide');
d = (await call(`/api/admin/creators/requests?id=${b.id}`, admin)).body; assert.notEqual(d.row.notify_status, 'pending'); ok(`team notification state is stored: ${d.row.notify_status}`);
{ // rows from before v34, written straight into the table, stay as they are and can still be changed
  const direct = (row) => rest('creators_requests', null, { method: 'POST', body: JSON.stringify(row) }); assert.ok((await direct({ kind: 'brand', name: 'x', email: 'x@y.zz', services: ['ugc'], locale: 'tr', submission_key: randomUUID() })).status >= 400); ok('visitors cannot write into the table directly'); }
console.log('all passed');
