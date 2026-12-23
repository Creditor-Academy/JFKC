import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { organizationSchema } from '../data/schema';
import { StockPhoto } from '../components/visuals/StockPhoto';
import { GoalPlanner } from '../components/ai/GoalPlanner';
import { PillarRing } from '../components/home/PillarRing';
import { AiAtWork } from '../components/home/AiAtWork';

const TEAM = [
  { low: 15, high: 20, label: 'Instructional designers' },
  { low: 20, high: 25, label: 'Accounting & CPA professionals' },
  { low: 15, high: 20, label: 'Talent acquisition specialists' },
];

function StatOrb({ low, high, label }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [value, setValue] = useState(reduce ? low : 0);
  const [settled, setSettled] = useState(reduce);

  useEffect(() => {
    if (reduce) return undefined;
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setValue(current);
      if (current >= low) {
        window.clearInterval(timer);
        setSettled(true);
      }
    }, 45);
    return () => window.clearInterval(timer);
  }, [low, reduce]);

  return (
    <li className="flex w-36 flex-col items-center">
      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#F97316] bg-[#0B0B0C] text-xl font-semibold text-white" aria-hidden="true">{settled ? `${low}–${high}` : value}</div>
      <p className="mt-3 text-center text-xs font-medium text-white" aria-hidden="true">{label}</p>
      <p className="sr-only">{low}–{high} {label}, working with AI.</p>
    </li>
  );
}

const Home = () => (
  <main className="bg-[#0B0B0C] text-white">
    <SEO {...seo.home} jsonLd={organizationSchema} />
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
    <StockPhoto name="band-team" alt="A diverse team collaborating around a wooden table" priority className="aspect-[21/9] w-full rounded-none" sizes="100vw" />

    <AiAtWork />

    <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
      <GoalPlanner />
    </section>
  </main>
);

export default Home;
