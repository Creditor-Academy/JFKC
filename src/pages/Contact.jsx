import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Button from '../components/ui/Button';
import LeadForm from '../components/ui/LeadForm';
import { ADDRESS_IN, ADDRESS_US, EMAIL, PHONE_IN, PHONE_US } from '../data/site';
import { seo } from '../data/seo';
import { contactPageSchema } from '../data/schema';
import { track } from '../lib/track';

const offices = [
  {
    key: 'india',
    kicker: 'India office',
    title: ADDRESS_IN.label,
    lines: ADDRESS_IN.lines,
    phone: PHONE_IN,
    phoneLabel: 'Phone & WhatsApp',
    hours: ADDRESS_IN.hours,
    mapTitle: 'Map of the JFKC office in Jasola, New Delhi',
  },
  {
    key: 'usa',
    kicker: 'USA office',
    title: ADDRESS_US.label,
    lines: ADDRESS_US.lines,
    phone: PHONE_US,
    phoneLabel: 'Phone (US / international)',
    hours: ADDRESS_US.hours,
    mapQuery: 'Pioneer Building, 600 1st Ave, Seattle, WA 98104',
    mapUrl:
      'https://www.google.com/maps/place/Pioneer+Building,+Seattle,+WA+98104,+USA/@47.6022094,-122.3333874,3a,75y,90t/data=!3m7!1e2!3m5!1sCIHM0ogKEICAgIC0xcaLCw!2e10!3e12!7i4032!8i2268!4m11!1m2!2m1!1spioneering+building!3m7!1s0x54906abaa4095833:0xc2ed0bb3a3cf4b34!8m2!3d47.6022094!4d-122.3333874!10e5!15sChNwaW9uZWVyaW5nIGJ1aWxkaW5nkgERY29tcG91bmRfYnVpbGRpbmfgAQA!16s%2Fg%2F11q2ngl2k7?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
    mapTitle: 'Map of the JFKC office at 600 1st Ave, Seattle',
  },
];

const mapSrc = (query) => `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;
const mapHref = (query) => `https://maps.google.com/?q=${encodeURIComponent(query)}`;

const Contact = () => (
  <main className="bg-white">
    <SEO {...seo.contact} jsonLd={contactPageSchema} />
    <section className="bg-[#0A0A12] pt-24 pb-16 text-white sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-white/70">
          <Link to="/" className="hover:text-white">Home</Link> · Contact
        </nav>
        <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#FDBA74] uppercase">Contact us for partnering</p>
        <h1 className="mt-3 max-w-3xl text-[2rem] leading-[1.15] font-medium sm:text-[2.7rem] lg:text-[3.125rem] lg:leading-[3.5625rem]">
          Contact JF Knowledge Centre
        </h1>
        <p className="mt-4 max-w-2xl text-[1.03125rem] leading-7 text-white/80">
          Whether you represent a company or an educational institution, we’re eager to work with you.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href="#consult" trackLabel="Send a message" trackSection="contact">Send a message →</Button>
          <a href={`tel:${PHONE_IN.tel}`} className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-4 text-sm font-semibold" onClick={() => track('phone_click', { tel: PHONE_IN.tel, section: 'contact' })}>
            Call India {PHONE_IN.display}
          </a>
          <a href={`tel:${PHONE_US.tel}`} className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-4 text-sm font-semibold" onClick={() => track('phone_click', { tel: PHONE_US.tel, section: 'contact' })}>
            Call US {PHONE_US.display}
          </a>
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-[1.7rem] font-semibold text-[#0A0A12] sm:text-[2.125rem]">Let’s build something together</h2>
        <p className="mt-3 max-w-3xl text-[1.03125rem] leading-7">
          Tell us how partnering with JFKC can improve your training or educational offering, and we’ll work with you on a tailored solution.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {offices.map((office) => (
            <article key={office.key} className="rounded-3xl border border-[#E2E8F0] p-5">
              <p className="text-xs font-bold tracking-[0.16em] text-[#F97316] uppercase">{office.kicker}</p>
              <h3 className="mt-2 text-lg font-semibold">{office.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#475569]">{office.lines}</p>
              <p className="mt-3 text-sm">
                {office.phoneLabel}:{' '}
                <a href={`tel:${office.phone.tel}`} className="font-semibold" onClick={() => track('phone_click', { tel: office.phone.tel, section: 'contact' })}>
                  {office.phone.display}
                </a>
              </p>
              <p className="mt-1 text-sm">
                <a href={`mailto:${EMAIL}`} className="font-semibold text-[#EA580C]" onClick={() => track('email_click', { section: 'contact' })}>{EMAIL}</a>
              </p>
              <p className="mt-2 text-sm text-[#475569]">
                Hours: {office.hours}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="consult" className="scroll-mt-24 bg-[#FFF7ED] py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <h2 className="text-[1.7rem] font-semibold text-[#0A0A12] sm:text-[2.125rem]">Tell us about your project</h2>
          <p className="mt-3 text-sm leading-6 text-[#475569]">
            We reply within 24 hours. See our <Link to="/privacy" className="font-semibold text-[#EA580C]">Privacy Policy</Link>.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <a href={`https://wa.me/${PHONE_IN.whatsapp}`} className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#16A34A] px-4 text-sm font-semibold text-white" onClick={() => track('whatsapp_click', { section: 'contact' })}>
              WhatsApp {PHONE_IN.display}
            </a>
            <a href={`tel:${PHONE_US.tel}`} className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#0A0A12] px-4 text-sm font-semibold text-white" onClick={() => track('phone_click', { tel: PHONE_US.tel, section: 'contact' })}>
              Call {PHONE_US.display}
            </a>
          </div>
        </div>
        <LeadForm
          source="contact"
          serviceName="eLearning / any service"
          auditName="Free AI Audit for your organisation"
          heading="Tell us about your project"
          submitLabel="Book a free consultation"
          showServiceList
        />
      </div>
    </section>

    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-[1.7rem] font-semibold sm:text-[2.125rem]">Find us</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[#475569]">Each office has its own map. The pin is a search for the street address.</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {offices.map((office) => (
            <article key={office.key} className="overflow-hidden rounded-3xl border border-[#E2E8F0]">
              <iframe
                title={office.mapTitle}
                src={mapSrc(office.mapQuery || office.lines)}
                className="h-56 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="p-4">
                <h3 className="font-semibold">{office.key === 'india' ? 'Visit our New Delhi office' : 'Visit our Seattle office'}</h3>
                <p className="mt-1 text-sm text-[#475569]">{office.lines}</p>
                <a
                  href={office.mapUrl || mapHref(office.lines)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-[#EA580C]"
                  onClick={() => track('map_click', { office: office.key })}
                >
                  Open in Google Maps →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default Contact;
