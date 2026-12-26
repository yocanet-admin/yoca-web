import { existsSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createTurns } from '../components/creators/archive/turns';
import { GAP, LANDED, sideAt, windowAt } from '../components/creators/scroll';
import { BUILT_IN_ARTICLES, listed, readingTime } from '../lib/creators/academy';
import { CREATORS_COPY } from '../lib/creators/copy';
import { closedFor, LIVE_PROJECT, mayNotify, TEST_PROJECT } from '../lib/creators/environment';
import { sniff } from '../lib/creators/files';
import { BUDGETS, CATEGORIES, fingerprint, INTERESTS, missing, readSubmission, SERVICES, TR, wishes } from '../lib/creators/request';
import { campaignOf, EVENT, formName, serviceCode } from '../lib/creators/measure';
import { adminBase } from '../lib/creators/environment';
import { resendable, summary } from '../lib/creators/channels';
import { isCreatorsPath, parseConsent } from '../lib/consent';
import { BUILT_IN_PHOTOS, PHOTO_SLOTS, sourcesOf } from '../lib/creators/photos';
import { BUILT_IN, linesToText, posterSet, problems, publicSite, readDoc, replaceVideo, samePair, sameMoment, setSlot, showsFile, stillOf, textToLines, thumbnail } from '../lib/creators/site';
import { canOpen, creatorsHome } from '../lib/admin/roles';

const id = '11111111-2222-3333-4444-555555555555';
/** Two angles of one shoot, made from films that ship with the code. */
const angle = (from: number, name: string, change = {}) => ({ ...structuredClone(BUILT_IN.examples[from]), id: name, shoot: 'a', ...change });
const TWO = { ...BUILT_IN, films: { ...BUILT_IN.films, phone: angle(0, 'two-phone'), room: angle(1, 'two-room') }, pair: { offset: 0, marks: [[0, 0], [0.5, 1.5], [1.25, 2.75], [3.25, 4.25], [4.25, 4.9], [6, 6]] as Array<[number, number]>, place: null } };
const clip = { id: 'film-new', src: `/media/creators/${id}.mp4`, width: 1080, height: 1920 };

test('the built-in document survives reading and can be published', () => {
  assert.deepEqual(readDoc(JSON.parse(JSON.stringify(BUILT_IN))), BUILT_IN);
  assert.deepEqual(problems(BUILT_IN).filter((p) => p.stop), []);
});

test('unknown fields and foreign addresses do not get through; an unmarked film counts as real', () => {
  const raw = JSON.parse(JSON.stringify(BUILT_IN));
  raw.secret = 'x'; raw.films.opening = structuredClone(raw.examples[0]); raw.films.opening.phone = '+90'; delete raw.films.opening.kind; raw.films.phone = { ...raw.films.opening, src: 'https://example.com/a.mp4' }; raw.product = 'javascript:alert(1)';
  const doc = readDoc(raw)!;
  assert.equal(JSON.stringify(doc).includes('+90') || 'secret' in doc, false);
  assert.equal(doc.films.opening?.kind, 'real');
  assert.equal(doc.films.phone, null);
  assert.equal(doc.product, '');
});

test('a new video is real, hidden and unpaired, so the old room is never shown with it', () => {
  const doc = setSlot(TWO, 'phone', { ...replaceVideo(TWO.films.phone, clip), poster: '/creators/film/bag.webp', visible: true, kind: 'concept' });
  assert.deepEqual(doc.pair, { offset: 0, marks: [], place: null });
  assert.equal(samePair(doc.films.room, doc.films.phone), false);
  const room = doc.films.room!;
  assert.ok(samePair(room, { ...doc.films.phone!, shoot: 'a' }));
  assert.equal(replaceVideo(BUILT_IN.films.opening, clip).kind, 'real');
  assert.equal(replaceVideo(BUILT_IN.films.opening, clip).visible, false);
});

