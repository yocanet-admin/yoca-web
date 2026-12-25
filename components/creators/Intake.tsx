'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Honeypot from '@/components/ui/Honeypot';
import type { CreatorsCopy } from '@/lib/creators/copy';
import { ACCOUNTS, BUDGETS, CATEGORIES, LANGUAGE_NAMES, LANGUAGES, missing, PLATFORMS, SERVICES, UNSURE, USAGE, type FieldKey } from '@/lib/creators/request';
import { submitted } from '@/lib/creators/measure';
import type { Locale } from '@/types';

/**
 * Creator application and brand request. Answers travel as codes, the panel
 * shows them in Turkish. The same rules run here and on the server
 * (lib/creators/request.ts); "we have it" appears only after the server says
 * the row is stored. No file is uploaded: work is shared as links.
 */
interface Props { kind: 'creator' | 'brand'; t: CreatorsCopy['form']; locale: Locale; base: string; services: string[]; source: string; legal: { before: string; link: string; after: string } }
type Values = Record<string, string>;
type Lists = Record<string, string[]>;
const LINKS = ['instagram', 'tiktok', 'youtube', 'portfolio'] as const;
type Way = (typeof LINKS)[number];
const BRANDS: Record<string, string> = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube' };
const ORDER: FieldKey[] = ['services', 'company', 'name', 'email', 'instagram', 'categories', 'languages', 'bio', 'summary', 'adult'];

