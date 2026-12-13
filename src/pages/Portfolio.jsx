import { Link } from 'react-router-dom';
import { industries } from '../data/industries';
import { videoFiles, resolveSlot } from '../data/sampleVideos';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { videoObjectSchema } from '../data/schema';
import { ClickVideo, PosterStill } from '../components/media/VideoSlot';
import { ClosingBand, CtaRow, SectionIntro } from '../components/site/Blocks';
import { PageHero } from '../components/site/PageHero';

const work = ['showreel', 'storyline', 'game', 'avatar', 'whiteboard', 'interactions'];

const Portfolio = () => (
  <main className="bg-[#f6f7f9]">
    <SEO {...seo.portfolio} jsonLd={videoObjectSchema(resolveSlot('portfolio.hero'))} />
    <PageHero
      eyebrow="Portfolio"
      title={<>Our eLearning Portfolio <span className="text-[#F97316]">by Industry</span></>}
      lead="The showreel plays in the hero when motion and data settings allow. The six samples below stay as posters until you press play, and only one plays at a time."
      slot="portfolio.hero"
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Portfolio' }]}
      primary={{ label: 'Request a sample', href: '/contact#consult', event: 'sample_request', params: { section: 'portfolio' } }}
      secondary={{ label: 'Talk to our Team', href: '/contact#consult', event: 'talk_to_team_click', params: { section: 'portfolio' } }}
    />
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionIntro eyebrow="Sample work" title="Six samples" text="These are JFKC sample videos. They are not client case studies, and they are not testimonials." />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {work.map((key) => {
          const file = videoFiles[key];
          return (
            <article key={key} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              <ClickVideo slot={`portfolio.work.${key}`} rounded="rounded-none" />
              <div className="p-4">
                <h2 className="font-semibold text-[#0A0A12]">{file.title}</h2>
                <p className="mt-2 text-sm text-[#475569]">{file.description}</p>
              </div>
            </article>
          );
        })}
      </div>
      <CtaRow text="Want a sample discussed against your industry?" label="Request a sample" href="/contact#consult" section="portfolio-work" />
    </section>
    <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
      <SectionIntro eyebrow="13 industries" title="Choose an industry to watch its sample" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry, index) => (
          <Link key={industry.slug} to={`/portfolio/${industry.slug}`} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
            <PosterStill slot={`portfolio.industry.${industry.slug}`} />
            <div className="p-4">
              <p className="text-xs font-bold text-[#F97316]">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-1 font-semibold text-[#0A0A12]">{industry.name}</h3>
              <p className="mt-2 text-sm text-[#475569]">{industry.short}</p>
              <p className="mt-3 text-sm font-semibold text-[#F97316]">Watch sample</p>
            </div>
          </Link>
        ))}
        <Link to="/contact#consult" className="flex flex-col justify-between rounded-2xl bg-[#F97316] p-6 text-white">
          <div>
            <h3 className="text-2xl font-semibold">Your industry not listed?</h3>
            <p className="mt-2 text-sm text-white/90">We build custom learning for a sector that is not on this list.</p>
          </div>
          <span className="mt-6 text-sm font-semibold">Talk to us</span>
        </Link>
      </div>
    </section>
    <ClosingBand title="See a sample for your sector" text="Open an industry page, or tell us the audience and we will recommend a starting point." section="portfolio" />
  </main>
);

export default Portfolio;
