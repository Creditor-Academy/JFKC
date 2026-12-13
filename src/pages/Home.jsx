import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { PILLARS } from '../data/pillars';
import { StockPhoto } from '../components/visuals/StockPhoto';
import { GoalPlanner } from '../components/ai/GoalPlanner';
import { PillarRing } from '../components/home/PillarRing';

const TEAM = [
  { low: 15, high: 20, label: 'Instructional designers' },
  { low: 20, high: 25, label: 'Accounting & CPA professionals' },
  { low: 15, high: 20, label: 'Talent acquisition specialists' },
];

const PAIRS = [
  { slug: 'elearning-digital-innovation', photo: 'tile-learn', kicker: 'Storyboard', lines: ['Scene: a late delivery', 'Choice: ask, or read policy', 'A specialist marks it'] },
  { slug: 'cpa-bookkeeping', photo: 'tile-books', kicker: 'Invoice to ledger', lines: ['Northwind Paper · INV-1042', 'Office supplies · 18400', 'A Chartered Accountant reviews'] },
  { slug: 'recruitment-staffing', photo: 'tile-staff', kicker: 'Match scores', lines: ['Sample A · 86', 'Sample B · 74', 'A specialist decides'] },
  { slug: 'digital-marketing', photo: 'tile-brand', kicker: 'Brand line', lines: ['Sample Co.', 'Helps teams ship work.', 'A specialist checks the line'] },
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
    <SEO {...seo.home} />
    <section className="relative min-h-[88vh] overflow-hidden">
      <StockPhoto name="hero-team" priority alt="A diverse team working together around laptops in warm light" className="!absolute !inset-0 !aspect-auto h-full w-full rounded-none" sizes="100vw" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/80 via-[#0B0B0C]/40 to-transparent" />
      <div className="relative z-10 mx-auto grid min-h-[88vh] max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <h1 className="max-w-xl text-4xl font-medium tracking-tight text-white sm:text-6xl">AI speed. Human judgement. One team.</h1>
          <p className="mt-4 max-w-md text-lg text-white/85">AI drafts. Specialists review.</p>
          <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
        </div>
        <div className="hidden gap-3 lg:grid">
          <article className="ml-auto w-64 rounded-2xl bg-white p-3 text-sm text-[#111] shadow-lg">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-[#c2410c]">STORYBOARD</p>
            <p className="mt-1">Scene · Choice · Review</p>
          </article>
          <article className="w-72 rounded-2xl bg-white p-3 text-sm text-[#111] shadow-lg">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-[#c2410c]">INVOICE TO LEDGER</p>
            <p className="mt-1">INV-1042 · Office supplies</p>
          </article>
          <article className="ml-10 w-60 rounded-2xl bg-white p-3 text-sm text-[#111] shadow-lg">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-[#c2410c]">MATCH SCORES</p>
            <p className="mt-1">Sample A 86 · Sample B 74</p>
          </article>
        </div>
      </div>
    </section>

    <PillarRing />

    <section className="relative isolate overflow-hidden">
      <StockPhoto name="band-team" alt="A diverse team collaborating around a wooden table" priority className="parallax-photo !absolute !inset-0 !aspect-auto h-full w-full rounded-none" sizes="100vw" />
      <div className="absolute inset-0 bg-black/75" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
        <h2 className="text-lg font-semibold text-white">How we work: layered, structured design</h2>
        <ul className="mt-8 flex flex-wrap justify-center gap-6" aria-label="Team, working with AI">
          {TEAM.map((stat) => <StatOrb key={stat.label} {...stat} />)}
        </ul>
        <p className="mt-4 text-sm font-medium tracking-wide text-[#FDBA74]">Working with AI</p>
        <p className="mt-3 text-sm text-white">US, UK, Europe, GCC and India.</p>
      </div>
    </section>

    <section id="samples" className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
      {PAIRS.map((pair, index) => {
        const pillar = PILLARS.find((item) => item.slug === pair.slug);
        return (
          <article key={pair.slug} className={`grid items-center gap-4 overflow-hidden rounded-3xl border border-white/10 bg-[#111] md:grid-cols-2 ${index % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
            <StockPhoto name={pair.photo} alt="" priority className="h-64 w-full rounded-none md:h-80" sizes="(min-width: 768px) 50vw, 100vw" />
            <div className="p-5">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-[#EA580C] uppercase">AI drafts, our specialists review</p>
              <h2 className="mt-2 text-2xl font-semibold">{pair.kicker}</h2>
              <ul className="mt-3 space-y-2">
                {pair.lines.map((line, lineIndex) => (
                  <li key={line} className="frame-in rounded-xl bg-[#0B0B0C] px-3 py-2 text-sm" style={{ animationDelay: `${lineIndex * 120}ms` }}>{line}</li>
                ))}
              </ul>
              <Link to={pillar.to} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#F97316]">{pillar.name}</Link>
            </div>
          </article>
        );
      })}
    </section>

    <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
      <GoalPlanner />
    </section>
  </main>
);

export default Home;