test('visitors get photographs and real, permitted films: concept films stay in the panel and are never asked for', () => {
  const plain = publicSite(BUILT_IN);
  assert.deepEqual(plain.works, []);
  assert.doesNotMatch(JSON.stringify(plain), /\.mp4|cleova|creators\/film/i);
  // An old featured film, even a visible one, is a project at most and never the cover.
  const doc = setSlot(BUILT_IN, 'opening', { ...replaceVideo(BUILT_IN.films.opening, clip), visible: true });
  const site = publicSite(doc);
  assert.deepEqual(site.photos, plain.photos);
  assert.deepEqual(site.works.map((f) => f.id), ['film-new']);
  assert.equal(showsFile(site, `${id}.mp4`), true);
  assert.equal(showsFile(publicSite(doc, ['film-new']), `${id}.mp4`), false);
  assert.equal(showsFile(publicSite({ ...doc, films: { ...doc.films, opening: { ...doc.films.opening!, kind: 'concept' } } }), `${id}.mp4`), false);
});

test('photographs: older documents get the built-in ones, a blocked one falls back, the origin never leaves the panel', () => {
  const { photos: _photos, ...old } = JSON.parse(JSON.stringify(BUILT_IN));
  assert.deepEqual(readDoc(old)!.photos, BUILT_IN_PHOTOS);
  const mine = { ...BUILT_IN_PHOTOS.pr, id: 'photo-new', kind: 'real', src: `/media/creators/${id}.webp`, small: '', origin: 'Gizli Kişi' };
  const doc = readDoc({ ...old, photos: { pr: mine, launch: { ...mine, src: 'https://example.com/a.webp' }, ugc: { ...mine, src: clip.src }, creator: { ...mine, kind: undefined, id: 'photo-two' } } })!;
  assert.equal(doc.photos.pr.src, mine.src);
  assert.equal(doc.photos.creator.kind, 'real');
  assert.deepEqual([doc.photos.launch, doc.photos.ugc], [BUILT_IN_PHOTOS.launch, BUILT_IN_PHOTOS.ugc]);
  const site = publicSite(doc);
  assert.doesNotMatch(JSON.stringify(site), /Gizli|ChatGPT/);
  assert.equal(showsFile(site, `${id}.webp`), true);
  const without = publicSite(doc, ['photo-new', 'photo-two']);
  assert.equal(without.photos.pr.src, BUILT_IN_PHOTOS.pr.src);
  assert.equal(showsFile(without, `${id}.webp`), false);
  assert.ok(problems({ ...doc, photos: { ...doc.photos, pr: { ...doc.photos.pr, origin: '', alt: { tr: '', en: '', az: '', ar: '' } } } }).filter((p) => p.stop).length >= 2);
});

test('every built-in photograph is there in every size and format, labelled as made with AI and described in four languages', () => {
  for (const slot of PHOTO_SLOTS) {
    const photo = BUILT_IN_PHOTOS[slot];
    assert.equal(photo.kind, 'concept');
    assert.match(photo.origin, /Yapay zekâ/);
    assert.equal(new Set(Object.values(photo.alt).filter(Boolean)).size, 4, slot);
    const { avif, set, src } = sourcesOf(photo);
    for (const file of [src, ...`${avif}, ${set}`.split(', ').map((one) => one.split(' ')[0])]) assert.ok(existsSync(`public${file}`), file);
  }
});

