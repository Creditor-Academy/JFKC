import { useState } from 'react';
import { Link } from 'react-router-dom';
import { phones } from '../../data/site';
import { track } from '../../lib/track';
import { ToolGate } from '../tools/ToolGate';

const buttonClass = {
  primary:
    'bg-[#F97316] text-white hover:bg-[#EA580C] focus-visible:outline-[#F97316]',
  dark: 'bg-[#0A0A12] text-white hover:bg-[#1F2937] focus-visible:outline-[#0A0A12]',
  light: 'bg-white text-[#0A0A12] hover:bg-orange-50 focus-visible:outline-white',
  ghost: 'bg-transparent text-white ring-1 ring-white/30 hover:bg-white/10',
};

export function Button({
  to,
  href,
  children,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  trackEvent,
  trackParams,
}) {
  const classNames = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${buttonClass[variant]} ${className}`;
  const handleClick = (event) => {
    if (trackEvent) track(trackEvent, trackParams);
    if (onClick) onClick(event);
  };
  if (to) {
    return (
      <Link to={to} className={classNames} onClick={handleClick}>
        {children}
      </Link>
    );
  }
  if (href) {
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        className={classNames}
        onClick={handleClick}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={classNames} onClick={handleClick}>
      {children}
    </button>
  );
}

export function PhoneLine({ section = 'cta', light = false }) {
  const className = light ? 'text-white/80 hover:text-white' : 'text-[#475569] hover:text-[#EA580C]';
  return (
    <p className={`text-sm ${light ? 'text-white/80' : 'text-[#475569]'}`}>
      or call{' '}
      <a
        href={`tel:${phones.indiaTel}`}
        className={`font-semibold ${className}`}
        onClick={() => track('phone_click', { tel: phones.indiaTel, section })}
      >
        {phones.indiaDisplay}
      </a>
      {' · '}
      <a
        href={`tel:${phones.usTel}`}
        className={`font-semibold ${className}`}
        onClick={() => track('phone_click', { tel: phones.usTel, section })}
      >
        {phones.usDisplay}
      </a>
    </p>
  );
}

export function CtaRow({ text, label = 'Book a free consultation', href = '#consult', section }) {
  return (
    <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-[#FFF7ED] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <p className="text-sm font-medium text-[#1F2937]">{text}</p>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Button
          href={href}
          trackEvent="cta_click"
          trackParams={{ label, section }}
        >
          {label}
        </Button>
        <PhoneLine section={section} />
      </div>
    </div>
  );
}

export function SectionIntro({ eyebrow, title, text, id }) {
  return (
    <div className="max-w-3xl" id={id}>
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-[0.18em] text-[#F97316] uppercase">{eyebrow}</p>
      ) : null}
      <h2 className="mt-2 text-[1.7rem] leading-tight font-semibold tracking-tight text-[#0A0A12] sm:text-[2.125rem] sm:leading-[1.24]">
        {title}
      </h2>
      {text ? <p className="mt-3 text-base leading-relaxed text-[#475569]">{text}</p> : null}
    </div>
  );
}

export function ClosingBand({ title, text, section = 'closing' }) {
  return (
    <section className="bg-[#F97316] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-3 text-white/90">{text}</p>
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Button to="/contact#consult" variant="light" trackEvent="cta_click" trackParams={{ label: 'Contact us', section }}>
            Contact us
          </Button>
          <Button
            href={`tel:${phones.indiaTel}`}
            variant="dark"
            trackEvent="phone_click"
            trackParams={{ tel: phones.indiaTel, section }}
          >
            Call India {phones.indiaDisplay}
          </Button>
          <Button
            href={`tel:${phones.usTel}`}
            variant="dark"
            trackEvent="phone_click"
            trackParams={{ tel: phones.usTel, section }}
          >
            Call US {phones.usDisplay}
          </Button>
        </div>
      </div>
    </section>
  );
}

export function FaqList({ heading = 'Frequently Asked Questions', intro, items }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionIntro eyebrow="FAQ" title={heading} text={intro} />
      <div className="mt-8 space-y-3">
        {items.map((item, index) => {
          const expanded = open === index;
          return (
            <div key={item.q} className="rounded-2xl bg-white ring-1 ring-slate-200">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                <span className="font-semibold text-[#0A0A12]">{item.q}</span>
                <span className="text-xl leading-none text-[#F97316]" aria-hidden="true">
                  {expanded ? '–' : '+'}
                </span>
              </button>
              <p hidden={!expanded} className="px-4 pb-4 text-sm leading-relaxed text-[#475569] sm:px-5">
                {item.a}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const CONTACT_SCRIPT_URL = import.meta.env.VITE_CONTACT_SCRIPT_URL;

export function LeadForm({
  id = 'consult',
  eyebrow = 'Free consultation',
  title,
  points,
  serviceOptions,
  defaultService,
  section = 'lead-form',
  dark = false,
}) {
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [started, setStarted] = useState(false);

  const onFocus = () => {
    if (started) return;
    setStarted(true);
    track('form_start', { section, service: defaultService });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') || ''),
      phone: String(data.get('phone') || ''),
      email: String(data.get('email') || ''),
      company: String(data.get('company') || ''),
      service: String(data.get('service') || ''),
      message: String(data.get('message') || ''),
      page: typeof window !== 'undefined' ? window.location.pathname : '',
    };
    const intent = /audit/i.test(payload.service) ? 'ai-audit' : 'consultation';

    if (!CONTACT_SCRIPT_URL) {
      setStatus({
        type: 'error',
        message: 'The form is temporarily unavailable. Please call or email us.',
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      await fetch(CONTACT_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({
          name: payload.name,
          phone: payload.phone,
          email: payload.email,
          message: [
            payload.message,
            `Company: ${payload.company}`,
            `Service: ${payload.service}`,
            `Page: ${payload.page}`,
          ]
            .filter(Boolean)
            .join('\n'),
        }),
      });
      track('generate_lead', { service: payload.service, page: payload.page, intent });
      if (intent === 'ai-audit') track('ai_audit_request', { service: payload.service, page: payload.page });
      setStatus({ type: 'sent', message: 'Submitted. A JFKC specialist will reply.' });
      form.reset();
    } catch (error) {
      console.error('Lead form submission failed:', error);
      setStatus({ type: 'error', message: 'Not submitted. Please call or email us.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id={id} className={dark ? 'scroll-mt-24 bg-[#0B0B0C] text-white' : 'scroll-mt-24 bg-[#f6f7f9]'}>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          {dark ? (
            <div>
              <p className="text-sm font-semibold tracking-[0.16em] text-[#F97316]">{eyebrow.toUpperCase()}</p>
              <h2 className="mt-3 text-3xl font-semibold">{title}</h2>
            </div>
          ) : (
            <SectionIntro eyebrow={eyebrow} title={title} />
          )}
          <ul className={dark ? 'mt-6 space-y-2 text-sm text-white/80' : 'mt-6 space-y-2 text-sm text-[#1F2937]'}>
            {points.map((point) => (
              <li key={point} className="flex gap-2">
                <span className="mt-0.5 text-[#F97316]" aria-hidden="true">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className={dark ? 'mt-6 text-sm leading-relaxed text-white/70' : 'mt-6 text-sm leading-relaxed text-[#475569]'}>
            Prefer to talk? Call{' '}
            <a className={dark ? 'font-semibold text-white' : 'font-semibold text-[#0A0A12]'} href={`tel:${phones.indiaTel}`} onClick={() => track('phone_click', { tel: phones.indiaTel, section })}>
              {phones.indiaDisplay}
            </a>{' '}
            (India, WhatsApp) or{' '}
            <a className={dark ? 'font-semibold text-white' : 'font-semibold text-[#0A0A12]'} href={`tel:${phones.usTel}`} onClick={() => track('phone_click', { tel: phones.usTel, section })}>
              {phones.usDisplay}
            </a>
            , or email{' '}
            <a
              className={dark ? 'font-semibold text-white' : 'font-semibold text-[#0A0A12]'}
              href="mailto:project.manager@jfknowledge.com"
              onClick={() => track('email_click', { section })}
            >
              project.manager@jfknowledge.com
            </a>
            .
          </p>
        </div>
        <form
          onSubmit={onSubmit}
          onFocus={onFocus}
          className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6"
        >
          <p className="text-sm font-semibold text-[#0A0A12]">Ask about {defaultService}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium text-[#1F2937]">
              Name *
              <input required name="name" autoComplete="name" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5" />
            </label>
            <label className="text-sm font-medium text-[#1F2937]">
              Phone *
              <input required name="phone" type="tel" autoComplete="tel" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5" />
            </label>
            <label className="text-sm font-medium text-[#1F2937]">
              Work email *
              <input required name="email" type="email" autoComplete="email" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5" />
            </label>
            <label className="text-sm font-medium text-[#1F2937]">
              Company *
              <input required name="company" autoComplete="organization" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5" />
            </label>
          </div>
          <label className="mt-3 block text-sm font-medium text-[#1F2937]">
            Service or offer
            <select name="service" defaultValue={defaultService} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5">
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="mt-3 block text-sm font-medium text-[#1F2937]">
            What do you need? (optional)
            <textarea name="message" rows={3} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5" />
          </label>
          <Button type="submit" className="mt-4 w-full" trackEvent="talk_to_team_click" trackParams={{ section }}>
            {submitting ? 'Sending…' : 'Talk to our Team'}
          </Button>
          <p className="mt-3 text-xs text-[#475569]">
            Four fields are required. We reply within 1 business day.
          </p>
          {status ? (
            <p className={`mt-3 text-sm font-medium ${status.type === 'sent' ? 'text-green-700' : 'text-red-700'}`} role="status">
              {status.message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

export function FreeAiAudit({ title, text, points, section }) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div>
        <p className="text-xs font-semibold tracking-[0.18em] text-[#F97316] uppercase">Free offer · no obligation</p>
        <h2 className="mt-2 text-[1.7rem] leading-tight font-semibold tracking-tight text-[#0A0A12] sm:text-[2.125rem]">
          {title}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#475569]">{text}</p>
        <ul className="mt-5 space-y-2 text-sm text-[#1F2937]">
          {points.map((point) => (
            <li key={point} className="flex gap-2">
              <span className="text-[#F97316]" aria-hidden="true">✓</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-[#475569]">
          You receive a short report with opportunities and recommendations. No obligation to proceed.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            href="#consult"
            trackEvent="ai_audit_request"
            trackParams={{ section, label: title }}
          >
            Get my free AI audit
          </Button>
          <Button
            href="#consult"
            variant="dark"
            trackEvent="talk_to_specialist_click"
            trackParams={{ section }}
          >
            Talk to our Specialist
          </Button>
        </div>
      </div>
      <ToolGate tool="audit" />
    </section>
  );
}
