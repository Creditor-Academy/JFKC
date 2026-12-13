import { services } from '../data/services';
import { email, offices, phones, serviceNavLabel, serviceOrder } from '../data/site';
import { resolveSlot } from '../data/sampleVideos';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { videoObjectSchema } from '../data/schema';
import { ClickVideo } from '../components/media/VideoSlot';
import { LeadForm } from '../components/site/Blocks';
import { PageHero } from '../components/site/PageHero';
import { track } from '../lib/track';

const ordered = serviceOrder.map((slug) => services.find((item) => item.slug === slug)).filter(Boolean);
const formOptions = [...ordered.map((item) => serviceNavLabel(item)), 'Free AI Audit for your organisation', 'Careers'];

const Contact = () => (
  <main className="bg-[#f6f7f9]">
    <SEO {...seo.contact} jsonLd={videoObjectSchema(resolveSlot('contact.hero'))} />
    <PageHero
      eyebrow="Contact"
      title={<>Contact <span className="text-[#F97316]">JF Knowledge Centre</span></>}
      lead="Share a short brief. A specialist replies. This is not a call centre. India office hours are still to be confirmed."
      slot="contact.hero"
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      primary={{ label: 'Go to the form', href: '#consult', params: { label: 'Go to the form', section: 'contact' } }}
    />
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
      <article className="rounded-3xl bg-white p-6 ring-1 ring-slate-200">
        <h2 className="text-xl font-semibold text-[#0A0A12]">India</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">{offices.india.lines.join(', ')}</p>
        <p className="mt-2 text-sm text-[#475569]">{offices.india.hoursNote}</p>
        <a className="mt-3 inline-block text-sm font-semibold text-[#F97316]" href={offices.india.maps}>Open map</a>
      </article>
      <article className="rounded-3xl bg-white p-6 ring-1 ring-slate-200">
        <h2 className="text-xl font-semibold text-[#0A0A12]">United States</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">{offices.us.lines.join(', ')}</p>
        <p className="mt-2 text-sm text-[#475569]">{offices.us.hoursNote}</p>
        <a className="mt-3 inline-block text-sm font-semibold text-[#F97316]" href={offices.us.maps}>Open map</a>
      </article>
      <article className="rounded-3xl bg-white p-6 ring-1 ring-slate-200 lg:col-span-2">
        <h2 className="text-xl font-semibold text-[#0A0A12]">Talk to us</h2>
        <p className="mt-3 text-sm text-[#475569]">
          <a href={`tel:${phones.indiaTel}`} className="font-semibold text-[#0A0A12]" onClick={() => track('phone_click', { tel: phones.indiaTel, section: 'contact' })}>India & WhatsApp {phones.indiaDisplay}</a>
          {' · '}
          <a href={`tel:${phones.usTel}`} className="font-semibold text-[#0A0A12]" onClick={() => track('phone_click', { tel: phones.usTel, section: 'contact' })}>US {phones.usDisplay}</a>
          {' · '}
          <a href={`mailto:${email}`} className="font-semibold text-[#0A0A12]" onClick={() => track('email_click', { section: 'contact' })}>{email}</a>
        </p>
        <div className="mt-6 max-w-xl overflow-hidden rounded-2xl bg-[#0A0A12]">
          <ClickVideo slot="contact.sample" rounded="rounded-none" />
        </div>
      </article>
    </section>
    <LeadForm
      title="Send a brief"
      points={['Name, phone, email and company', 'Tell us the service', 'A specialist replies. [to confirm: reply time]']}
      serviceOptions={formOptions}
      defaultService="eLearning / any service"
      section="contact"
    />
  </main>
);

export default Contact;
