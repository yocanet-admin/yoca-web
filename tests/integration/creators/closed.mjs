/**
 * A preview that is not connected to the test project: Creators must not open a
 * single connection. Builds the app as a preview against a counting server and
 * calls every Creators address with a token.
 *   node tests/integration/creators/closed.mjs     (build with the same env first, see README)
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import http from 'node:http';

const PORT = 54999; const APP = 'http://127.0.0.1:3191'; const seen = [];
http.createServer((q, r) => { seen.push(`${q.method} ${q.url.split('?')[0]}`); r.writeHead(503, { 'Content-Type': 'application/json' }); r.end('{}'); }).listen(PORT);
const app = spawn('npx', ['next', 'start', '-p', '3191'], { env: { ...process.env, VERCEL_ENV: 'preview', NEXT_PUBLIC_SUPABASE_URL: `http://127.0.0.1:${PORT}`, NEXT_PUBLIC_SUPABASE_ANON_KEY: 'a', SUPABASE_SERVICE_ROLE_KEY: 's', RESEND_API_KEY: 'k', NOTIFY_RESEND_ENDPOINT: `http://127.0.0.1:${PORT}/mail` }, stdio: 'ignore', detached: true });
const call = (path, body) => fetch(APP + path, { method: body ? 'POST' : 'GET', redirect: 'manual', headers: { Authorization: 'Bearer x', 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
try {
  for (let i = 0; i < 80; i += 1) { if (await fetch(`${APP}/api/creators/environment`).then((r) => r.ok, () => false)) break; await new Promise((x) => setTimeout(x, 400)); }
  const env = await (await call('/api/creators/environment')).json(); console.log(env); assert.equal(env.creators, 'closed'); assert.equal(env.storage, null);
  seen.length = 0;
  const id = '11111111-2222-3333-4444-555555555555';
  for (const p of ['overview', 'requests?kind=creator', `requests?id=${id}`, 'site', 'academy']) assert.equal((await call(`/api/admin/creators/${p}`)).status, 503, p);
  for (const [p, b] of [['requests', { id, status: 'approved' }], ['site', { action: 'save', doc: {} }], ['site', { action: 'publish' }], ['site', { action: 'consent', film: 'a', status: 'approved' }], ['check', { file: `${id}.mp4` }], ['academy', { action: 'save', slug: 'a' }]]) assert.equal((await call(`/api/admin/creators/${p}`, b)).status, 503, p);
  const form = { kind: 'brand', key: id, name: 'Test', company: 'Test', email: 'test@example.com', services: ['ugc'], summary: 'Test için kısa bir özet.', locale: 'tr', elapsed: 9000 };
  const r = await call('/api/creators/request', form); assert.equal(r.status, 503); assert.equal((await r.json()).code, 'preview');
  assert.equal((await (await call('/api/creators/request', { ...form, website: 'x' })).json()).code, 'preview');
  assert.equal((await call(`/media/creators/${id}.mp4`)).status, 404); assert.equal((await call('/api/creators/opening')).status, 200);
  assert.deepEqual(seen, []); console.log('ok: 15 Creators addresses, 0 connections');
  const html = await (await call('/tr/creators')).text(); assert.ok(html.includes('/creators/photo/opening-') && !html.includes('/creators/film/')); assert.equal(seen.filter((s) => /creators/.test(s)).length, 0); console.log('ok: the page is complete from the built-in photographs, no Creators query');
} finally { process.kill(-app.pid); process.exit(); }
