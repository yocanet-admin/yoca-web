/** Yoca Creators — the two channels of the team notification and what their results allow (no imports: shared by server, panel and tests). */
export const CHANNELS = ['email', 'telegram'] as const;
export type Channel = (typeof CHANNELS)[number];
/** sent · failed (refused, nothing delivered) · unknown (no clear answer, may have been delivered) · skipped (off or not set up). */
export type Outcome = 'sent' | 'failed' | 'unknown' | 'skipped';
export type Channels = Partial<Record<Channel, Outcome | 'sending'>>;

/** The one word the lists read (creators_requests.notify_status), from the two channels. */
export const summary = (c: Channels): 'sent' | 'skipped' | 'error' =>
  CHANNELS.some((one) => c[one] === 'failed' || c[one] === 'unknown') ? 'error' : CHANNELS.some((one) => c[one] === 'sent') ? 'sent' : 'skipped';

/**
 * What an administrator may send again by hand: a refused channel, and an e-mail without a clear answer
 * (it goes out with the key of the first attempt, so the mail service drops it if the first one did arrive).
 * A Telegram message without a clear answer is never repeated: the Bot API cannot tell a duplicate.
 */
export const resendable = (channel: Channel, state?: string) => state === 'failed' || (channel === 'email' && state === 'unknown');

