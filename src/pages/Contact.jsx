import { contactServiceLabels, offices } from '../data/site';
import { contactPageSchema } from '../data/schema';
import SEO from '../components/SEO';
import { LeadForm } from '../components/site/Blocks';
import { DarkHero } from '../components/site/DarkPage';

const formOptions = [...contactServiceLabels, 'Free AI audit for your organization', 'Careers'];

export default function Contact() {
  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO
        title="Contact JF Knowledge Centre (JFKC) | Free Consultation"
        description="Contact JF Knowledge Centre: send a short brief and we reply within 1 business day. India and US office hours are listed. Book a free consultation."
        path="/contact"
        jsonLd={contactPageSchema("Contact JF Knowledge Centre: send a short brief and we reply within 1 business day. India and US office hours are listed. Book a free consultation.")}
        breadcrumbLabel="Contact"
      />
      <DarkHero
        eyebrow="CONTACT"
        title="Talk with JFKC"
        lead="Share a short brief. We reply within 1 business day. This is not a call center."
        image="/photos/staff-desk-1280.webp"
        imageAlt="A person working at a desk"
      >
        <a href="#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Go to the form</a>
      </DarkHero>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:px-6 sm:grid-cols-2">
        {[offices.india, offices.us].map((office) => (
          <article key={office.label} className="rounded-2xl border border-white/10 bg-[#111] p-5">
            <h2 className="text-lg font-semibold">{office.label}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{office.lines.join(', ')}</p>
            <p className="mt-2 text-sm text-white/70">{office.hoursNote}</p>
          </article>
        ))}
      </section>
      <LeadForm
        dark
        title="Send a brief"
        points={['Name, phone, email, and company', 'Tell us the service', 'We reply within 1 business day.']}
        serviceOptions={formOptions}
        defaultService="eLearning / any service"
        section="contact"
      />
    </main>
  );
}
