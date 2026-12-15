import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import AiAudit from '../components/ui/AiAudit';
import Button from '../components/ui/Button';
import ClosingBand from '../components/ui/ClosingBand';
import CtaBand from '../components/ui/CtaBand';
import VideoSlot from '../components/ui/VideoSlot';
import servicesHeroImg from '../assets/pillar/built_for_learning.webp';
import { ConsultSection } from '../components/ui/LeadForm';
import { seo } from '../data/seo';
import { collectionSchema } from '../data/schema';
import { serviceLinks } from '../data/site';

const Services = () => (
  <main className="bg-white">
    <SEO {...seo.services} jsonLd={collectionSchema('eLearning and Corporate Training Services', '/services', serviceLinks)} />
    <section className="relative overflow-hidden bg-[#0A0A12] pt-24 pb-16 text-white sm:pt-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(249,115,22,0.28),transparent_40%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-white/70">
            <Link to="/" className="hover:text-white">Home</Link>
            <span> · </span>
            <span className="text-white">Services</span>
          </nav>
          <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#FDBA74] uppercase">Our services</p>
          <h1 className="mt-3 max-w-xl text-[2rem] leading-[1.15] font-medium sm:text-[2.7rem] lg:text-[3.125rem] lg:leading-[3.5625rem]">
            eLearning and Corporate Training Services
          </h1>
          <p className="mt-4 max-w-xl text-[1.03125rem] leading-7 text-white/80">
            Pick a service to see how JFKC designs, delivers and scales learning, and supports the teams behind it.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="#consult" trackLabel="Talk to our Specialist" trackSection="services" trackEvent="talk_to_specialist_click">Talk to our Specialist →</Button>
            <Button href="#consult" variant="ghost" trackLabel="Talk to our Team" trackSection="services" trackEvent="talk_to_team_click">Talk to our Team</Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl ring-1 ring-white/10">
          <img
            src={servicesHeroImg}
            alt="JFKC services overview"
            className="h-64 w-full object-cover"
            width={640}
            height={360}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">Seven services</p>
        <h2 className="mt-2 max-w-3xl text-[1.7rem] font-semibold text-[#0A0A12] sm:text-[2.125rem] sm:leading-[2.625rem]">
          Built to support every learning and business need
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {serviceLinks.map((item, index) => (
            <Link key={item.slug} to={`/services/${item.slug}`} className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-shadow hover:shadow-md">
              <div className="h-36 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  width={400}
                  height={240}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-bold text-[#F97316]">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 text-[17px] font-semibold text-[#0A0A12]">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#475569]">{item.blurb}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-[#EA580C]">View service →</span>
              </div>
            </Link>
          ))}
          <Link to="/contact" className="flex flex-col justify-between rounded-2xl bg-[#F97316] p-5 text-white">
            <div>
              <h3 className="text-xl font-semibold">Not sure where to start?</h3>
              <p className="mt-2 text-sm leading-6">Tell us your goal and we’ll recommend the right service.</p>
            </div>
            <span className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-[#0A0A12]">Contact us →</span>
          </Link>
        </div>
        <div className="mt-8">
          <CtaBand text="Not sure which service fits? Ask us." action="Book a free consultation" section="services" />
        </div>
      </div>
    </section>

    <AiAudit
      title="Free AI Audit for your organisation"
      lead="A no-obligation review across our seven services: training and eLearning, recruitment, IT assets, bookkeeping, localisation and marketing. Tell us which area to start with."
      checks={[
        'A look at how that area of your organisation works today',
        'Where AI tools could help, with human oversight',
        'What to prioritise first',
        'A short report with AI opportunities and practical recommendations',
      ]}
      auditName="Free AI Audit for your organisation"
      source="services"
    />
    <VideoSlot
      eyebrow="Overview"
      heading="Services overview video"
      title="What JFKC can do for you (60 s)"
      note="One short clip per service (7 × 8 s) with a title card for each, then a call-to-action to contact the team."
      section="services"
    />
    <ConsultSection
      title="Get a free consultation"
      checks={['Free, no-obligation consultation', 'Recommendation across all 7 services', 'Reply from a JFKC specialist', 'Or request a Free AI Audit for your organisation']}
      serviceName="eLearning / any service"
      auditName="Free AI Audit for your organisation"
      source="services"
      submitLabel="Talk to our Team"
      showServiceList
    />
    <ClosingBand title="Seeking agile learning solutions for your business?" primary="Talk to our Team" />
  </main>
);

export default Services;
