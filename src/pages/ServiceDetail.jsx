import { lazy, Suspense, useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getServiceBySlug, services } from '../data/services';
import { serviceExtras } from '../data/serviceExtras';
import { serviceNavLabel, serviceOrder } from '../data/site';
import SEO from '../components/SEO';
import { getServiceSeo } from '../data/seo';
import { faqSchemaFromItems, serviceSchema } from '../data/schema';
import { MockScreen } from '../components/visuals/MockScreen';
import { StockPhoto } from '../components/visuals/StockPhoto';
import { SERVICE_TOOL, ToolGate } from '../components/tools/ToolGate';
import { ClosingBand, CtaRow, FaqList, FreeAiAudit, LeadForm, SectionIntro } from '../components/site/Blocks';
import { PageHero, reassuranceChips } from '../components/site/PageHero';
import { HowWeUseAi } from '../components/ai/HowWeUseAi';
import { AiProcess } from '../components/ai/AiProcess';
import { SavingsEstimator } from '../components/ai/SavingsEstimator';
import { AssistantCard } from '../components/chat/AssistantCard';
import { getAssistant } from '../data/assistants';
import { usePageAssistant } from '../components/site/AssistantContext';
import { pillarBySlug } from '../data/pillars';

const BOOK_PHOTOS = ['books-meeting', 'books-team', 'books-review'];

function Frame({ slug, photo, title, kind, alt }) {
  if (slug === 'cpa-bookkeeping') {
    return <StockPhoto name={photo} alt={alt || `${title}. Professionals at work.`} sizes="(min-width: 1024px) 360px, 100vw" />;
  }
  return <MockScreen kind={kind} title={title} />;
}

