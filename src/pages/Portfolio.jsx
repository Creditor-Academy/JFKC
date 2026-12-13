import { Link } from 'react-router-dom';
import { industries } from '../data/industries';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { MockScreen } from '../components/visuals/MockScreen';
import { ClosingBand, CtaRow, SectionIntro } from '../components/site/Blocks';
import { PageHero } from '../components/site/PageHero';

const samples = [
  ['Clear Conversations showreel', 'An e-learning course demo. Shown here as a description, not a player.', 'course'],
  ['Storyline branching scenario', 'A learner makes choices in a workplace conversation.', 'chat'],
  ['Gamified learning module', 'A module with a quiz and points.', 'dashboard'],
  ['AI avatar presenter', 'An avatar presenter lesson.', 'people'],
  ['Whiteboard explainer', 'A whiteboard explainer animation.', 'portal'],
  ['Custom interactions', 'Custom e-learning interactions.', 'course'],
];

const Portfolio = () => (
  <main className="bg-[#f6f7f9]">
    <SEO {...seo.portfolio} />
    <PageHero
      eyebrow="Portfolio"
      title={<>Our eLearning Portfolio <span className="text-[#F97316]">by Industry</span></>}
      lead="Sample types are described below. They are not client case studies, and this page does not play video."
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Portfolio' }]}
      primary={{ label: 'Request a sample', href: '/contact#consult', event: 'sample_request', params: { section: 'portfolio' } }}
      secondary={{ label: 'Talk to our Team', href: '/contact#consult', event: 'talk_to_team_click', params: { section: 'portfolio' } }}
    />
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionIntro eyebrow="Sample work" title="Six sample types" text="These describe JFKC sample work. They are not testimonials and not client films." />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {samples.map(([title, text, kind]) => (
          <article key={title} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            <MockScreen kind={kind} title={title} />
            <div className="p-4">
              <h2 className="font-semibold text-[#0A0A12]">{title}</h2>
              <p className="mt-2 text-sm text-[#475569]">{text}</p>
            </div>
          </article>
        ))}
      </div>
      <CtaRow text="Want a sample discussed against your industry?" label="Request a sample" href="/contact#consult" section="portfolio-work" />
    </section>
    <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
      <SectionIntro eyebrow="13 industries" title="Choose an industry" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry, index) => (
          <Link key={industry.slug} to={`/portfolio/${industry.slug}`} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
            <MockScreen kind="people" title={industry.name} />
            <div className="p-4">
              <p className="text-xs font-bold text-[#F97316]">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-1 font-semibold text-[#0A0A12]">{industry.name}</h3>
              <p className="mt-2 text-sm text-[#475569]">{industry.short}</p>
              <p className="mt-3 text-sm font-semibold text-[#F97316]">See the sector</p>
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
    <ClosingBand title="Talk about your sector" text="Open an industry page, or tell us the audience and we will recommend a starting point." section="portfolio" />
  </main>
);

export default Portfolio;
