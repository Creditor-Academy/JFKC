import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { GoalPlanner } from '../components/ai/GoalPlanner';
import { PillarOrbit } from '../components/home/PillarOrbit';
import { HomeStage } from '../components/home/HomeStage';
import { StockPhoto } from '../components/visuals/StockPhoto';

const NeuralField = lazy(() => import('../components/ai/NeuralField.jsx'));

const LINE = 'JFKC works under four pillars.';

function TypedLine() {
  const [count, setCount] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? LINE.length : 0
  ));

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setCount(index);
      if (index >= LINE.length) window.clearInterval(timer);
    }, 42);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <h1 className="mt-4 max-w-4xl text-4xl font-medium tracking-tight text-white sm:text-6xl">
      <span className="sr-only">{LINE}</span>
      <span aria-hidden="true">
        {LINE.slice(0, count)}
        <span className="type-caret" />
      </span>
    </h1>
  );
}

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
      <div className="stat-orb" aria-hidden="true">
        {settled ? `${low}–${high}` : value}
      </div>
      <p className="mt-3 text-center text-xs leading-snug font-medium text-white" aria-hidden="true">{label}</p>
      <p className="sr-only">{low}–{high} {label}, working with AI.</p>
    </li>
  );
}

const Home = () => (
  <main className="bg-[#05050c] text-white">
    <SEO {...seo.home} />
    <section className="relative min-h-[100svh] overflow-hidden">
      <Suspense fallback={null}>
        <NeuralField />
      </Suspense>
      <div className="light-beam light-beam-a" aria-hidden="true" />
      <div className="light-beam light-beam-b" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,12,0.05),rgba(5,5,12,0.82))]" />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col px-4 pt-8 pb-6 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.28em] text-[#FB923C]">AI CORE</p>
        <TypedLine />
        <p className="mt-4 max-w-xl text-lg text-white/75">AI adoption and technology, delivered by AI and expert people working together.</p>
        <PillarOrbit />
      </div>
    </section>
    <section className="rise relative isolate overflow-hidden border-y border-white/10">
      <StockPhoto name="books-team" alt="Colleagues standing together in an office" overlay className="parallax-photo !absolute !inset-0 !aspect-auto h-full w-full rounded-none" sizes="100vw" />
      <div className="relative z-10 mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-3">
        <h2 className="text-lg font-semibold md:col-span-3">How we work: layered, structured design</h2>
        <div className="md:col-span-3">
          <ul className="flex flex-wrap justify-center gap-6" aria-label="Team, working with AI">
            {TEAM.map((stat) => <StatOrb key={stat.label} {...stat} />)}
          </ul>
          <p className="mt-4 text-center text-sm font-medium tracking-wide text-[#FDBA74]">Working with AI</p>
        </div>
        <p className="text-sm text-white md:col-span-3">US, UK, Europe, GCC and India.</p>
        <p className="text-sm text-white">Full service life cycle, faster.</p>
        <p className="text-sm text-white">Layered. Structured.</p>
        <p className="text-sm text-white">Storyboards, ahead of the expected timeline.</p>
      </div>
    </section>
    <section id="samples" className="rise relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h2 className="text-2xl font-semibold">Live samples</h2>
      <p className="mt-2 text-sm text-white/65">Sample data. Nothing is uploaded.</p>
      <div className="mt-6">
        <HomeStage />
      </div>
    </section>
    <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
      <GoalPlanner />
      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        <Link to="/ai" className="font-semibold text-[#FDBA74]">AI at JFKC, powered by Grok Bot</Link>
        <Link to="/contact#consult" className="font-semibold text-white">Book a free consultation</Link>
      </div>
    </section>
  </main>
);

export default Home;
