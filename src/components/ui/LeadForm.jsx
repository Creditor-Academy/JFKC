import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { EMAIL, PHONE_IN, PHONE_US, serviceLinks } from '../../data/site';
import { track } from '../../lib/track';
import Button from './Button';
import ConfirmNote from './ConfirmNote';
import Scene from './Scene';

const CONTACT_SCRIPT_URL = import.meta.env.VITE_CONTACT_SCRIPT_URL;

const LeadForm = ({
  source = 'page',
  serviceName = 'eLearning / any service',
  auditName = 'Free AI Audit for your organisation',
  heading,
  submitLabel = 'Talk to our Team',
  showServiceList = false,
}) => {
  const [offer, setOffer] = useState(serviceName);
  const [status, setStatus] = useState(null);
  const [pending, setPending] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const onPrefill = (event) => {
      const detail = event.detail || {};
      if (detail.offer) setOffer(detail.offer);
      if (detail.message) {
        const field = document.getElementById(`need-${source}`);
        if (field && !field.value) field.value = detail.message;
      }
      setStarted(true);
    };
    window.addEventListener('jf:prefill', onPrefill);
    return () => window.removeEventListener('jf:prefill', onPrefill);
  }, [source]);

  const markStart = () => {
    if (started) return;
    setStarted(true);
    track('form_start', { source, service: serviceName });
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
      service: String(data.get('service') || offer),
      message: String(data.get('message') || ''),
    };
    const message = [
      `Service: ${payload.service}`,
      payload.company ? `Company: ${payload.company}` : '',
      `Page: ${source}`,
      payload.message,
    ]
      .filter(Boolean)
      .join('\n');

    if (!CONTACT_SCRIPT_URL) {
      setStatus({
        type: 'error',
        message: 'The form is temporarily unavailable. Please call or email us.',
      });
      return;
    }

    setPending(true);
    setStatus(null);
    try {
      await fetch(CONTACT_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({
          name: payload.name,
          phone: payload.phone,
          email: payload.email,
          message,
          company: payload.company,
          service: payload.service,
        }),
      });
      track('form_submit', { source, service: payload.service });
      track('generate_lead', { source, service: payload.service });
      form.reset();
      setOffer(serviceName);
      setStatus({ type: 'sent', message: 'Submitted. A JFKC specialist will reply.' });
    } catch {
      setStatus({
        type: 'error',
        message: 'Not submitted. Please try again, or call or email us.',
      });
    } finally {
      setPending(false);
    }
  };

  const options = showServiceList
    ? [...serviceLinks.map((item) => item.name), auditName]
    : [serviceName, auditName];

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6" noValidate={false}>
      <h3 className="text-[17px] leading-6 font-semibold text-[#0A0A12]">{heading || `Enquire about ${serviceName}`}</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-medium text-[#1F2937]">
          Name *
          <input
            name="name"
            required
            autoComplete="name"
            onFocus={markStart}
            className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-base text-[#0A0A12] outline-none focus:border-[#F97316]"
          />
        </label>
        <label className="block text-sm font-medium text-[#1F2937]">
          Phone *
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            onFocus={markStart}
            className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-base text-[#0A0A12] outline-none focus:border-[#F97316]"
          />
        </label>
        <label className="block text-sm font-medium text-[#1F2937]">
          Work email *
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            onFocus={markStart}
            className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-base text-[#0A0A12] outline-none focus:border-[#F97316]"
          />
        </label>
        <label className="block text-sm font-medium text-[#1F2937]">
          Company
          <input
            name="company"
            autoComplete="organization"
            onFocus={markStart}
            className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-base text-[#0A0A12] outline-none focus:border-[#F97316]"
          />
        </label>
      </div>
      <label className="mt-3 block text-sm font-medium text-[#1F2937]">
        Service or offer
        <select
          name="service"
          value={offer}
          onChange={(event) => setOffer(event.target.value)}
          onFocus={markStart}
          className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-base text-[#0A0A12] outline-none focus:border-[#F97316]"
        >
          {options.map((option, index) => (
            <option key={option} value={option}>
              {index === options.length - 1 ? option : option}
            </option>
          ))}
        </select>
      </label>
      <label className="mt-3 block text-sm font-medium text-[#1F2937]">
        What do you need? (optional)
        <textarea
          id={`need-${source}`}
          name="message"
          rows={3}
          onFocus={markStart}
          className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-base text-[#0A0A12] outline-none focus:border-[#F97316]"
        />
      </label>
      <Button type="submit" className="mt-4 w-full" trackLabel={submitLabel} trackSection={source} trackEvent={submitLabel.includes('Specialist') ? 'talk_to_specialist_click' : 'talk_to_team_click'}>
        {pending ? 'Sending…' : `${submitLabel} →`}
      </Button>
      <p className="mt-3 text-xs leading-5 text-[#475569]">
        4 fields only · we reply within <ConfirmNote>[to confirm]</ConfirmNote>
        {' · '}
        <Link to="/privacy" className="font-semibold text-[#EA580C] hover:underline">
          Privacy Policy
        </Link>
      </p>
      {status ? (
        <p className={`mt-3 text-sm font-medium ${status.type === 'sent' ? 'text-emerald-700' : 'text-red-700'}`} role="status">
          {status.message}{' '}
          {status.type === 'error' ? (
            <a className="underline" href={`mailto:${EMAIL}`} onClick={() => track('email_click', { section: source })}>
              {EMAIL}
            </a>
          ) : null}
        </p>
      ) : null}
      <p className="sr-only">
        India {PHONE_IN.display}. US {PHONE_US.display}.
      </p>
    </form>
  );
};

export const ConsultSection = ({
  title,
  intro = 'Share a few details and our team gets back to you. No obligation.',
  checks,
  serviceName,
  auditName,
  source,
  submitLabel = 'Talk to our Specialist',
  showServiceList = false,
}) => (
  <section id="consult" className="scroll-mt-24 bg-[#FFF7ED] py-16 sm:py-20">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div>
        <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">Free consultation</p>
        <h2 className="mt-2 max-w-xl text-[1.7rem] leading-tight font-semibold tracking-[-0.02em] text-[#0A0A12] sm:text-[2.125rem] sm:leading-[2.625rem]">
          {title}
        </h2>
        <p className="mt-4 max-w-[40rem] text-[1.03125rem] leading-7 text-[#1F2937]">{intro}</p>
        <ul className="mt-5 space-y-2 text-[15px] text-[#1F2937]">
          {checks.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-0.5 text-[#F97316]" aria-hidden="true">✓</span>
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-md text-sm leading-6 text-[#475569]">
          Prefer to talk? Call{' '}
          <a href={`tel:${PHONE_IN.tel}`} className="font-semibold text-[#0A0A12]" onClick={() => track('phone_click', { tel: PHONE_IN.tel, section: source })}>
            {PHONE_IN.display}
          </a>{' '}
          (India, WhatsApp) or{' '}
          <a href={`tel:${PHONE_US.tel}`} className="font-semibold text-[#0A0A12]" onClick={() => track('phone_click', { tel: PHONE_US.tel, section: source })}>
            {PHONE_US.display}
          </a>{' '}
          (US), or email{' '}
          <a href={`mailto:${EMAIL}`} className="font-semibold text-[#EA580C]" onClick={() => track('email_click', { section: source })}>
            {EMAIL}
          </a>
          .
        </p>
        <figure className="mt-6 max-w-sm overflow-hidden rounded-2xl">
          <Scene variant="people" className="h-40" label="A JFKC specialist replies, not a call centre" />
          <figcaption className="bg-white px-4 py-3 text-sm font-medium text-[#1F2937]">
            A JFKC specialist replies, not a call centre
          </figcaption>
        </figure>
      </div>
      <LeadForm
        source={source}
        serviceName={serviceName}
        auditName={auditName}
        submitLabel={submitLabel}
        showServiceList={showServiceList}
      />
    </div>
  </section>
);

export default LeadForm;
