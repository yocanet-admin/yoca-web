import { notifyAdmins } from '@/lib/notify';
import { buttons, emailLayout, esc, facts, istanbulTime, kicker, para, quote, SITE, tgFacts, tgHead, tgQuote, title } from '@/lib/notifyTemplates';
import { creatorsClosed, mayNotify } from '@/lib/creators/environment';
import { TR, type Submission } from '@/lib/creators/request';

/** Tells the team about a new application or brand request (same channels and switch as the contact form). */
export async function notifyCreators(id: string, one: Submission): Promise<'sent' | 'skipped' | 'error'> {
  if (creatorsClosed() || !mayNotify()) return 'skipped';
  const creator = one.kind === 'creator';
  const head = creator ? 'Yeni üretici başvurusu' : 'Yeni marka talebi';
  const link = `${SITE}/admin/creators/${creator ? 'applications' : 'brands'}?id=${id}`;
  const when = istanbulTime();
  const words = String(one.data.bio ?? one.data.summary ?? '');
  const services = one.data.unsure ? 'Henüz karar vermedi' : one.services.map((s) => TR.service[s]).join(', ');
  const result = await notifyAdmins({
    kind: 'lead',
    subject: `${head} — ${one.company || one.name}`,
    replyTo: one.email,
    email: emailLayout({
      preheader: `${one.company || one.name}: ${words.slice(0, 120)}`,
      label: `Yoca Creators · ${head}`,
      body: kicker(head) + title(one.company || one.name) + para(when, { muted: true }) + quote(words) + facts([{ label: 'Kişi', value: one.name }, { label: 'E-posta', value: one.email, href: `mailto:${one.email}` }, { label: 'Tercih', value: services }, { label: 'Dil', value: TR.language[one.locale] }]) + buttons([{ label: 'Creators Admin’de aç', href: link, primary: true }]),
    }),
    telegram: [tgHead('🎬', head, when), `<b>${esc(one.company || one.name)}</b>`, tgFacts([{ icon: '📧', value: one.email, code: true }, { icon: '🎯', value: services }, { icon: '🌐', value: TR.language[one.locale] }]), tgQuote(words)].join('\n\n'),
    keyboard: [[{ text: 'Creators Admin’de aç →', url: link }]],
  });
  if (result.email === 'sent' || result.telegram === 'sent') return 'sent';
  return result.email === 'error' || result.telegram === 'error' ? 'error' : 'skipped';
}
