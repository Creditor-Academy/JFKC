import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../SEO';
import { pillarBySlug } from '../../data/pillars';
import { getAssistant } from '../../data/assistants';
import { usePageAssistant } from './AssistantContext';
import { track } from '../../lib/track';
import { PracticeFacts } from './PracticeFacts';
import { ElearningSamples } from '../demo/ElearningSamples';
import { StaffSample } from '../demo/StaffSample';
import { MarketingSample } from '../demo/MarketingSample';

const NeuralField = lazy(() => import('../ai/NeuralField.jsx'));
const BookkeepingDemo = lazy(() => import('../demo/BookkeepingDemo.jsx'));

const titles = {
  'elearning-digital-innovation': {
    title: 'E-learning, Digital Innovation & Content Creation | JFKC',
    description: 'Custom e-learning and content creation from JF Knowledge Centre. AI drafts, and a person reviews the work before it is final.',
  },
  'cpa-bookkeeping': {
    title: 'Bookkeeping, Accounting & CPA Services | JFKC',
    description: 'Bookkeeping, accounting and CPA services from JF Knowledge Centre. AI-assisted capture, then a Chartered Accountant review.',
  },
  'recruitment-staffing': {
    title: 'Staff Augmentation & Payroll | JFKC',
    description: 'Staff augmentation and payroll from JF Knowledge Centre. AI can sort a role. A person still decides who proceeds.',
  },
  'digital-marketing': {
    title: 'Digital Marketing, Website Creation & Brand Building | JFKC',
    description: 'Websites, digital marketing, and brand building from JF Knowledge Centre. A person reviews claims. Rankings are not guaranteed.',
  },
};

export function PillarView({ slug }) {
  const pillar = pillarBySlug[slug];
  const assistant = getAssistant(slug);
  const { setPageAssistant } = usePageAssistant();
  const [Chat, setChat] = useState(null);
  const [open, setOpen] = useState(false);
  const seo = titles[slug];

  useEffect(() => {
    setPageAssistant(assistant);
    return () => setPageAssistant(null);
  }, [assistant, setPageAssistant]);

  const ask = async () => {
    if (!assistant) return;
    track('assistant_open', { service: assistant.service });
    if (!Chat) {
      const module = await import('../chat/ChatPanel.jsx');
      setChat(() => module.default);
    }
    setOpen(true);
  };

  return (
    <main className="relative overflow-hidden bg-[#05050c] text-white">
      <SEO {...seo} path={pillar.to} />
      <Suspense fallback={null}>
        <NeuralField />
      </Suspense>
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#FB923C]">{pillar.index} · {pillar.short}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-medium tracking-tight sm:text-5xl">{pillar.name}</h1>
        <p className="mt-4 max-w-2xl text-lg text-white/75">{pillar.line}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/contact#consult" className="inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-4 text-sm font-semibold">Book a free consultation</Link>
          <button type="button" className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold ring-1 ring-white/25" onClick={ask}>
            Chat with its assistant
          </button>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <h2 className="text-2xl font-semibold">How AI is used here</h2>
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          <article className="glass rounded-3xl p-5">
            <h3 className="font-semibold text-[#FDBA74]">Inside JFKC</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {pillar.weUse.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
          <article className="glass rounded-3xl p-5">
            <h3 className="font-semibold text-[#FDBA74]">On your side</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {pillar.youAdopt.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="text-2xl font-semibold">Live samples</h2>
        <p className="mt-2 text-sm text-white/60">Sample data. A person reviews the real work.</p>
        <div className="mt-4">
          {slug === 'elearning-digital-innovation' ? <ElearningSamples /> : null}
          {slug === 'recruitment-staffing' ? <StaffSample /> : null}
          {slug === 'digital-marketing' ? <MarketingSample /> : null}
          {slug === 'cpa-bookkeeping' ? (
            <Suspense fallback={<div className="min-h-[20rem]" role="status"><span className="sr-only">Loading sample demo</span></div>}>
              <div id="bookkeeping-demo" className="rounded-3xl bg-[#f6f7f9] p-2 text-[#0A0A12]">
                <BookkeepingDemo />
              </div>
            </Suspense>
          ) : null}
        </div>
      </section>

      <div className="relative z-10">
        <PracticeFacts practice={pillar.practice} />
      </div>

      {open && Chat ? (
        <div className="fixed right-4 bottom-20 z-50">
          <Chat assistant={assistant} onClose={() => setOpen(false)} inputId={`${slug}-assistant-input`} />
        </div>
      ) : null}
    </main>
  );
}
