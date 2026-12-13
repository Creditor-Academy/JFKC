import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { GoalPlanner } from '../components/ai/GoalPlanner';
import { PillarOrbit } from '../components/home/PillarOrbit';
import { PILLARS } from '../data/pillars';
import { ElearningSamples } from '../components/demo/ElearningSamples';
import { BooksPeek } from '../components/demo/BooksPeek';
import { StaffSample } from '../components/demo/StaffSample';
import { MarketingSample } from '../components/demo/MarketingSample';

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

function LiveSample() {
  const [slug, setSlug] = useState(PILLARS[0].slug);
  const pillar = PILLARS.find((item) => item.slug === slug) || PILLARS[0];
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Preview a pillar">
        {PILLARS.map((item) => (
          <button
            key={item.slug}
            type="button"
            role="tab"
            aria-selected={item.slug === slug}
            className={`min-h-11 rounded-full px-3 text-sm font-semibold ${item.slug === slug ? 'bg-[#F97316] text-white' : 'bg-white/10 text-white'}`}
            onClick={() => setSlug(item.slug)}
          >
            {item.short}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-white/70">{pillar.line}</p>
      <div className="mt-4" role="tabpanel">
        {slug === 'elearning-digital-innovation' ? <ElearningSamples compact /> : null}
        {slug === 'cpa-bookkeeping' ? <BooksPeek /> : null}
        {slug === 'recruitment-staffing' ? <StaffSample /> : null}
        {slug === 'digital-marketing' ? <MarketingSample /> : null}
      </div>
      <Link to={pillar.to} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#FDBA74]">
        Open {pillar.name}
      </Link>
    </div>
  );
}

const Home = () => (
  <main className="bg-[#05050c] text-white">
    <SEO {...seo.home} />
    <section className="relative min-h-[100svh] overflow-hidden">
      <Suspense fallback={null}>
        <NeuralField />
      </Suspense>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,12,0.15),rgba(5,5,12,0.88))]" />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col px-4 pt-16 pb-10 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.28em] text-[#FB923C]">AI CORE</p>
        <TypedLine />
        <p className="mt-4 max-w-xl text-lg text-white/75">AI adoption and technology. A person checks the work.</p>
        <PillarOrbit />
      </div>
    </section>
    <section id="samples" className="relative z-10 mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <h2 className="text-2xl font-semibold">Try a sample</h2>
      <p className="mt-2 max-w-2xl text-sm text-white/65">Sample data only. Nothing is uploaded. A person still checks the real work.</p>
      <div className="mt-6">
        <LiveSample />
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