test('the same moment in both angles, with marks and with a plain offset', () => {
  const { pair } = TWO;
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

test('campaign: short labels only, nothing that could name a person', () => {
  assert.equal(campaignOf('?utm_source=Meta&utm_medium=paid social&utm_campaign=creators-ocak'), 'meta/paid-social/creators-ocak');
  assert.equal(campaignOf('?utm_source=meta'), 'meta/-/-');
  assert.equal(campaignOf('?utm_campaign=x'), '');
  assert.equal(campaignOf('?utm_source=ayse@example.com&utm_medium=mail'), '');
  assert.equal(campaignOf('?utm_source=meta&utm_campaign=0532-123-45-67'), 'meta/-/-');
  assert.deepEqual([formName('creator', ['ugc']), formName('brand', ['ugc']), formName('brand', ['ugc', 'influencer'])], ['creator', 'brand-ugc', 'brand-ugc-influencer']);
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
  const creator = { kind: 'creator', key: id, name: 'A', email: 'a@b.co', services: ['ugc', 'x'], portfolio: 'https://a.b', categories: ['food'], languages: ['tr'], bio: 'Kısa tarif videoları çekiyorum.', mediakit: 'drive.google.com/kit', adult: true, locale: 'az', source: 'evil', followers: 5 };
  const read = readSubmission(creator);
  assert.ok(read.ok);
  assert.deepEqual([read.value.services, read.value.source, read.value.locale, 'followers' in read.value.data], [['ugc'], 'direct', 'az', false]);
  assert.deepEqual(missing('brand', { email: 'x' }), ['company', 'name', 'email', 'services', 'summary']);
  assert.equal(read.value.data.mediakit, 'drive.google.com/kit');
  // Name, e-mail, one link and a topic are enough; whoever is not of age cannot apply.
  const least = readSubmission({ kind: 'creator', key: id, name: 'A', email: 'a@b.co', instagram: '@a', categories: ['food'], adult: true });
  assert.ok(least.ok && least.value.services.length === 0);
  assert.deepEqual(missing('creator', { name: 'A', email: 'a@b.co', instagram: '@a', categories: ['food'] }), ['adult']);
  assert.deepEqual(missing('creator', { ...creator, mediakit: 'var' }), ['mediakit']);
  assert.deepEqual((readSubmission({ ...creator, services: ['event', 'launch', 'pr'] }) as { value: { services: string[] } }).value.services, ['pr', 'event']);
  assert.equal(readSubmission({ ...creator, key: '1' }).ok, false);
  assert.equal(fingerprint(read.value), fingerprint({ ...read.value, name: 'a', data: Object.fromEntries(Object.entries(read.value.data).reverse()) }));
});

test('every language has the same lists as the codes, and three complete guides', () => {
  for (const [locale, { form, services }] of Object.entries(CREATORS_COPY)) {
    assert.deepEqual([form.interests.length, form.categories.length, form.budgets.length], [INTERESTS.length, CATEGORIES.length, BUDGETS.length], locale);
    for (const kind of ['brand', 'creator'] as const) assert.deepEqual([form[kind].faq.length, form[kind].steps.length], [4, 3], locale + kind);
    for (const code of SERVICES) assert.ok(TR.service[code]); for (const code of INTERESTS) assert.ok(TR.interest[code]);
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

test('Turkish Creators texts: one voice per form, agreed names, honest reading times', () => {
  const t = CREATORS_COPY.tr;
  const site = JSON.stringify([t, TR, BUILT_IN, BUILT_IN_ARTICLES.map((one) => one.text.tr)]);
  for (const old of ['iş birli', 'işbirli', 'Üretimler', 'Çekmeden önce oku', 'marka işi', 'Kuşluk', 'sıra sende']) assert.equal(site.toLocaleLowerCase('tr').includes(old.toLocaleLowerCase('tr')), false, old);
  const { faq, steps, ...lines } = t.form.brand;
  const company = [...Object.values(lines), ...steps, ...faq.flatMap((one) => [one.q, one.a]), t.form.summary, t.form.errCompany, t.form.errSummary, t.services.title, t.services.cta, t.services.unsure, t.services.unsureCta, ...t.services.main.map((one) => `${one.text} ${one.note ?? ''}`), t.closing.brand, t.closing.brandText];
  for (const text of company) assert.doesNotMatch(text, /(?:(?<!ulaş)sın|[^ş]sin|sün|sun| yaz| dene| işaretle| ekle)[.?]/, text);
  const { faq: asked, steps: next, ...mine } = t.form.creator;
  for (const text of [...Object.values(mine), ...next, ...asked.flatMap((one) => [one.q, one.a]), t.creator.title, t.creator.text, t.closing.creator, t.closing.creatorText]) assert.doesNotMatch(text, /(?:iniz|ınız|unuz|ünüz|siniz|sınız)\b/, text);
  assert.equal(new Set(BUILT_IN_ARTICLES.map((one) => readingTime(one.text.tr.body, t.academy.reading))).size, BUILT_IN_ARTICLES.length);
  assert.equal(readingTime('söz '.repeat(420), t.academy.reading), '2 dk okuma');
  // No promise of results, coverage, price or unlimited changes, in no language.
  assert.doesNotMatch(JSON.stringify([t.hero, t.services, t.closing, t.creator, t.form.brand, t.form.creator]).toLocaleLowerCase('tr'), /garanti|sınırsız|ücretsiz/);
  assert.doesNotMatch(JSON.stringify(CREATORS_COPY.en).toLowerCase(), /guarantee|unlimited|for free/);
  for (const one of BUILT_IN.examples) for (const l of Object.keys(CREATORS_COPY)) assert.ok(one.name[l as 'tr'] && one.idea[l as 'tr'] && one.use[l as 'tr'] && one.format[l as 'tr'], one.id + l);
});

test('the earlier films are kept: labelled as concepts, words within the film, every file there', () => {
  const films = BUILT_IN.examples.filter((f) => f.visible);
  assert.deepEqual(BUILT_IN.examples.filter((f) => !f.visible).map((f) => f.id), ['concept-cleova-table', 'concept-bag', 'concept-coffee']);
  const length: Record<string, number> = { 'concept-cleova-door': 8.4, 'concept-cleova-pouch': 9.4 };
  for (const film of BUILT_IN.examples) {
    assert.equal(film.kind, 'concept');
    const files = [film.src, film.poster, thumbnail(film), stillOf(film), ...posterSet(film)!.split(', ').map((one) => one.split(' ')[0])];
    for (const file of files) assert.ok(existsSync(`public${file}`), file);
  }
  for (const film of films) {
    const counts = Object.values(film.captions).map((lines) => lines.length);
    assert.equal(new Set(counts).size, 1, film.id);
    for (const lines of Object.values(film.captions)) assert.ok(lines.at(-1)!.to <= length[film.id], film.id);
    // Nothing about what the product does for the skin: only what the picture shows.
    assert.doesNotMatch(JSON.stringify([film.idea, film.captions, film.name]).toLocaleLowerCase('tr'), /korur|koruyor|su geçirmez|nemlendir|leke|protects|water/);
  }
});

test('a brand that has not decided can ask too; every service travels as its own code; older rows still read well', () => {
  const brand = { kind: 'brand', key: id, name: 'A B', company: 'C', email: 'a@b.co', summary: 'Yeni ürünümüz için video.', services: ['unsure'], locale: 'tr' };
  const read = readSubmission(brand);
  assert.ok(read.ok);
  assert.deepEqual(read.value.services, ['unsure']);
  const all = readSubmission({ ...brand, services: [...SERVICES, 'event', 'x'] });
  assert.ok(all.ok);
  assert.deepEqual(all.value.services, [...SERVICES]);
  assert.deepEqual(missing('brand', { ...brand, services: [] }), ['services']);
  assert.deepEqual(missing('brand', { ...brand, services: ['event'] }), ['services']);
  assert.deepEqual([wishes({ kind: 'brand', services: ['ugc', 'influencer'], data: { unsure: true } }), wishes({ kind: 'brand', services: ['pr', 'digitalpr'], data: {} }), wishes({ kind: 'creator', services: ['influencer', 'event'], data: {} }), wishes({ kind: 'creator', services: [], data: {} })], ['Henüz karar vermedi', 'PR ve ürün gönderimi, Dijital PR', 'Kampanya, Etkinlik daveti', '']);
  assert.deepEqual([formName('brand', ['unsure']), formName('brand', ['pr', 'launch'])], ['brand-open', 'brand-pr-launch']);
});

test('opening: the cover lands exactly on its cell, on one axis with the side frames, never stretched and never past its place', () => {
  const page = { w: 1440, h: 900, view: 900 };
  const cell = { x: 417, y: 999, w: 606, h: 475 };
  const own = [{ x: 40, y: 999, w: 357, h: 475 }, { x: 1043, y: 999, w: 357, h: 475 }];
  const way = 800;
  let top = -Infinity;
  for (let i = 0; i <= 100; i += 1) {
    const p = i / 100;
    const main = windowAt(p, { ...page, seen: p * way, landed: way * LANDED }, cell);
    if (p < LANDED) {
      const screen = main.y - p * way;
      assert.ok(screen >= top - 0.01, `runs back at ${p}`);
      top = screen;
    } else assert.deepEqual([main.x, main.y, main.w, main.h].map(Math.round), [cell.x, cell.y, cell.w, cell.h]);
    for (const one of own) {
      const side = sideAt(main, cell, one);
      const room = (one.w - side.hidden) * side.k;
      assert.ok(room >= -0.01 && room <= one.w * side.k + 0.01);
      assert.ok(Math.abs(one.y + side.y - main.y) < 0.01 && Math.abs(one.h * side.k - main.h) < 0.01, 'same axis and height');
      const inner = one.x < cell.x ? one.x + side.x + one.w * side.k : one.x + side.x;
      assert.ok(Math.abs(inner - (one.x < cell.x ? main.x - GAP : main.x + main.w + GAP)) < 0.01, 'inner edge at the cover');
    }
  }
});

test('V6.3: a brand request and a creator application are two conversions; only a short service code travels', () => {
  assert.deepEqual([EVENT.brand, EVENT.creator], ['generate_lead', 'creator_application_submit']);
  assert.deepEqual([serviceCode(['launch']), serviceCode(['pr', 'digitalpr']), serviceCode(['unsure']), serviceCode([])], ['launch', 'pr-digitalpr', 'open', 'open']);
  // Anything that is not one of the short codes (an address, a name, free text) never leaves.
  assert.equal(serviceCode(['a@b.co', 'Ayşe Yılmaz', 'launch', '+905551112233']), 'launch');
});

test('V6.3.1: the link of a notification leads to the panel of its own environment, never to the live one from a preview', () => {
  const branch = 'yoca-web-git-feature-x.vercel.app';
  assert.equal(adminBase({ VERCEL_ENV: 'production', VERCEL_BRANCH_URL: branch, CREATORS_ADMIN_URL: 'https://elsewhere.example' }), 'https://yoca.net');
  assert.equal(adminBase({ VERCEL_ENV: 'preview', VERCEL_BRANCH_URL: branch }), `https://${branch}`);
  assert.equal(adminBase({ VERCEL_ENV: 'preview', VERCEL_BRANCH_URL: branch, CREATORS_ADMIN_URL: 'https://staging.example/admin?key=1' }), 'https://staging.example');
  // No address of its own: no link, and no silent step to the live site.
  assert.equal(adminBase({ VERCEL_ENV: 'preview' }), '');
  assert.equal(adminBase({}), '');
  for (const bad of ['https://yoca.net', 'https://www.yoca.net/admin', 'http://staging.example', 'https://user:pw@staging.example', 'javascript:alert(1)', 'not a url']) assert.equal(adminBase({ VERCEL_ENV: 'preview', CREATORS_ADMIN_URL: bad }), '', bad);
  assert.equal(adminBase({ CREATORS_ADMIN_URL: 'http://127.0.0.1:3190' }), 'http://127.0.0.1:3190');
});

test('creators notification: the summary follows the two channels, and only a safe repeat is offered', () => {
  assert.equal(summary({ email: 'sent', telegram: 'sent' }), 'sent');
  assert.equal(summary({ email: 'sent', telegram: 'failed' }), 'error');
  assert.equal(summary({ email: 'unknown', telegram: 'sent' }), 'error');
  assert.equal(summary({ email: 'sent', telegram: 'skipped' }), 'sent');
  assert.equal(summary({ email: 'skipped', telegram: 'skipped' }), 'skipped');
  assert.equal(summary({}), 'skipped');
  assert.equal(resendable('email', 'failed'), true);
  assert.equal(resendable('telegram', 'failed'), true);
  assert.equal(resendable('email', 'unknown'), true); // repeated under the first attempt's key
  assert.equal(resendable('telegram', 'unknown'), false); // may have arrived: never twice
  for (const state of ['sent', 'skipped', 'sending', undefined]) for (const channel of ['email', 'telegram'] as const) assert.equal(resendable(channel, state), false);
});

test('consent: an old analytics choice is no marketing permission, and no choice is no permission', () => {
  assert.equal(parseConsent(null), null);
  assert.equal(parseConsent('not json'), null);
  assert.deepEqual(parseConsent('{"analytics":true,"ts":1}'), { analytics: true, marketing: false });
  assert.deepEqual(parseConsent('{"analytics":false,"ts":1}'), { analytics: false, marketing: false });
  assert.deepEqual(parseConsent('{"analytics":false,"marketing":true}'), { analytics: false, marketing: true });
  assert.deepEqual(parseConsent('{"analytics":"yes","marketing":1}'), { analytics: false, marketing: false });
  for (const path of ['/creators', '/tr/creators', '/en/creators/apply', '/creators/request-proposal']) assert.equal(isCreatorsPath(path), true, path);
  for (const path of ['/', '/tr', '/tr/contact', '/admin/creators', '/creatorsx', '/tr/services/creators-x']) assert.equal(isCreatorsPath(path), false, path);
});
