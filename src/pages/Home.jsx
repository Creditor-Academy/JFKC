import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { organizationSchema, websiteSchema } from '../data/schema';
import { StockPhoto } from '../components/visuals/StockPhoto';
import { GoalPlanner } from '../components/ai/GoalPlanner';
import { PillarRing } from '../components/home/PillarRing';
import { AiAtWork } from '../components/home/AiAtWork';

const TEAM = [
  { low: 15, high: 20, label: 'Instructional designers' },
  { low: 20, high: 25, label: 'Accounting & CPA professionals' },
  { low: 15, high: 20, label: 'Talent acquisition specialists' },
];

// The page text always holds the final range. Counting up is only an effect on
// top, started after the page is live and the circle is on screen, so the text
// React writes first is the same as the text in the prerendered HTML.
function StatOrb({ low, high, label }) {
  const orb = useRef(null);
  const [counting, setCounting] = useState(null);

  useEffect(() => {
    const node = orb.current;
    if (!node || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let timer;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      let current = 0;
      setCounting(current);
      timer = window.setInterval(() => {
        current += 1;
        if (current >= low) {
          window.clearInterval(timer);
          setCounting(null);
          return;
        }
        setCounting(current);
      }, 45);
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [low]);

  return (
    <li className="flex w-36 flex-col items-center">
      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#F97316] bg-[#0B0B0C] text-xl font-semibold text-white" ref={orb} aria-hidden="true">{counting ?? `${low}–${high}`}</div>
      <p className="mt-3 text-center text-xs font-medium text-white" aria-hidden="true">{label}</p>
      <p className="sr-only">{low}–{high} {label}, working with AI.</p>
    </li>
  );
}

const Home = () => (
  <main className="bg-[#0B0B0C] text-white">
    <SEO
      {...seo.home}
      jsonLd={[organizationSchema, websiteSchema]}
      preloadImage={{
        href: '/photos/hero-team-960.avif',
        type: 'image/avif',
        srcSet: '/photos/hero-team-640.avif 640w, /photos/hero-team-960.avif 960w, /photos/hero-team-1280.avif 1280w, /photos/hero-team-1920.avif 1920w',
        sizes: '(min-width: 1024px) 50vw, 100vw',
      }}
    />
    <section className="bg-[#0B0B0C]">
      <div className="mx-auto grid min-h-[88vh] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <h1 className="max-w-xl text-4xl font-medium tracking-tight text-white sm:text-6xl">AI speed. Human judgement. One team.</h1>
          <p className="mt-4 max-w-md text-lg text-white/85">E-learning, bookkeeping, staffing and digital marketing. AI drafts. Specialists review.</p>
          <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
        </div>
        <StockPhoto name="hero-team" priority alt="A diverse team working together around laptops in warm light" className="aspect-[4/3] w-full rounded-2xl border border-[#F97316]" sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
    </section>

    <PillarRing />

    <section className="bg-[#0B0B0C] px-4 py-14 text-center sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-lg font-semibold text-white">How we work: layered, structured design</h2>
        <ul className="mt-8 flex flex-wrap justify-center gap-6" aria-label="Team, working with AI">
          {TEAM.map((stat) => <StatOrb key={stat.label} {...stat} />)}
        </ul>
        <p className="mt-4 text-sm font-medium tracking-wide text-[#FDBA74]">Working with AI</p>
        <p className="mt-3 text-sm text-white">US, UK, Europe, GCC and India.</p>
      </div>
    </section>
    <StockPhoto name="band-team" alt="A diverse team collaborating around a wooden table" className="aspect-[21/9] w-full rounded-none" sizes="100vw" />

    <AiAtWork />


    <section aria-labelledby="home-guides-heading" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <h2 id="home-guides-heading" className="text-2xl font-semibold tracking-tight text-white">Guides from the journal</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">Practical notes on e-learning, bookkeeping and staffing, including pages for teams in the UAE and GCC.</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        <li><Link className="text-sm font-medium text-[#FDBA74] underline-offset-2 hover:underline" to="/blog/custom-e-learning-vs-off-the-shelf-training">Custom e-learning vs off-the-shelf training</Link></li>
        <li><Link className="text-sm font-medium text-[#FDBA74] underline-offset-2 hover:underline" to="/blog/customize-off-the-shelf-elearning">How to customize off-the-shelf eLearning courses</Link></li>
        <li><Link className="text-sm font-medium text-[#FDBA74] underline-offset-2 hover:underline" to="/blog/how-to-choose-an-elearning-development-company">How to choose an eLearning development company</Link></li>
        <li><Link className="text-sm font-medium text-[#FDBA74] underline-offset-2 hover:underline" to="/blog/convert-classroom-training-to-elearning">How to convert classroom training to eLearning</Link></li>
        <li><Link className="text-sm font-medium text-[#FDBA74] underline-offset-2 hover:underline" to="/blog/elearning-localization-guide">eLearning localization for global teams</Link></li>
        <li><Link className="text-sm font-medium text-[#FDBA74] underline-offset-2 hover:underline" to="/blog/month-end-close-checklist">Month-end close checklist for small businesses</Link></li>
        <li><Link className="text-sm font-medium text-[#FDBA74] underline-offset-2 hover:underline" to="/blog/outsourced-bookkeeping-what-to-expect">Outsourced bookkeeping: what to expect</Link></li>
        <li><Link className="text-sm font-medium text-[#FDBA74] underline-offset-2 hover:underline" to="/uae-gcc">Training, bookkeeping and staffing for the UAE and GCC</Link></li>
        <li><Link className="text-sm font-medium text-[#FDBA74] underline-offset-2 hover:underline" to="/staff-augmentation-payroll">Staff augmentation and payroll</Link></li>
      </ul>
    </section>
    <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
      <GoalPlanner />
    </section>
  </main>
);

export default Home;
