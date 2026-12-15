import { Link } from 'react-router-dom';
import {
  consultChecks,
  proofPoints,
  salesSteps,
  serviceLinks,
} from '../data/site';
import { prefillConsult } from '../lib/track';
import AiAudit from './ui/AiAudit';
import Button from './ui/Button';
import ClosingBand from './ui/ClosingBand';
import ConfirmNote from './ui/ConfirmNote';
import CtaBand from './ui/CtaBand';
import FaqList from './ui/FaqList';
import { ConsultSection } from './ui/LeadForm';
import VideoSlot from './ui/VideoSlot';
import overviewCourseImg from '../assets/pillar/goal_aligned_learning.webp';
import overviewChartImg from '../assets/pillar/impact_that_lasts.webp';

const Crumbs = ({ name }) => (
  <nav aria-label="Breadcrumb" className="text-xs text-white/70">
    <Link to="/" className="hover:text-white">Home</Link>
    <span aria-hidden="true"> · </span>
    <Link to="/services" className="hover:text-white">Services</Link>
    <span aria-hidden="true"> · </span>
    <span className="text-white">{name}</span>
  </nav>
);

const Cards = ({ items }) => (
  <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((item, index) => (
      <article key={item.title} className="rounded-2xl border border-[#E2E8F0] border-t-2 border-t-[#F97316] bg-white p-5">
        <p className="text-xs font-bold text-[#F97316]">{String(index + 1).padStart(2, '0')}</p>
        <h3 className="mt-1.5 text-[17px] leading-6 font-semibold text-[#0A0A12]">{item.title}</h3>
        <p className="mt-2 text-sm leading-6 text-[#475569]">{item.text}</p>
      </article>
    ))}
  </div>
);