const formOptions = [
  ...serviceOrder.map((slug) => serviceNavLabel(services.find((item) => item.slug === slug))),
  'Free AI Audit for your organisation',
];

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const extra = serviceExtras[slug];
  const assistant = getAssistant(slug);
  const { setPageAssistant } = usePageAssistant();
  useEffect(() => {
    setPageAssistant(assistant);
    return () => setPageAssistant(null);
  }, [assistant, setPageAssistant]);
  if (pillarBySlug[slug]) return <Navigate to={pillarBySlug[slug].to} replace />;
  if (!service || !extra) return <Navigate to="/services" replace />;

  const label = serviceNavLabel(service);
  const metadata = getServiceSeo(slug);
  const checklist = service.blocks[0];
  const aside = service.blocks.length > 2 ? service.blocks[1] : service.blocks[1];
  const why = service.blocks[2];
  const related = serviceOrder
    .filter((item) => item !== slug)
    .slice(0, 3)
    .map((item) => services.find((serviceItem) => serviceItem.slug === item));

  return (
    <main className="bg-[#f6f7f9]">
      <SEO
        {...metadata}
        breadcrumbLabel={label}
        jsonLd={[serviceSchema(service), faqSchemaFromItems(extra.faqs)]}
      />
      <PageHero
        eyebrow={label}
        title={service.headline}
        lead={slug === 'cpa-bookkeeping'
          ? `${service.lead} Do more with fewer manual hours: AI automation plus expert human review. Free consultation, no obligation.`
          : `${service.lead} Free consultation, no obligation.`}
        visual={slug === 'cpa-bookkeeping' ? (
          <StockPhoto
            name="books-meeting"
            priority
            overlay
            alt="Professionals reviewing figures around a meeting table"
            className="rounded-[1.4rem] shadow-2xl ring-1 ring-white/10"
            sizes="(min-width: 1024px) 560px, 100vw"
          />
        ) : undefined}
        slot={`service.${slug}.hero`}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label },
        ]}
        primary={{ label: 'Talk to our Specialist', event: 'talk_to_specialist_click', params: { section: slug } }}
        secondary={{ label: 'Talk to our Team', event: 'talk_to_team_click', params: { section: slug } }}
        chips={reassuranceChips}
      />

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionIntro eyebrow="Overview" title={extra.overviewTitle} />
          <div className="mt-4 space-y-4 text-base leading-relaxed text-[#475569]">
            {service.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {extra.overviewExtra ? <p>{extra.overviewExtra}</p> : null}
          </div>
          <CtaRow text="Want to know if this fits your team?" label="Talk to our Specialist" section={slug} />
        </div>
        <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-sm ring-1 ring-slate-200">
          <Frame slug={slug} photo="books-team" title={label} kind="course" alt="Colleagues in an office holding folders" />
        </div>
      </section>

      <HowWeUseAi slug={slug} />

      {slug === 'cpa-bookkeeping' ? (
        <>
          <AiProcess />
          <Suspense fallback={<div className="mx-auto min-h-[52rem] max-w-7xl px-4" role="status"><span className="sr-only">Loading the sample demo</span></div>}>
            <BookkeepingDemo />
          </Suspense>
          <SavingsEstimator />
          <AssistantCard assistant={assistant} />
        </>
      ) : null}

      <section className="bg-[#FFF7ED]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionIntro eyebrow="Try it yourself" title="A tool for this service" text="It runs in your browser. The result is guidance from the published service, not a quote." />
          <div className="mt-6">
            <ToolGate tool={SERVICE_TOOL[slug]} />
          </div>
          <CtaRow text="Want this scoped for your team?" label="Talk to our Team" section={`${slug}-tool`} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionIntro eyebrow="Key capabilities" title="What this service covers" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {extra.capabilities.map(([title, text], index) => (
            <article key={title} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              <Frame slug={slug} photo={BOOK_PHOTOS[index % BOOK_PHOTOS.length]} title={title} kind={index % 2 === 0 ? 'dashboard' : 'course'} />
              <div className="p-4">
                <h3 className="font-semibold text-[#0A0A12]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{text}</p>
              </div>
            </article>
          ))}
        </div>
        <CtaRow text="Not sure which option you need? We'll recommend one." label="Talk to our Specialist" section={`${slug}-capabilities`} />
      </section>

      <section className="bg-[#FFF7ED]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionIntro eyebrow="Simple process" title="How it works" />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {extra.process.map(([title, text], index) => (
              <li key={title} className="overflow-hidden rounded-2xl bg-white ring-1 ring-orange-100">
                <Frame slug={slug} photo={BOOK_PHOTOS[index % BOOK_PHOTOS.length]} title={title} kind="portal" />
                <div className="p-4">
                  <p className="text-xs font-bold text-[#F97316]">{String(index + 1).padStart(2, '0')}</p>
                  <h3 className="mt-1 font-semibold text-[#0A0A12]">{title}</h3>
                  <p className="mt-1 text-sm text-[#475569]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <CtaRow text="Step 1 takes a short conversation." label="Start with the short form" section={`${slug}-process`} />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-3xl bg-white p-6 ring-1 ring-slate-200">
          <h2 className="text-2xl font-semibold text-[#0A0A12]">{checklist.title}</h2>
          <ul className="mt-4 space-y-2 text-sm text-[#1F2937]">
            {checklist.items.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-[#F97316]" aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 overflow-hidden rounded-2xl">
            <Frame slug={slug} photo="books-meeting" title={checklist.title} kind="books" />
          </div>
        </div>
        {aside ? (
          <div className="rounded-3xl bg-[#F97316] p-6 text-white">
            <h2 className="text-2xl font-semibold">{aside.title}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {aside.items.map((item) => (
                <li key={item} className="rounded-full bg-white/15 px-3 py-1.5 text-sm">{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {why ? (
        <section className="bg-[#0A0A12] text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#FB923C] uppercase">Why JFKC</p>
              <h2 className="mt-2 text-3xl font-semibold">{why.title}</h2>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                {why.items.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <Frame slug={slug} photo="books-review" title={why.title} kind="people" alt="Two colleagues reviewing notes together" />
            </div>
          </div>
        </section>
      ) : null}

      <FreeAiAudit
        title={extra.auditTitle}
        text="A no-obligation review of this service, and where it could help. A specialist reads the request. This is not a call centre."
        points={extra.auditPoints}
        posterSlot={`service.${slug}.audit`}
        section={slug}
      />
      <LeadForm
        title={extra.formTitle || service.closing}
        points={[
          'Free, no-obligation consultation',
          'A JFKC specialist, not a call centre',
          `This enquiry is tagged as ${label}`,
          'Or request the free AI audit for this service',
        ]}
        serviceOptions={formOptions}
        defaultService={label}
        section={slug}
      />
      <FaqList heading={`${label}: Frequently Asked Questions`} items={extra.faqs} />

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <SectionIntro eyebrow="More services" title="Other ways we can help" />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <Link key={item.slug} to={`/services/${item.slug}`} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
              <MockScreen kind="course" title={serviceNavLabel(item)} />
              <div className="p-4">
                <h3 className="font-semibold text-[#0A0A12]">{serviceNavLabel(item)}</h3>
                <p className="mt-2 text-sm text-[#475569]">{item.text}</p>
                <p className="mt-3 text-sm font-semibold text-[#F97316]">View service</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <ClosingBand title={service.closing} text="Tell us what you need and we will help you choose the right path." section={slug} />
    </main>
  );
};

export default ServiceDetail;
