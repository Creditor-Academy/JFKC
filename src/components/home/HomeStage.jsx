import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PILLARS } from '../../data/pillars';
import { SAMPLE_DOCS } from '../../data/demo/bookkeepingDemo';
import { StockPhoto } from '../visuals/StockPhoto';

const invoice = SAMPLE_DOCS.find((item) => item.id === 'inv-1');

const SCENES = {
  'elearning-digital-innovation': function Storyboard() {
    const frames = ['Scene: a late delivery', 'Choice: ask, or read policy', 'Review: a specialist marks it'];
    return (
      <div className="grid gap-2 sm:grid-cols-3">
        {frames.map((frame, index) => (
          <div key={frame} className="frame-in rounded-xl bg-black/40 p-3 ring-1 ring-white/10" style={{ animationDelay: `${index * 140}ms` }}>
            <p className="text-[10px] tracking-[0.16em] text-[#FB923C]">0{index + 1}</p>
            <p className="mt-1 text-sm">{frame}</p>
          </div>
        ))}
      </div>
    );
  },
  'cpa-bookkeeping': function Ledger() {
    return (
      <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <p className="rounded-xl bg-black/40 p-3 text-sm ring-1 ring-white/10">{invoice.vendor}<br />{invoice.number}</p>
        <p className="text-center text-xs tracking-[0.16em] text-[#FDBA74]" aria-hidden="true">→</p>
        <dl className="frame-in rounded-xl bg-black/40 p-3 text-sm ring-1 ring-white/10">
          <div className="flex justify-between gap-3"><dt>{invoice.category}</dt><dd>{invoice.amount}</dd></div>
          <div className="mt-1 flex justify-between gap-3 text-white/70"><dt>Date</dt><dd>{invoice.date}</dd></div>
        </dl>
      </div>
    );
  },
  'recruitment-staffing': function Shortlist() {
    const rows = ['Sample A · payroll calendars', 'Sample B · timesheets', 'Sample C · a specialist decides'];
    return (
      <ol className="space-y-2">
        {rows.map((row, index) => (
          <li key={row} className="frame-in rounded-xl bg-black/40 px-3 py-2 text-sm ring-1 ring-white/10" style={{ animationDelay: `${index * 140}ms` }}>{row}</li>
        ))}
      </ol>
    );
  },
  'digital-marketing': function Brand() {
    return (
      <div className="frame-in rounded-xl bg-black/40 p-4 ring-1 ring-[#F97316]/40">
        <p className="text-[10px] tracking-[0.16em] text-[#FB923C]">SAMPLE CO.</p>
        <p className="mt-2 text-lg font-medium">Sample Co. helps teams ship work.</p>
        <p className="mt-1 text-xs text-white/60">A specialist checks this line. Rankings are not estimated.</p>
      </div>
    );
  },
};

const PHOTOS = {
  'elearning-digital-innovation': 'books-review',
  'cpa-bookkeeping': 'books-meeting',
  'recruitment-staffing': 'books-team',
  'digital-marketing': 'books-review',
};

export function HomeStage() {
  const [slug, setSlug] = useState(PILLARS[0].slug);
  const pillar = PILLARS.find((item) => item.slug === slug) || PILLARS[0];
  const Scene = SCENES[slug];
  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-[220px_1fr]">
      <div className="flex gap-2 overflow-x-auto lg:flex-col" role="tablist" aria-label="Sample scenes">
        {PILLARS.map((item) => (
          <button
            key={item.slug}
            type="button"
            role="tab"
            aria-selected={item.slug === slug}
            className={`min-h-11 shrink-0 rounded-full px-3 text-left text-sm font-semibold lg:rounded-2xl lg:px-4 lg:py-3 ${item.slug === slug ? 'bg-[#F97316] text-white' : 'bg-white/10 text-white'}`}
            onClick={() => setSlug(item.slug)}
          >
            {item.short}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="glass relative overflow-hidden rounded-3xl p-4">
        <StockPhoto name={PHOTOS[slug]} alt="" overlay className="pointer-events-none !absolute !inset-0 !aspect-auto h-full w-full rounded-none opacity-40" sizes="(min-width: 1024px) 720px, 100vw" />
        <div className="relative">
          <p className="text-[10px] font-semibold tracking-[0.16em] text-[#FDBA74] uppercase">AI drafts, our specialists review</p>
          <p className="mt-1 text-sm text-white/80">{pillar.homeLine}</p>
          <div className="mt-4" key={slug}>
            <Scene />
          </div>
          <Link to={pillar.to} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#FDBA74]">Open {pillar.name}</Link>
        </div>
      </div>
    </div>
  );
}
