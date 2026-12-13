import { services } from '../../data/services';
import { resolveSlot } from '../../data/sampleVideos';
import { serviceNavLabel, serviceOrder } from '../../data/site';
import { seo } from '../../data/seo';
import { faqSchemaFromItems, videoObjectSchema } from '../../data/schema';
import SEO from '../SEO';
import { ClickVideo, PosterStill } from '../media/VideoSlot';
import { ClosingBand, CtaRow, FaqList, FreeAiAudit, LeadForm, SectionIntro } from './Blocks';
import { PageHero, reassuranceChips } from './PageHero';

const formOptions = [
  ...serviceOrder.map((slug) => serviceNavLabel(services.find((item) => item.slug === slug))),
  'Free AI Audit for your organisation',
];

export default function OfferingPage({
  seoKey,
  eyebrow,
  title,
  lead,
  topics,
  auditTitle,
  auditText,
  faqs,
}) {
  const sample = resolveSlot(`${seoKey}.sample`);
  return (
    <main className="bg-[#f6f7f9]">
      <SEO
        {...seo[seoKey]}
        jsonLd={[faqSchemaFromItems(faqs), videoObjectSchema(resolveSlot(`${seoKey}.hero`))]}
      />
      <PageHero
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        slot={`${seoKey}.hero`}
        crumbs={[{ label: 'Home', to: '/' }, { label: eyebrow }]}
        primary={{ label: 'Talk to our Specialist', event: 'talk_to_specialist_click', params: { section: seoKey } }}
        secondary={{ label: 'Talk to our Team', event: 'talk_to_team_click', params: { section: seoKey } }}
        chips={reassuranceChips}
      />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionIntro eyebrow="What we build" title="Formats on this page" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic, index) => (
            <article key={topic.name} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              <PosterStill slot={`${seoKey}.topic.${index}`} />
              <div className="p-4">
                <h2 className="text-lg font-semibold text-[#0A0A12]">{topic.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{topic.text}</p>
                {topic.href ? (
                  <a href={topic.href} className="mt-3 inline-block text-sm font-semibold text-[#F97316]" target="_blank" rel="noreferrer">
                    {topic.linkLabel}
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
        <CtaRow text="Want a recommendation for your learners?" label="Get a recommendation" section={seoKey} />
      </section>
      <section className="bg-[#FFF7ED]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionIntro eyebrow="Watch · sample" title="See a sample" text={`${sample.title}. ${sample.description}`} />
          <div className="mt-6 overflow-hidden rounded-[1.5rem] bg-[#0A0A12]">
            <ClickVideo slot={`${seoKey}.sample`} rounded="rounded-none" />
          </div>
        </div>
      </section>
      <FreeAiAudit
        title={auditTitle}
        text={auditText}
        points={[
          'How this kind of learning is handled today',
          'Where a different format would help',
          'What to pilot first',
          'A short written recommendation',
        ]}
        posterSlot={`${seoKey}.sample`}
        section={seoKey}
      />
      <LeadForm
        title="Tell us about the programme"
        points={['Free consultation', 'A format recommendation', 'Or the free AI audit']}
        serviceOptions={formOptions}
        defaultService={eyebrow}
        section={seoKey}
      />
      <FaqList heading={`${eyebrow}: Frequently Asked Questions`} items={faqs} />
      <ClosingBand title="Build the format your learners will finish" text="Tell us the audience and the outcome. We will recommend a way to deliver it." section={seoKey} />
    </main>
  );
}
