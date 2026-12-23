'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Honeypot from '@/components/ui/Honeypot';
import type { CreatorsCopy } from '@/lib/creators/copy';
import type { Locale } from '@/types';

/**
 * Creator application and campaign brief. Until the Creators Console has its
 * own tables, both travel through /api/contact: every answer becomes a
 * "[Label] value" line in front of the free text, so the team finds them with
 * the other requests in the Yoca panel. Labels are Turkish for the team.
 * No file is uploaded; work is shared as links.
 */
interface Props { kind: 'creator' | 'brand'; t: CreatorsCopy['form']; locale: Locale; base: string; legal: { before: string; link: string; after: string } }
type Values = Record<string, string>;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TR_KINDS = ['UGC', 'Influencer', 'UGC ve influencer'];
const TR_NEEDS = ['İçerik üretimi (UGC)', 'Üreticinin hesabında paylaşım', 'İkisi birlikte', 'Emin değil'];
const TR_FIELDS = ['Güzellik', 'Cilt bakımı', 'Moda', 'Fitness', 'Seyahat', 'Yaşam', 'Yemek', 'Teknoloji', 'Oyun', 'Otomobil', 'Ev', 'Eğlence', 'Evcil hayvan'];
const SOCIAL = [['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['youtube', 'YouTube']] as const;

export default function Intake({ kind, t, locale, base, legal }: Props) {
  const creator = kind === 'creator';
  const [v, setV] = useState<Values>({});
  const [choice, setChoice] = useState(0);
  const [topics, setTopics] = useState<number[]>([]);
  const [adult, setAdult] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Values>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const opened = useRef(0);
  const done = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    opened.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === 'done') done.current?.focus();
  }, [status]);

  const get = (key: string) => (v[key] ?? '').trim();
  const check = () => {
    const e: Values = {};
    if (!get('name')) e.name = t.errName;
    if (!EMAIL.test(get('email'))) e.email = t.errEmail;
    if (creator) {
      if (!['instagram', 'tiktok', 'youtube', 'other', 'portfolio'].some(get)) e.instagram = t.errLink;
      if (get('bio').length < 15) e.bio = t.errBio;
      if (!adult) e.adult = t.errAdult;
    } else {
      if (!get('company')) e.company = t.errCompany;
      if (get('product').length < 15) e.product = t.errProduct;
    }
    return e;
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const found = check();
    setErrors(found);
    const first = ['company', 'name', 'email', 'instagram', 'bio', 'product', 'adult'].find((key) => found[key]);
    if (first) {
      document.getElementById(`in-${first}`)?.focus();
      return;
    }
    const line = (label: string, value: string) => (value ? [`[${label}] ${value.replace(/\s+/g, ' ')}`] : []);
    const lines = creator
      ? [
          '[Yoca Creators] İçerik üreticisi başvurusu',
          ...line('Çalışma şekli', TR_KINDS[choice]),
          ...line('Instagram', get('instagram')), ...line('TikTok', get('tiktok')), ...line('YouTube', get('youtube')), ...line('Diğer hesap', get('other')),
          ...line('Portfolyo', get('portfolio')),
          ...line('Konular', topics.map((i) => TR_FIELDS[i]).join(', ')),
          ...line('Şehir', get('city')), ...line('Telefon', get('phone')),
          '[18 yaş üstü] Evet (kendi beyanı)',
        ]
      : [
          '[Yoca Creators] Kampanya briefi',
          ...line('İhtiyaç', TR_NEEDS[choice]),
          ...line('Site / hesap', get('site')), ...line('Hedef kitle', get('audience')), ...line('İçerikler', get('content')), ...line('Zamanlama', get('timing')), ...line('Telefon', get('phone')),
        ];
    // One paragraph: the endpoint reads the last paragraph as the visitor's own words.
    const text = get(creator ? 'bio' : 'product').replace(/\n\s*\n+/g, '\n');
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: get('name'), email: get('email'), company: creator ? 'Yoca Creators · Başvuru' : get('company'), message: `${lines.join('\n')}\n\n${text}`, locale, website: honeypot, elapsed: opened.current ? Date.now() - opened.current : 0 }),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (response.ok && result.ok) setStatus('done');
      else {
        setErrors({ send: result.error || t.errSend });
        setStatus('idle');
      }
    } catch {
      setErrors({ send: t.errSend });
      setStatus('idle');
    }
  };

  if (status === 'done') {
    return (
      <div className="grid justify-items-start gap-5 py-10">
        <h2 ref={done} tabIndex={-1} className="cr-display text-[clamp(44px,5vw,88px)] leading-[0.95] outline-none">{t.done}</h2>
        <p className="text-[20px] font-medium">{t.doneText}</p>
        <Link href={`${base}/creators`} className="cr-button mt-4 bg-black text-white hover:bg-[#A2FF00] hover:text-black">{t.again}</Link>
      </div>
    );
  }

  const input = 'w-full border-0 border-b-2 border-black/35 bg-transparent px-0 py-2.5 text-[19px] font-medium text-black placeholder:text-[16px] placeholder:text-black/60 focus:border-black focus:outline-none aria-[invalid=true]:border-[#C22A00]';
  const note = (key: string) => errors[key] && <p id={`in-${key}-error`} className="mt-2 text-[16px] font-bold text-[#A82400]">{errors[key]}</p>;
  const field = (key: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, optional = false) => (
    <div>
      <label htmlFor={`in-${key}`} className="text-[17px] font-bold">{label}{optional && <span className="font-normal text-black/65"> ({t.optional})</span>}</label>
      <input id={`in-${key}`} value={v[key] ?? ''} maxLength={300} aria-invalid={errors[key] ? true : undefined} aria-describedby={errors[key] ? `in-${key}-error` : undefined} onChange={(event) => setV((all) => ({ ...all, [key]: event.target.value }))} className={input} {...props} />
      {note(key)}
    </div>
  );
  const area = (key: string, label: string, hint: string) => (
    <div>
      <label htmlFor={`in-${key}`} className="text-[17px] font-bold">{label}</label>
      <textarea id={`in-${key}`} rows={4} maxLength={1500} placeholder={hint} value={v[key] ?? ''} aria-invalid={errors[key] ? true : undefined} aria-describedby={errors[key] ? `in-${key}-error` : undefined} onChange={(event) => setV((all) => ({ ...all, [key]: event.target.value }))} className={`${input} resize-y`} />
      {note(key)}
    </div>
  );
  const pick = (label: string, options: string[], hint: string) => (
    <fieldset>
      <legend className="text-[17px] font-bold">{label}</legend>
      <p className="mt-1 max-w-[60ch] text-[16px] text-black/70">{hint}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option, index) => (
          <label key={option} className="cr-chip"><input type="radio" name="in-choice" checked={choice === index} onChange={() => setChoice(index)} className="sr-only" /><span>{option}</span></label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <form onSubmit={submit} noValidate className="relative grid gap-9">
      <Honeypot id="in-homepage" value={honeypot} onChange={setHoneypot} />
      {pick(creator ? t.kind : t.need, creator ? t.kinds : t.needs, creator ? t.kindHint : t.needHint)}
      {!creator && field('company', t.company, { autoComplete: 'organization' })}
      <div className="grid gap-8 sm:grid-cols-2">
        {field('name', t.name, { autoComplete: 'name' })}
        {field('email', t.email, { type: 'email', autoComplete: 'email', dir: 'ltr' })}
      </div>
      {creator ? (
        <>
          <fieldset>
            <legend className="text-[17px] font-bold">{t.social}</legend>
            <p className="mt-1 text-[16px] text-black/70">{t.socialHint}</p>
            <div className="mt-5 grid gap-7 sm:grid-cols-2">
              {SOCIAL.map(([key, label]) => <div key={key}>{field(key, label, { placeholder: '@', autoCapitalize: 'none', spellCheck: false, dir: 'ltr' })}</div>)}
              {field('other', t.other, { autoCapitalize: 'none', spellCheck: false, dir: 'ltr' }, true)}
            </div>
          </fieldset>
          {field('portfolio', t.portfolio, { placeholder: t.portfolioHint, inputMode: 'url', autoCapitalize: 'none' }, true)}
          {area('bio', t.bio, t.bioHint)}
          <fieldset>
            <legend className="text-[17px] font-bold">{t.fields} <span className="font-normal text-black/65">({t.optional})</span></legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {t.categories.map((name, index) => (
                <label key={name} className="cr-chip"><input type="checkbox" checked={topics.includes(index)} onChange={() => setTopics((all) => (all.includes(index) ? all.filter((i) => i !== index) : [...all, index]))} className="sr-only" /><span>{name}</span></label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-8 sm:grid-cols-2">
            {field('city', t.city, { autoComplete: 'address-level2' }, true)}
            {field('phone', t.phone, { type: 'tel', autoComplete: 'tel', dir: 'ltr' }, true)}
          </div>
          <div>
            <label className="flex min-h-12 cursor-pointer items-center gap-4 text-[18px] font-semibold">
              <input id="in-adult" type="checkbox" checked={adult} aria-invalid={errors.adult ? true : undefined} aria-describedby={errors.adult ? 'in-adult-error' : undefined} onChange={(event) => setAdult(event.target.checked)} className="h-6 w-6 flex-none accent-black" />
              {t.adult}
            </label>
            {note('adult')}
          </div>
        </>
      ) : (
        <>
          {area('product', t.product, t.productHint)}
          <div className="grid gap-8 sm:grid-cols-2">
            {field('audience', t.audience, {}, true)}
            {field('timing', t.timing, {}, true)}
          </div>
          {field('content', t.content, { placeholder: t.contentHint }, true)}
          <div className="grid gap-8 sm:grid-cols-2">
            {field('site', t.site, { autoCapitalize: 'none', spellCheck: false }, true)}
            {field('phone', t.phone, { type: 'tel', autoComplete: 'tel', dir: 'ltr' }, true)}
          </div>
        </>
      )}
      <div>
        <p role="alert" className="text-[17px] font-bold text-[#A82400] empty:hidden">{errors.send}</p>
        <button type="submit" disabled={status === 'sending'} className="cr-button mt-2 bg-black text-white hover:bg-[#A2FF00] hover:text-black disabled:opacity-60">{status === 'sending' ? t.sending : t.send}</button>
        <p className="mt-5 max-w-[60ch] text-[15px] text-black/70">{legal.before}<Link href={`${base}/privacy`} className="font-bold underline underline-offset-2">{legal.link}</Link>{legal.after}</p>
      </div>
    </form>
  );
}
