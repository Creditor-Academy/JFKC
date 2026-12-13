import { Link } from 'react-router-dom';
import { StockPhoto } from '../visuals/StockPhoto';

const SCENES = [
  { time: '00:12', sky: '#93c5fd', ground: '#44403c' },
  { time: '00:34', sky: '#fdba74', ground: '#1f2937' },
  { time: '00:51', sky: '#86efac', ground: '#374151' },
];

const CANDIDATES = [
  { initials: 'SA', name: 'Sample A', score: 94 },
  { initials: 'SB', name: 'Sample B', score: 88 },
  { initials: 'SC', name: 'Sample C', score: 76 },
];

function StoryboardWidget() {
  return (
    <div className="fade-up w-full max-w-xs rounded-2xl bg-white p-3 text-[#111] shadow-xl">
      <p className="text-[10px] font-semibold tracking-[0.14em] text-[#c2410c]">STORYBOARD</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {SCENES.map((scene) => (
          <div key={scene.time}>
            <div className="overflow-hidden rounded-md border border-black/10">
              <div className="h-8" style={{ background: scene.sky }} />
              <div className="h-6" style={{ background: scene.ground }} />
            </div>
            <p className="mt-1 text-center text-[11px] font-medium text-[#444]">{scene.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LedgerWidget() {
  return (
    <div className="fade-up flex max-w-md items-center gap-3 rounded-2xl bg-white p-3 text-[#111] shadow-xl">
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold tracking-[0.14em] text-[#c2410c]">INVOICE</p>
        <p className="mt-1 text-sm font-semibold">Sample invoice</p>
        <p className="text-xs text-[#555]">Office supplies</p>
      </div>
      <span className="text-xl text-[#F97316]" aria-hidden="true">→</span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold tracking-[0.14em] text-[#c2410c]">LEDGER ENTRY</p>
        <p className="mt-1 text-sm font-semibold">Sample entry</p>
        <p className="text-xs font-semibold text-emerald-600">✓ Posted</p>
      </div>
    </div>
  );
}

function ShortlistWidget() {
  return (
    <div className="fade-up w-full max-w-[240px] rounded-2xl bg-white p-3 text-[#111] shadow-xl">
      <p className="text-[10px] font-semibold tracking-[0.14em] text-[#c2410c]">CANDIDATE SHORTLIST</p>
      <p className="text-[11px] text-[#666]">Sample</p>
      <ul className="mt-2 space-y-2">
        {CANDIDATES.map((row) => (
          <li key={row.name} className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#111] text-[10px] font-semibold text-white">{row.initials}</span>
            <span className="w-16 shrink-0 text-xs font-medium">{row.name}</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#f3f4f6]">
              <span className="block h-full rounded-full bg-[#F97316]" style={{ width: `${row.score}%` }} />
            </span>
            <span className="w-8 text-right text-[11px] font-semibold">{row.score}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PostWidget() {
  return (
    <div className="fade-up w-full max-w-[220px] rounded-2xl bg-white p-3 text-[#111] shadow-xl">
      <p className="text-[10px] font-semibold tracking-[0.14em] text-[#c2410c]">SAMPLE</p>
      <p className="mt-1 text-sm font-semibold">Sample brand</p>
      <p className="mt-1 text-xs leading-snug text-[#444]">A sample line for the feed.</p>
      <p className="mt-2 text-[11px] text-[#666]">128 likes · 24 shares · 16 comments</p>
    </div>
  );
}

const CARDS = [
  {
    key: 'learn',
    photo: 'work-learn',
    alt: 'A designer working at a large monitor',
    position: '[&_img]:object-[68%_center]',
    title: 'Storyboards in hours',
    to: '/elearning-digital-innovation',
    widget: <StoryboardWidget />,
  },
  {
    key: 'books',
    photo: 'work-books',
    alt: 'An accountant reviewing papers at a desk',
    position: '[&_img]:object-center',
    title: 'Invoices to ledger',
    to: '/bookkeeping-accounting-cpa',
    widget: <LedgerWidget />,
  },
  {
    key: 'staff',
    photo: 'work-staff',
    alt: 'A recruiter interviewing a candidate across a table',
    position: '[&_img]:object-center',
    title: 'Shortlists in minutes',
    to: '/staff-augmentation-payroll',
    widget: <ShortlistWidget />,
  },
  {
    key: 'brand',
    photo: 'work-brand',
    alt: 'A marketing team seated in front of a large screen',
    position: '[&_img]:object-[70%_40%]',
    title: 'Campaigns that convert',
    to: '/digital-marketing-web-brand',
    widget: <PostWidget />,
  },
];

export function AiAtWork() {
  return (
    <section id="ai-at-work" className="bg-[#0B0B0C] px-4 py-16 text-white sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <p className="text-sm font-semibold tracking-[0.18em] text-[#F97316]">SEE IT IN ACTION</p>
        <h2 className="mt-3 max-w-xl text-4xl font-bold tracking-tight sm:text-5xl">AI at work, in every pillar.</h2>
        <div className="work-bento mt-8">
          {CARDS.map((card) => (
            <article key={card.key} className={`work-card work-${card.key}`}>
              <StockPhoto name={card.photo} alt={card.alt} priority className={`!absolute !inset-0 !aspect-auto h-full w-full rounded-none ${card.position}`} sizes="(min-width: 768px) 40vw, 100vw" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/10" />
              <div className="absolute inset-0 z-10 flex flex-col justify-between p-4">
                <div className="pointer-events-none">{card.widget}</div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                  <Link to={card.to} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-[#F97316]">Explore →</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
