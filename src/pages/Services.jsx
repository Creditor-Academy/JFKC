import { Link } from 'react-router-dom';
import { services } from '../data/services';
import { serviceNavLabel, serviceOrder } from '../data/site';
import { resolveSlot } from '../data/sampleVideos';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { faqSchemaFromItems, videoObjectSchema } from '../data/schema';
import { ClickVideo, PosterStill } from '../components/media/VideoSlot';
import { Button, ClosingBand, CtaRow, FaqList, FreeAiAudit, LeadForm, SectionIntro } from '../components/site/Blocks';
import { PageHero } from '../components/site/PageHero';
import { homeFaqs } from '../data/serviceExtras';

const ordered = serviceOrder.map((slug) => services.find((item) => item.slug === slug)).filter(Boolean);
const formOptions = [...ordered.map((item) => serviceNavLabel(item)), 'Free AI Audit for your organisation'];

const Services = () => {
  return (
    <main className="bg-[#f6f7f9]">
      <SEO
        {...seo.services}
        jsonLd={[faqSchemaFromItems(homeFaqs), videoObjectSchema(resolveSlot('services.hero'))]}
      />
      <PageHero
        eyebrow="Our services"
        title={<>eLearning and Corporate <span className="text-[#F97316]">Training Services</span></>}
        lead="Pick a service to see how JFKC designs, delivers and scales learning, and supports the teams behind it."
        slot="services.hero"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        primary={{ label: 'Talk to our Specialist', event: 'talk_to_specialist_click', params: { section: 'services' } }}
        secondary={{ label: 'Talk to our Team', event: 'talk_to_team_click', params: { section: 'services' } }}
      />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionIntro eyebrow="Seven services" title="Built to support every learning and business need" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ordered.map((service, index) => (
            <article key={service.slug} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              <PosterStill slot={`services.card.${service.slug}`} />
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-bold text-[#F97316]">{String(index + 1).padStart(2, '0')}</p>
                <h2 className="mt-1 text-lg font-semibold text-[#0A0A12]">{serviceNavLabel(service)}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">{service.text}</p>
                <Link to={`/services/${service.slug}`} className="mt-3 text-sm font-semibold text-[#F97316]">View service</Link>
              </div>
            </article>
          ))}
          <article className="flex flex-col justify-between rounded-2xl bg-[#F97316] p-6 text-white">
            <div>
              <h2 className="text-2xl font-semibold">Not sure where to start?</h2>
              <p className="mt-2 text-sm text-white/90">Tell us your goal and we'll recommend the right service.</p>
            </div>
            <Button to="/contact#consult" variant="light" className="mt-6" trackEvent="cta_click" trackParams={{ label: 'Contact us', section: 'services-grid' }}>
              Contact us
            </Button>
          </article>
        </div>
        <CtaRow text="Not sure which service fits? Ask us." section="services-grid" />
      </section>
      <FreeAiAudit
        title="Free AI Audit for your organisation"
        text="A no-obligation review across our seven services: training and eLearning, recruitment, IT assets, bookkeeping, localisation and marketing."
        points={[
          'A look at how that area of your organisation works today',
          'Where AI tools could help, with human oversight',
          'What to prioritise first',
          'A short report with practical recommendations',
        ]}
        posterSlot="services.audit"
        section="services"
      />
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <SectionIntro eyebrow="Watch" title="Services overview video" text="Press play. The clip stays unloaded until you do." />
        <div className="mt-6 overflow-hidden rounded-[1.5rem] bg-[#0A0A12]">
          <ClickVideo slot="services.sample" />
          <p className="px-4 py-3 text-sm text-white/80">{resolveSlot('services.sample').title}</p>
        </div>
      </section>
      <LeadForm
        title="Tell us which service you need"
        points={['Free consultation', 'We will point you to one service', 'Or start with the free AI audit']}
        serviceOptions={formOptions}
        defaultService="eLearning / any service"
        section="services"
      />
      <FaqList items={homeFaqs} />
      <ClosingBand title="One partner. Seven ways to help." text="Learning, talent, IT, bookkeeping, language and marketing." section="services-close" />
    </main>
  );
};

export default Services;
