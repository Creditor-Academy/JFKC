import { Link, Navigate, useParams } from 'react-router-dom';
import { getIndustryBySlug } from '../data/industries';
import { getIndustryContent } from '../data/industryContent';
import { portfolioItems } from '../data/portfolio';
import { faqSchemaFromItems } from '../data/schema';
import SEO from '../components/SEO';
import { getIndustrySeo } from '../data/seo';
import { DarkCta, DarkHero, TextLinkList } from '../components/site/DarkPage';

const RELATED = [
  { to: '/elearning-digital-innovation', label: 'E-learning development and content creation' },
  { to: '/elearning-portfolio', label: 'Open the e-learning samples' },
  {
    to: '/blog/custom-e-learning-vs-off-the-shelf-training',
    label: 'Custom E-Learning vs. Off-the-Shelf Training: Which Is Right for Your Business?',
  },
];

function PointList({ title, items }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#111] p-5">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/70">
        {items.map((item) => (
          <li key={item} className="grid grid-cols-[0.5rem_1fr] gap-3">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#F97316]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function IndustryDetail() {
  const { slug } = useParams();
  const industry = getIndustryBySlug(slug);
  if (!industry) return <Navigate to="/elearning-portfolio" replace />;
  const metadata = getIndustrySeo(slug);
  const content = getIndustryContent(slug);
  const sample = content?.sample ? portfolioItems.find((item) => item.title === content.sample) : null;

  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO
        {...metadata}
        breadcrumbLabel={industry.name}
        jsonLd={content ? faqSchemaFromItems(content.faqs) : undefined}
      />
      <DarkHero
        eyebrow={industry.name.toUpperCase()}
        title={industry.h1}
        lead={industry.short}
        image={`/photos/${content?.photo || 'work-learn'}-1280.webp`}
        imageAlt={content?.photoAlt || 'A designer working at a large monitor'}
      >
        <Link to="/elearning-portfolio" className="mt-6 inline-flex text-sm font-semibold text-[#F97316]">Back to portfolio</Link>
      </DarkHero>

      {content ? (
        <>
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <h2 className="max-w-3xl text-3xl font-semibold">{content.heading}</h2>
            <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-white/70">
              {content.intro.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <PointList title={content.topicsTitle} items={content.topics} />
              <PointList title={content.formatsTitle} items={content.formats} />
            </div>
            {content.note ? (
              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/60">{content.note}</p>
            ) : null}
          </section>

          {sample ? (
            <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
              <div className="grid items-center gap-6 rounded-2xl border border-white/10 bg-[#111] p-5 md:grid-cols-[18rem_1fr]">
                <img
                  src={sample.thumbnail}
                  alt={`Opening screen of the sample course ${sample.title}`}
                  width={1000}
                  height={562}
                  loading="lazy"
                  className="w-full rounded-xl border border-white/10"
                />
                <div>
                  <p className="text-sm font-semibold tracking-[0.16em] text-[#F97316]">SAMPLE COURSE</p>
                  <h2 className="mt-2 text-xl font-semibold">{sample.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{sample.description}</p>
                  <a href={sample.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#F97316] hover:text-[#FDBA74]">Open the sample course</a>
                </div>
              </div>
            </section>
          ) : null}

          <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
            <h2 className="text-3xl font-semibold">Questions</h2>
            <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {content.faqs.map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="cursor-pointer text-base font-semibold">{item.q}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <h2 className="text-3xl font-semibold">Learning for {industry.name}</h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">{industry.text}</p>
        </section>
      )}

      <TextLinkList title="Related pages" links={RELATED} />
      <DarkCta title="Talk about this sector" text="Tell us the audience and what they need to be able to do." />
    </main>
  );
}
