import { sendEmailChecked, sendTelegramChecked } from '@/lib/notify';
import { getNotifySettings } from '@/lib/cockpit/settings';
import { buttons, emailLayout, facts, istanbulTime, kicker, para, SITE, tgFacts, tgHead, title } from '@/lib/notifyTemplates';
import { adminBase, creatorsClosed, mayNotify } from '@/lib/creators/environment';
import { TR, wishes, type Submission } from '@/lib/creators/request';
import { CHANNELS, type Channel, type Channels, type Outcome } from '@/lib/creators/channels';

export { CHANNELS, resendable, summary, type Channel, type Channels, type Outcome } from '@/lib/creators/channels';

/**
 * Tells the team about a stored application or brand request: one message per channel, each with its own
 * result. Only the kind, the chosen service and the link to the panel of this environment travel; no name,
 * address, account or free text. `only` limits it to some channels (send again); `again` marks a new attempt
 * after a refusal, so that the mail service does not answer from its memory of the refused one.
 */
export async function notifyCreators(id: string, one: Pick<Submission, 'kind' | 'services' | 'data' | 'locale'>, only: readonly Channel[] = CHANNELS, again: Partial<Record<Channel, boolean>> = {}): Promise<Channels> {
  const off = Object.fromEntries(only.map((channel) => [channel, 'skipped'])) as Channels;
  if (creatorsClosed() || !mayNotify()) return off;
  const settings = await getNotifySettings();
  if (!settings.lead_alerts) return off;
  const creator = one.kind === 'creator';
  const head = creator ? 'Yeni influencer başvurusu' : 'Yeni marka talebi';
  // The panel of this environment (adminBase); a preview without an address of its own sends no link rather than the live one.
  const base = adminBase(process.env, SITE);
  const link = base ? `${base}/admin/creators/${creator ? 'applications' : 'brands'}?id=${id}` : '';
  const when = istanbulTime();
  // A creator may leave the kinds of work open; then the message says only what it is.
  const services = wishes(one as Submission);
  const send: Record<Channel, () => Promise<Outcome>> = {
    email: () => sendEmailChecked(settings.email_to, services ? `${head} — ${services}` : head, emailLayout({
      preheader: services ? `${head}: ${services}` : head,
      label: `Yoca Creators · ${head}`,
      body: (services ? kicker(head) + title(services) : title(head)) + para(when, { muted: true }) + facts([...(services ? [{ label: creator ? 'İlgilendiği işler' : 'Hizmet', value: services }] : []), { label: 'Dil', value: TR.language[one.locale] }])
        + (link ? buttons([{ label: 'Creators Admin’de aç', href: link, primary: true }]) : para('Bu ortam için panel adresi tanımlı değil; kayıt Creators Admin listesinde.', { muted: true })),
    }), `creators-${id}-email${again.email ? `-${Date.now()}` : ''}`),
    telegram: async () => (await sendTelegramChecked(settings.telegram_chat_id, [tgHead('🎬', head, when), tgFacts([...(services ? [{ icon: '🎯', value: services }] : []), { icon: '🌐', value: TR.language[one.locale] }])].join('\n\n'), link ? [[{ text: 'Creators Admin’de aç →', url: link }]] : undefined)).result,
  };
  const results = await Promise.all(only.map((channel) => send[channel]().catch((): Outcome => 'unknown')));
  return Object.fromEntries(only.map((channel, i) => [channel, results[i]])) as Channels;
}