export default function Intake({ kind, t: all, locale, base, services, source, legal }: Props) {
  const creator = kind === 'creator';
  const t = creator ? all : { ...all, ...all.brand };
  const [v, setV] = useState<Values>({});
  const [lists, setLists] = useState<Lists>({ services });
  const [main, setMain] = useState<Way>('instagram');
  const [adult, setAdult] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [wrong, setWrong] = useState<FieldKey[]>([]);
  const [problem, setProblem] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'already'>('idle');
  const opened = useRef(0);
  const key = useRef('');
  // State arrives a render later; two presses in the same moment must still be one request and one conversion.
  const sending = useRef(false);
  const done = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    opened.current = Date.now();
    key.current = crypto.randomUUID();
  }, []);
  const finished = status === 'done' || status === 'already';
  useEffect(() => {
    if (!finished) return;
    // The long form is gone: bring the answer into view, not only into focus.
    done.current?.focus({ preventScroll: true });
    done.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [finished]);

  const text: Partial<Record<FieldKey, string>> = { name: t.errName, email: t.errEmail, company: t.errCompany, services: t.errChoice, categories: t.errChoice, languages: t.errChoice, instagram: t.errLink, bio: t.errBio, summary: t.errSummary, adult: t.errAdult };
  const point = (fields: FieldKey[]) => {
    setWrong(fields);
    const first = ORDER.find((one) => fields.includes(one));
    if (first) requestAnimationFrame(() => document.getElementById(`in-${first}`)?.focus());
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (sending.current) return;
    const answers = { ...v, ...lists, adult };
    const fields = missing(kind, answers);
    setProblem('');
    point(fields);
    if (fields.length) return;
    sending.current = true;
    setStatus('sending');
    try {
      const response = await fetch('/api/creators/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...answers, kind, locale, source, key: key.current, website: honeypot, elapsed: opened.current ? Date.now() - opened.current : 0 }),
      });
      const result = (await response.json()) as { ok?: boolean; already?: boolean; same?: boolean; code?: string; fields?: FieldKey[] };
      if (response.ok && result.ok) {
        // The same form again means its first answer got lost on the way, so it was not counted yet.
        if (!result.already || result.same) submitted(kind, SERVICES.filter((one) => lists.services?.includes(one)));
        return setStatus(result.already ? 'already' : 'done');
      }
      if (result.code === 'fields' && result.fields?.length) point(result.fields);
      setProblem(({ many: t.errMany, spam: t.errSpam, preview: t.errPreview } as Values)[result.code ?? ''] ?? t.errSend);
    } catch {
      setProblem(t.errSend);
    }
    sending.current = false;
    setStatus('idle');
  };

  if (finished) {
    return (
      <div className="grid justify-items-start gap-5 py-10" data-stored={status}>
        <h2 ref={done} tabIndex={-1} className="cr-display text-[clamp(44px,5vw,88px)] leading-[0.95] outline-none">{status === 'already' ? t.already : t.done}</h2>
        {status === 'done' && <p className="max-w-[40ch] text-[20px] font-medium">{t.doneText}</p>}
        <Link href={`${base}/creators`} className="cr-button mt-4 bg-black text-white hover:bg-[#A2FF00] hover:text-black">{t.again}</Link>
      </div>
    );
  }

  const bad = (one: string) => wrong.includes(one as FieldKey);
  const input = 'w-full border-0 border-b-2 border-black/35 bg-transparent px-0 py-2.5 text-[19px] font-medium text-black placeholder:text-[16px] placeholder:text-black/60 focus:border-black focus:outline-none aria-[invalid=true]:border-[#C22A00]';
  const note = (one: string) => bad(one) && <p id={`in-${one}-error`} className="mt-2 text-[16px] font-bold text-[#A82400]">{text[one as FieldKey]}</p>;
  const aria = (one: string) => ({ 'aria-invalid': bad(one) || undefined, 'aria-describedby': bad(one) ? `in-${one}-error` : undefined });
  /** Answered: its complaint goes away at once. Any link answers the question about links. */
  const heal = (one: string) => setWrong((all) => all.filter((field) => field !== ((ACCOUNTS as readonly string[]).includes(one) ? 'instagram' : one)));
  const change = (one: string) => (event: { target: { value: string } }) => {
    setV((all) => ({ ...all, [one]: event.target.value }));
    if (event.target.value.trim()) heal(one);
  };
  const free = <span className="font-normal text-black/65"> ({t.optional})</span>;
  const field = (one: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, optional = false) => (
    <div>
      <label htmlFor={`in-${one}`} className="text-[17px] font-bold">{label}{optional && free}</label>
      <input id={`in-${one}`} value={v[one] ?? ''} maxLength={300} {...aria(one)} onChange={change(one)} className={input} {...props} />
      {note(one)}
    </div>
  );
  const area = (one: string, label: string, hint: string) => (
    <div>
      <label htmlFor={`in-${one}`} className="text-[17px] font-bold">{label}</label>
      <textarea id={`in-${one}`} rows={4} maxLength={1500} placeholder={hint} value={v[one] ?? ''} {...aria(one)} onChange={change(one)} className={`${input} resize-y`} />
      {note(one)}
    </div>
  );
  /** Several may be chosen; codes and names have the same order. */
  const chips = (one: string, label: string, codes: readonly string[], names: string[], hint = t.many, optional = false) => (
    <fieldset aria-describedby={bad(one) ? `in-${one}-error` : undefined}>
      <legend className="text-[17px] font-bold">{label}{optional && free}</legend>
      <p className="mt-1 max-w-[60ch] text-[16px] text-black/70">{hint}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {codes.map((code, i) => {
          const on = lists[one]?.includes(code) ?? false;
          return (
            <label key={code} className="cr-chip"><input id={i ? undefined : `in-${one}`} type="checkbox" value={code} checked={on} onChange={() => { setLists((all) => ({ ...all, [one]: on ? all[one].filter((c) => c !== code) : code === UNSURE ? [UNSURE] : [...(all[one] ?? []).filter((c) => c !== UNSURE), code] })); heal(one); }} className="sr-only" /><span>{names[i]}</span></label>
          );
        })}
      </div>
      {note(one)}
    </fieldset>
  );
  const linkName = (one: string) => BRANDS[one] ?? (one === 'portfolio' ? t.work : t.other);
  const linkProps = (one: string): React.InputHTMLAttributes<HTMLInputElement> => (one === 'portfolio' ? { placeholder: t.portfolioHint, inputMode: 'url', autoCapitalize: 'none', spellCheck: false } : { placeholder: one === 'other' ? undefined : '@', autoCapitalize: 'none', spellCheck: false, dir: 'ltr' });
  /** What was typed moves with the choice, unless that place already has an answer. */
  const lead = (next: Way) => {
    setV((all) => (all[next] ? all : { ...all, [next]: all[main] ?? '', [main]: '' }));
    setMain(next);
  };
  const phone = field('phone', t.phone, { type: 'tel', autoComplete: 'tel', dir: 'ltr' }, true);

  return (
    <form onSubmit={submit} noValidate className="relative grid gap-9">
      <Honeypot id="in-homepage" value={honeypot} onChange={setHoneypot} />
      {chips('services', creator ? t.kind : t.need, creator ? SERVICES : [...SERVICES, UNSURE], creator ? t.kinds : [...t.needs, t.unsure], creator ? t.kindHint : t.needHint)}
      {!creator && field('company', t.company, { autoComplete: 'organization' })}
      <div className="grid gap-8 sm:grid-cols-2">
        {field('name', creator ? t.name : t.contact, { autoComplete: 'name' })}
        {field('email', t.email, { type: 'email', autoComplete: 'email', dir: 'ltr' })}
      </div>
      {creator ? (
        <>
          {/* One link is enough for the server too (lib/creators/request.ts), so one field stands here and the rest opens on request. */}
          <fieldset>
            <legend className="text-[17px] font-bold">{t.social}</legend>
            <p className="mt-1 text-[16px] text-black/70">{t.socialHint}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {LINKS.map((one) => <label key={one} className="cr-chip"><input type="radio" name="main-link" value={one} checked={main === one} onChange={() => lead(one)} className="sr-only" /><span>{linkName(one)}</span></label>)}
            </div>
            <input id="in-instagram" value={v[main] ?? ''} maxLength={300} aria-label={linkName(main)} {...aria('instagram')} onChange={change(main)} {...linkProps(main)} className={`${input} mt-3`} />
            {note('instagram')}
            <details className="cr-more mt-3">
              <summary className="inline-flex min-h-12 cursor-pointer items-center gap-3 text-[17px] font-bold underline-offset-4 hover:underline">{t.moreLinks}{free}<span aria-hidden="true" className="cr-plus" /></summary>
              <div className="grid gap-7 pb-2 pt-3 sm:grid-cols-2">
                {[...LINKS, 'other' as const].filter((one) => one !== main).map((one) => (
                  <div key={one}>
                    <label htmlFor={`more-${one}`} className="text-[17px] font-bold">{linkName(one)}</label>
                    <input id={`more-${one}`} value={v[one] ?? ''} maxLength={300} onChange={change(one)} {...linkProps(one)} className={input} />
                  </div>
                ))}
              </div>
            </details>
          </fieldset>
          {chips('categories', t.fields, CATEGORIES, t.categories)}
          {chips('languages', t.languages, LANGUAGES, LANGUAGES.map((code) => LANGUAGE_NAMES[code]))}
          {area('bio', t.bio, t.bioHint)}
          <div className="grid gap-8 sm:grid-cols-2">{field('city', t.city, { autoComplete: 'address-level2' }, true)}{phone}</div>
          <div>
            <label className="flex min-h-12 cursor-pointer items-center gap-4 text-[18px] font-semibold">
              <input id="in-adult" type="checkbox" checked={adult} {...aria('adult')} onChange={(event) => { setAdult(event.target.checked); heal('adult'); }} className="h-6 w-6 flex-none accent-black" />
              {t.adult}
            </label>
            {note('adult')}
          </div>
        </>
      ) : (
        <>
          {area('summary', t.summary, t.summaryHint)}
          <details className="cr-more border-y border-black/25 py-2">
            <summary className="inline-flex min-h-12 cursor-pointer items-center gap-3 text-[18px] font-bold underline-offset-4 hover:underline">{t.more}<span aria-hidden="true" className="cr-plus" /></summary>
            <div className="grid gap-9 pb-6 pt-5">
              <div className="grid gap-8 sm:grid-cols-2">{field('market', t.market, { placeholder: t.marketHint }, true)}{field('amount', t.amount, { placeholder: t.amountHint }, true)}</div>
              {chips('platforms', t.platforms, PLATFORMS, t.platformNames, t.many, true)}
              {chips('usage', t.usage, USAGE, t.usages, t.many, true)}
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="in-budget" className="text-[17px] font-bold">{t.budget}{free}</label>
                  <select id="in-budget" value={v.budget ?? ''} onChange={change('budget')} className={`${input} h-[50px]`}>
                    <option value="">—</option>
                    {BUDGETS.map((code, i) => <option key={code} value={code}>{t.budgets[i]}</option>)}
                  </select>
                </div>
                {field('date', t.date, {}, true)}
                {field('site', t.site, { autoCapitalize: 'none', spellCheck: false }, true)}
                {phone}
              </div>
            </div>
          </details>
        </>
      )}
      <div>
        <p role="alert" className="max-w-[52ch] text-[17px] font-bold text-[#A82400] empty:hidden">{problem}</p>
        <button type="submit" disabled={status === 'sending'} className="cr-button mt-2 bg-black text-white hover:bg-[#A2FF00] hover:text-black disabled:opacity-60">{status === 'sending' ? t.sending : t.send}</button>
        <p className="mt-5 max-w-[60ch] text-[15px] text-black/70">{legal.before}<Link href={`${base}/privacy`} className="font-bold underline underline-offset-2">{legal.link}</Link>{legal.after}</p>
      </div>
    </form>
  );
}