const ServicePage = ({ page }) => {
  const steps = page.steps || salesSteps;
  const currentService = serviceLinks.find((item) => item.slug === page.slug);
  const heroImage = currentService?.image || overviewCourseImg;
  const overviewImage = page.scene === 'chart' ? overviewChartImg : overviewCourseImg;
  const related = (page.related || [])
    .map((slug) => serviceLinks.find((item) => item.slug === slug))
    .filter(Boolean);

  return (
    <main className="bg-white font-[family-name:var(--font-display)] text-[#1F2937]">
      <section className="relative overflow-hidden bg-[#0A0A12] pt-24 pb-12 text-white sm:pt-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.28),transparent_42%)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <Crumbs name={page.name} />
            <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#FDBA74] uppercase">{page.eyebrow}</p>
            <h1 className="mt-3 max-w-xl text-[2rem] leading-[1.15] font-medium tracking-[-0.03em] sm:text-[2.6rem] lg:text-[3.125rem] lg:leading-[3.5625rem]">
              {page.h1}
            </h1>
            <p className="mt-4 max-w-xl text-[1.03125rem] leading-7 text-white/80">{page.hero}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href="#consult" trackLabel="Talk to our Specialist" trackSection={page.slug} trackEvent="talk_to_specialist_click">
                Talk to our Specialist →
              </Button>
              <Button href="#consult" variant="ghost" trackLabel="Talk to our Team" trackSection={page.slug} trackEvent="talk_to_team_click">
                Talk to our Team
              </Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl ring-1 ring-white/10">
            <img
              src={heroImage}
              alt={page.imageAlt || page.name}
              className="h-64 w-full object-cover sm:h-72"
              width={640}
              height={360}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
        <ul className="relative mx-auto mt-8 flex max-w-7xl flex-wrap gap-2 px-4 text-xs sm:px-6 lg:px-8">
          {['Free consultation', 'One accountable partner', '+91 98182 38969', '+1 (425) 400-9246'].map((item) => (
            <li key={item} className="rounded-full bg-white/10 px-3 py-1.5">{item}</li>
          ))}
          <li className="rounded-full bg-white/10 px-3 py-1.5">
            Reply within 24 hours
          </li>
        </ul>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">Overview</p>
            <h2 className="mt-2 text-[1.7rem] leading-tight font-semibold tracking-[-0.02em] text-[#0A0A12] sm:text-[2.125rem] sm:leading-[2.625rem]">
              {page.overviewTitle}
            </h2>
            {page.overview.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-[46rem] text-[1.03125rem] leading-7">{paragraph}</p>
            ))}
          </div>
          <div className="overflow-hidden rounded-3xl border border-[#E2E8F0]">
            <img
              src={overviewImage}
              alt={page.overviewAlt || page.imageAlt || page.overviewTitle}
              className="h-64 w-full object-cover"
              width={640}
              height={360}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <CtaBand text="Want to know if this fits your team?" action="Talk to our Specialist" section={page.slug} />
        </div>
      </section>

      <VideoSlot title={page.sampleTitle} note={page.sampleNote} section={page.slug} />

      <section className="bg-[#FAFAF9] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">Key capabilities</p>
          <h2 className="mt-2 text-[1.7rem] leading-tight font-semibold text-[#0A0A12] sm:text-[2.125rem] sm:leading-[2.625rem]">
            What this service covers
          </h2>
          <Cards items={page.capabilities} />
          <div className="mt-8">
            <CtaBand text="Not sure which option you need? We'll recommend one." action="Talk to our Specialist" section={page.slug} />
          </div>
        </div>
      </section>

      <section className="bg-[#FFF7ED] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">Simple process</p>
          <h2 className="mt-2 text-[1.7rem] leading-tight font-semibold text-[#0A0A12] sm:text-[2.125rem] sm:leading-[2.625rem]">How it works</h2>
          <ol className={`mt-8 grid gap-4 sm:grid-cols-2 ${steps.length > 4 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl bg-white p-4 ring-1 ring-[#FFEDD5]">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F97316] text-sm font-bold text-white">{index + 1}</span>
                <h3 className="mt-3 text-[17px] leading-6 font-semibold text-[#0A0A12]">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#475569]">
                  {step.text} {step.confirm ? <ConfirmNote>{step.confirm}</ConfirmNote> : null}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <CtaBand text={page.stepNote || 'Step 1 takes two minutes.'} action={page.stepAction || 'Start with the short form'} section={page.slug} />
          </div>
        </div>
      </section>

      {page.aside ? (
        <section className="py-16">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
            <div>
              <h2 className="text-[1.7rem] leading-tight font-semibold text-[#0A0A12] sm:text-[2.125rem]">{page.aside.title}</h2>
              <ul className="mt-4 space-y-2 text-[15px] leading-6">
                {page.aside.items.map((item) => (
                  <li key={item} className="flex gap-2"><span className="text-[#F97316]">✓</span>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-[#F97316] p-6 text-white">
              <h3 className="text-lg font-semibold">{page.aside.panelTitle}</h3>
              {page.aside.panelNote ? <p className="mt-2 text-sm"><ConfirmNote>{page.aside.panelNote}</ConfirmNote></p> : null}
              <ul className="mt-4 flex flex-wrap gap-2">
                {page.aside.panel.map((item) => (
                  <li key={item} className="rounded-full bg-white/15 px-3 py-1.5 text-sm">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <section className="pb-8">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {proofPoints.map((item) => (
            <article key={item.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
              <h3 className="text-[15px] font-semibold text-[#0A0A12]">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-[#475569]">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {page.why ? (
        <section className="bg-[#0A0A12] py-14 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold tracking-[0.18em] text-[#FDBA74] uppercase">Why JFKC</p>
            <h2 className="mt-2 text-[1.7rem] font-semibold sm:text-[2.125rem]">{page.why.title}</h2>
            <ul className="mt-4 max-w-2xl space-y-2 text-[15px] text-white/85">
              {page.why.items.map((item) => (
                <li key={item} className="flex gap-2"><span className="text-[#F97316]">✓</span>{item}</li>
              ))}
            </ul>
            <div className="mt-6">
              <CtaBand text={page.why.bar} action="Talk to our Team" section={page.slug} tone="dark" />
            </div>
          </div>
        </section>
      ) : null}

      <AiAudit
        title={page.auditTitle}
        lead={page.auditLead}
        checks={page.auditChecks}
        auditName={page.auditName}
        source={page.slug}
      />

      <ConsultSection
        title={page.consultTitle}
        checks={consultChecks}
        serviceName={page.name}
        auditName={page.auditName}
        source={page.slug}
      />

      <FaqList title={page.faqTitle} items={page.faqs} />

      {page.magnet ? (
        <section className="bg-white pb-12">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-3xl bg-[#0A0A12] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:mx-8">
            <div>
              <h3 className="text-lg font-semibold">{page.magnet.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
                {page.magnet.text}
              </p>
            </div>
            <Button
              href="#consult"
              trackLabel="Get it free"
              trackSection={page.slug}
              onClick={() => prefillConsult({ message: `Please send: ${page.magnet.title}.` })}
            >
              Get it free →
            </Button>
          </div>
        </section>
      ) : null}

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">More services</p>
          <h2 className="mt-2 text-[1.7rem] font-semibold text-[#0A0A12] sm:text-[2.125rem]">Other ways we can help</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} to={`/services/${item.slug}`} className="rounded-2xl border border-[#E2E8F0] p-4 hover:border-[#FDBA74]">
                <h3 className="text-[17px] font-semibold text-[#0A0A12]">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#475569]">{item.blurb}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-[#EA580C]">View service →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand title={page.consultTitle} />
    </main>
  );
};

export default ServicePage;
