import { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AiStyles, useDrawnOnce } from '../components/bookkeeping/InHouseAi';
import { StaffClip } from '../components/staffing/StaffClip';
import SEO from '../components/SEO';
import { MARKS } from '../data/brandMarks';

const DEMO_CHAPTERS = [
  { label: 'Dashboard', at: 0 },
  { label: 'Brand brief', at: 6 },
  { label: 'Website', at: 16 },
  { label: 'SEO', at: 25 },
  { label: 'Ad creative', at: 31 },
  { label: 'Social calendar', at: 37 },
  { label: 'Lead scoring', at: 43 },
  { label: 'Performance report', at: 54 },
];

const SERVICES = [
  {
    title: 'Website creation',
    body: 'Strategy, design, build and launch of fast, accessible, search-friendly websites with analytics and lead capture in place.',
    image: 'web',
    alt: 'A website layout on a laptop and the same layout on a phone',
  },
  {
    title: 'SEO and organic campaigns',
    body: 'Technical health, keyword and topic planning, content production and ongoing optimization to earn steady organic traffic.',
    image: 'seo',
    alt: 'A rising bar chart on a tablet',
  },
  {
    title: 'Paid campaigns',
    body: 'Search, social and display campaigns with clear targeting, budgets and conversion tracking. Campaigns run on the major ad and analytics platforms.',
    image: 'paid',
    alt: 'A laptop screen showing an analytics overview with charts',
  },
  {
    title: 'Social media channel handling',
    body: 'Planning, creating, posting and monitoring across the client’s social channels, with community replies and performance reporting.',
    image: 'social',
    alt: 'Hands scrolling a photo feed on a phone',
  },
  {
    title: 'Brand building and copywriting',
    body: 'Positioning, messaging, tone of voice, identity guidelines and the copy that carries them across site, ads and sales material.',
    image: 'brand',
    alt: 'Color swatches and brand sketches on a desk',
  },
  {
    title: 'Lead generation and funnel design',
    body: 'Offers, landing pages, forms and journeys that turn visitors into qualified inquiries, with a clear handoff to sales.',
    image: 'lead',
    alt: 'A hand drawing a flow of screens on paper',
  },
  {
    title: 'Analytics and reporting',
    body: 'Dashboards and regular reviews that connect marketing activity to inquiries and revenue.',
    image: 'report',
    alt: 'A large monitor filled with analytics charts',
  },
];

const CHANNELS = [
  { clip: 'linkedin', mark: 'linkedin', name: 'LinkedIn', line: 'Thought-leadership posts and lead-gen campaigns.' },
  { clip: 'instagram', mark: 'instagram', name: 'Instagram', line: 'Photo and short-video posts for the brand.' },
  { clip: 'pinterest', mark: 'pinterest', name: 'Pinterest', line: 'Pins that send people to the site.' },
  { clip: 'quora', mark: 'quora', name: 'Quora', line: 'Answers that point to useful pages.' },
  { clip: 'x', mark: 'x', name: 'X', line: 'Short posts and campaign updates.' },
  { clip: 'meta', mark: 'meta', name: 'Meta ads', line: 'Paid campaigns on Facebook.' },
  { clip: 'google', mark: 'googleads', name: 'Google Ads', line: 'Search and display campaigns.' },
  {
    clip: 'crm',
    name: 'Marketing CRM & automation',
    line: 'We work in the CRM and email tools our clients already use.',
    logos: [
      ['hubspot', 'HubSpot'],
      ['salesforce', 'Salesforce'],
      ['zoho', 'Zoho CRM'],
      ['mailchimp', 'Mailchimp'],
    ],
  },
];

const LEAD_TILES = [
  ['linkedin', 'LinkedIn'],
  ['instagram', 'Instagram'],
  ['pinterest', 'Pinterest'],
  ['quora', 'Quora'],
  ['x', 'X'],
  ['meta', 'Meta ads'],
  ['googleads', 'Google Ads'],
  ['web', 'Website / SEO'],
  ['email', 'Email'],
];

const STAGES = [
  {
    title: 'Landing page & forms',
    caption: 'Visitors land on a page and send a form.',
  },
  {
    title: 'CRM',
    caption: 'Leads land in a pipeline such as WonderEngine or HubSpot.',
  },
  {
    title: 'AI lead scoring',
    caption: 'AI scores every lead on fit and intent; a strategist reviews hot leads the same day.',
  },
  {
    title: 'Nurture',
    caption: 'Email, SMS, and retargeting keep warm leads moving.',
  },
  {
    title: 'Sales call booked',
    caption: 'A person books the sales call.',
  },
  {
    title: 'Customer',
    caption: 'Won work becomes a customer.',
  },
];

const STEPS = [
  { title: 'Discovery', text: 'We start from the brand, the site, and the channels the client already uses.' },
  { title: 'Structure', text: 'Strategists set the goals, the pages, and what a person must approve.' },
  { title: 'AI-assisted production', text: 'AI drafts copy, creative variants, keyword clusters, and lead summaries.' },
  { title: 'Specialist review', text: 'Strategists, designers, and writers set the direction and make the calls.' },
  { title: 'Refinement', text: 'Each layer has an owner, so updates do not send the work back to the start.' },
];

const ROLES = [
  ['Digital marketing strategists', 'Set goals, channels, and budgets for each client.'],
  ['Performance and paid media specialists', 'Run search, social, and display campaigns.'],
  ['SEO specialists', 'Grow organic traffic through technical and content SEO.'],
  ['Social media managers', 'Plan, post, and engage across channels.'],
  ['Content writers and copywriters', 'Write web, ad, blog, and brand copy.'],
  ['Brand strategists', 'Define positioning, messaging, and tone of voice.'],
  ['Graphic designers', 'Create brand identity, ad creative, and social visuals.'],
  ['UI/UX designers', 'Design site structure, journeys, and interfaces.'],
  ['Web developers', 'Build fast, secure, search-friendly websites.'],
  ['Marketing automation and CRM specialists', 'Build lead capture, nurture journeys, and scoring.'],
  ['Analytics specialists', 'Track performance and report on what drives results.'],
];

const FLOW_CSS = `
.logo-chip { width: 28px; height: 28px; border-radius: 8px; background: #fff; display: grid; place-items: center; flex: none; }
.logo-chip svg { width: 16px; height: 16px; }
.logo-chip.is-mail { background: #241C15; }
.lead-tiles { display: grid; grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 8px; list-style: none; margin: 0; padding: 0; }
.lead-tile { display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; min-width: 0; }
.lead-tile .box { width: 68px; height: 68px; border-radius: 16px; background: #fff; display: grid; place-items: center; }
.lead-tile .box.is-mail { background: #241C15; }
.lead-tile .box svg { width: 40px; height: 40px; }
.lead-tile .name { font-size: 11px; font-weight: 650; line-height: 1.25; color: rgba(255,255,255,.82); }
.lead-fan { display: block; width: 100%; height: 36px; margin-top: 4px; }
.lead-fan path { fill: none; stroke: #F97316; stroke-width: 1.6; }
.lead-fan .dot { offset-distance: 0%; animation: lead-offset 2.2s linear infinite; }
.lead-drop { display: none; }
.lead-stages { display: flex; align-items: stretch; min-width: 0; }
.lead-stage { flex: 1; min-width: 0; border: 1px solid rgba(255,255,255,.1); background: #111; border-radius: 16px; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
.lead-stage h3 { margin: 0; font-size: 14px; font-weight: 650; line-height: 1.25; }
.lead-stage p { margin: 0; color: rgba(255,255,255,.62); font-size: 12px; line-height: 1.45; }
.lead-join { position: relative; width: 22px; flex: none; }
.lead-join::before { content: ""; position: absolute; left: 0; right: 0; top: 36px; height: 2px; background: #F97316; box-shadow: 0 0 10px rgba(249,115,22,.65); }
.lead-join i { position: absolute; top: 33px; left: 0; width: 8px; height: 8px; border-radius: 99px; background: #fff; box-shadow: 0 0 8px #F97316; animation: lead-x 1.4s linear infinite; }
.lead-join i:nth-child(2) { animation-delay: .5s; }
.lead-chips, .lead-mini { display: flex; flex-wrap: wrap; gap: 4px; }
.lead-chips b, .lead-mini b { font-size: 10px; font-weight: 700; letter-spacing: .02em; border-radius: 99px; padding: 2px 6px; background: rgba(255,255,255,.08); color: rgba(255,255,255,.8); }
.lead-chips b.hot { background: rgba(249,115,22,.2); color: #FDBA74; }
.lead-loop { margin-top: 14px; }
.lead-loop p { margin: 0; text-align: center; font-size: 13px; font-weight: 650; color: #FDBA74; }
.lead-return { width: 100%; height: 28px; overflow: visible; }
.lead-return .mover { offset-path: path("M 980 8 H 24"); offset-distance: 0%; animation: lead-offset 4.2s linear infinite; }
@keyframes lead-x { from { left: 0; } to { left: calc(100% - 8px); } }
@keyframes lead-offset { to { offset-distance: 100%; } }
@media (max-width: 900px) {
  .lead-tiles { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px 8px; }
  .lead-tile .box { width: 52px; height: 52px; border-radius: 14px; }
  .lead-tile .box svg { width: 30px; height: 30px; }
  .lead-fan { display: none; }
  .lead-drop { display: block; width: 2px; height: 28px; margin: 8px auto 0; background: #F97316; box-shadow: 0 0 10px rgba(249,115,22,.65); position: relative; }
  .lead-drop i { position: absolute; left: -3px; top: 0; width: 8px; height: 8px; border-radius: 99px; background: #fff; box-shadow: 0 0 8px #F97316; animation: lead-y 1.6s linear infinite; }
  .lead-stages { flex-direction: column; gap: 0; }
  .lead-join { width: 100%; height: 28px; }
  .lead-join::before { left: 18px; right: auto; top: 0; bottom: 0; width: 2px; height: auto; }
  .lead-join i { left: 15px; top: 0; animation-name: lead-y; }
  .lead-loop p { text-align: left; }
}
@keyframes lead-y { from { top: 0; } to { top: calc(100% - 8px); } }
@media (prefers-reduced-motion: reduce) {
  .lead-join i, .lead-drop i, .lead-fan .dot, .lead-return .mover { animation: none; }
}
`;

const BRAND_FILL = {
  linkedin: '#0A66C2',
  pinterest: '#E60023',
  quora: '#B92B27',
  x: '#000000',
  meta: '#0081FB',
  hubspot: '#FF7A59',
  salesforce: '#00A1E0',
  zoho: '#C8202B',
  mailchimp: '#FFE01B',
};

const GOOGLE_ADS = [
  ['#FBBC04', 'M3.9998 22.9291C1.7908 22.9291 0 21.1383 0 18.9293s1.7908-3.9998 3.9998-3.9998 3.9998 1.7908 3.9998 3.9998-1.7908 3.9998-3.9998 3.9998z'],
  ['#34A853', 'M23.4641 16.9287L15.4632 3.072C14.3586 1.1587 11.9121.5028 9.9988 1.6074S7.4295 5.1585 8.5341 7.0718l8.0009 13.8567c1.1046 1.9133 3.5511 2.5679 5.4644 1.4646 1.9134-1.1046 2.568-3.5511 1.4647-5.4644z'],
  ['#4285F4', 'M7.5137 4.8438L1.5645 15.1484A4.5 4.5 0 0 1 4 14.4297c2.5597-.0075 4.6248 2.1585 4.4941 4.7148l3.2168-5.5723-3.6094-6.25c-.4499-.7793-.6322-1.6394-.5878-2.4784z'],
];

function Logo({ name, label }) {
  const gid = useId().replace(/:/g, '');
  const named = Boolean(label);
  const shared = {
    viewBox: '0 0 24 24',
    role: named ? 'img' : 'presentation',
    'aria-label': named ? label : undefined,
    'aria-hidden': named ? undefined : true,
  };
  if (name === 'instagram') {
    return (
      <svg {...shared}>
        <defs>
          <radialGradient id={gid} cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#fccc63" />
            <stop offset="28%" stopColor="#f77737" />
            <stop offset="55%" stopColor="#e1306c" />
            <stop offset="78%" stopColor="#c13584" />
            <stop offset="100%" stopColor="#833ab4" />
          </radialGradient>
        </defs>
        <path fill={`url(#${gid})`} fillRule="evenodd" d={MARKS.instagram} />
      </svg>
    );
  }
  if (name === 'googleads') {
    return (
      <svg {...shared}>
        {GOOGLE_ADS.map(([fill, d]) => <path key={fill} fill={fill} d={d} />)}
      </svg>
    );
  }
  if (name === 'web') {
    return (
      <svg {...shared}>
        <circle cx="12" cy="12" r="9" fill="none" stroke="#F97316" strokeWidth="1.8" />
        <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" fill="none" stroke="#F97316" strokeWidth="1.6" />
      </svg>
    );
  }
  if (name === 'email') {
    return (
      <svg {...shared}>
        <rect x="3" y="5" width="18" height="14" rx="2" fill="#F97316" />
        <path d="M4.5 7.2 12 12.2 19.5 7.2" fill="none" stroke="#fff" strokeWidth="1.6" />
      </svg>
    );
  }
  const even = name === 'linkedin' || name === 'quora';
  return (
    <svg {...shared}>
      <path fill={BRAND_FILL[name]} fillRule={even ? 'evenodd' : undefined} d={MARKS[name]} />
    </svg>
  );
}

function StageVisual({ index }) {
  if (index === 1) {
    return (
      <div className="lead-mini" aria-hidden="true">
        <b>New</b><b>Qualified</b><b>Won</b>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="lead-chips" aria-hidden="true">
        <b className="hot">Hot</b><b>Warm</b><b>Cold</b>
      </div>
    );
  }
  if (index === 3) {
    return (
      <div className="lead-mini" aria-hidden="true">
        <b>Email</b><b>SMS</b><b>Retargeting</b>
      </div>
    );
  }
  return null;
}

function DemoSection() {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const start = (at = 0) => {
    const el = videoRef.current;
    if (!el) return;
    if (!started) {
      el.controls = true;
      el.src = '/videos/marketing/studio-demo.mp4';
      setStarted(true);
    }
    const seek = () => {
      if (at > 0) el.currentTime = at;
    };
    if (el.readyState >= 1) seek();
    else if (at > 0) el.addEventListener('loadedmetadata', seek, { once: true });
    el.play();
  };
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <p className="text-sm font-semibold tracking-[0.16em] text-[#F97316]">AI-POWERED TOOL</p>
      <h2 className="mt-3 max-w-3xl text-3xl font-semibold">Our In-House AI-Powered Marketing & Brand Studio</h2>
      <p className="mt-3 max-w-2xl text-white/65">See how a strategist, a designer, and a writer review each step, from the brand brief to the lead.</p>
      <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-2xl bg-[#111]">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          poster="/videos/marketing/studio-demo.jpg"
          preload="none"
          playsInline
          controls={started}
          aria-label="JFKC Studio walkthrough"
        />
        {started ? null : (
          <button
            type="button"
            className="absolute inset-0 flex items-center justify-center"
            aria-label="Play the JFKC Studio walkthrough"
            onClick={() => start(0)}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F97316]" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <ol className="mt-4 flex flex-wrap gap-2">
        {DEMO_CHAPTERS.map((chapter, index) => (
          <li key={chapter.label}>
            <button
              type="button"
              className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/80"
              onClick={() => start(chapter.at)}
            >
              {index + 1}. {chapter.label}
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function MarketingPillar() {
  const [stepsRef, drawn] = useDrawnOnce();
  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO
        title="Digital Marketing, Website & Brand Building | JFKC"
        description="A brand, a site, and a growth engine built by strategists, designers, and writers, with AI speeding up content, testing, and lead handling."
        path="/digital-marketing-web-brand"
        breadcrumbLabel="Digital Marketing"
      />
      <style>{FLOW_CSS}</style>

      <section className="bg-[#0B0B0C]">
        <div className="mx-auto grid min-h-[80vh] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-[#F97316]">DIGITAL MARKETING & BRAND</p>
            <h1 className="mt-4 max-w-xl text-4xl font-medium tracking-tight sm:text-5xl">Digital Marketing, Website Creation & Brand Building</h1>
            <p className="mt-4 max-w-md text-lg text-white/80">A brand, a site, and a growth engine built by strategists, designers, and writers, with AI speeding up content, testing, and lead handling.</p>
            <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
            <Link to="/#pillar-hall" className="mt-4 block text-sm font-semibold text-[#F97316]">Back to the four pillars</Link>
          </div>
          <StaffClip name="hero" dir="marketing" label="Four colleagues gathered around a laptop" className="aspect-[4/3] w-full rounded-2xl border border-[#F97316]" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-semibold">What we handle</h2>
        <p className="mt-3 max-w-2xl text-white/60">Human creativity sets the direction, and AI multiplies the output so budgets go further.</p>
        <p className="mt-2 max-w-2xl text-sm text-white/50">AI generates variants, tests creative, scores leads, and writes reports. Strategists, designers, and writers set the direction, protect the brand, and make the calls.</p>
        <AiStyles />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((item) => (
            <article key={item.title} className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <img src={`/videos/marketing/${item.image}.webp`} alt={item.alt} className="aspect-[16/10] w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/70">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="text-3xl font-semibold">Channels we run</h2>
        <p className="mt-3 max-w-2xl text-white/60">Campaigns run on the channels a client already uses. The marks below name those channels. They are not a partnership.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((item) => (
            <article key={item.name} className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <StaffClip name={item.clip} dir="marketing" label={item.name} className="aspect-[16/10] w-full shrink-0" />
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center gap-2 text-white">
                  {item.mark ? (
                    <span className="logo-chip" aria-hidden="true"><Logo name={item.mark} /></span>
                  ) : null}
                  <h3 className="text-base font-semibold">{item.name}</h3>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/70">{item.line}</p>
                {item.logos ? (
                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 text-white/90">
                    {item.logos.map(([name, label]) => (
                      <span key={name} className={name === 'mailchimp' ? 'logo-chip is-mail' : 'logo-chip'} title={label}>
                        <Logo name={name} label={label} />
                      </span>
                    ))}
                    <span className="text-xs font-semibold tracking-tight">WonderEngine</span>
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="text-3xl font-semibold">How leads come in and where they go</h2>
        <p className="mt-3 max-w-2xl text-white/60">From the channel to a landing page, into the CRM, through scoring and nurture, and on to a sales call.</p>
        <div className="mt-8">
          <ul className="lead-tiles">
            {LEAD_TILES.map(([name, label]) => (
              <li key={name} className="lead-tile">
                <span className="box" aria-hidden="true">
                  <Logo name={name} />
                </span>
                <span className="name">{label}</span>
              </li>
            ))}
          </ul>
          <svg className="lead-fan" viewBox="0 0 1000 36" aria-hidden="true">
            {LEAD_TILES.map((_, index) => {
              const x = ((index + 0.5) / LEAD_TILES.length) * 1000;
              const d = `M ${x} 0 L 78 34`;
              return (
                <g key={d}>
                  <path d={d} />
                  <circle className="dot" r="3.2" fill="#fff" style={{ offsetPath: `path('${d}')`, animationDelay: `${index * 0.15}s` }} />
                </g>
              );
            })}
          </svg>
          <div className="lead-drop" aria-hidden="true"><i /></div>
          <ol className="lead-stages">
            {STAGES.map((stage, index) => (
              <li key={stage.title} className="contents">
                {index > 0 ? <span className="lead-join" aria-hidden="true"><i /><i /></span> : null}
                <div className="lead-stage">
                  <h3>{stage.title}</h3>
                  <StageVisual index={index} />
                  <p>{stage.caption}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="lead-loop">
          <div>
            <svg className="lead-return" viewBox="0 0 1000 28" aria-hidden="true">
              <path d="M980 8 H 36" fill="none" stroke="#F97316" strokeWidth="2" />
              <path d="M36 8 L 52 1 L 52 15 Z" fill="#F97316" />
              <circle className="mover" r="4" cy="0" fill="#fff" />
            </svg>
            <p>Reporting & optimization</p>
          </div>
        </div>
      </section>

      <DemoSection />

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-[#F97316]">HOW WE WORK</p>
          <h2 className="mt-3 text-3xl font-semibold">AI speed. Specialist review.</h2>
          <ol ref={stepsRef} className={drawn ? 'bk-steps is-drawn relative mt-6 space-y-4' : 'bk-steps relative mt-6 space-y-4'}>
            <span className="bk-steps-line" aria-hidden="true"><span /></span>
            {STEPS.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="text-sm font-semibold text-[#F97316]">{index + 1}</span>
                <span>
                  <span className="block font-semibold">{step.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-white/60">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <StaffClip name="steps" dir="marketing" label="A team gathered around a laptop" className="aspect-[4/3] w-full rounded-2xl border border-[#F97316]" />
      </section>

      <section className="bg-[#0B0B0C] px-4 py-14 text-center sm:px-6">
        <h2 className="text-lg font-semibold">The team on this work</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/70">Strategists, writers, designers, developers, and SEO and campaign specialists.</p>
        <ul className="mx-auto mt-8 grid max-w-5xl gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map(([role, text]) => (
            <li key={role} className="rounded-2xl border border-white/10 bg-[#111] p-4">
              <p className="font-semibold">{role}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/70">Clients across the US, UK, Europe, the GCC and India.</p>
      </section>

      <section className="px-4 py-16 text-center sm:px-6">
        <h2 className="text-3xl font-semibold">Talk through a site, a campaign, or a brand</h2>
        <p className="mx-auto mt-3 max-w-lg text-white/65">Tell us where the work stands today. AI can draft. A strategist, designer, or writer reviews before anything is treated as final.</p>
        <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
        <Link to="/#pillar-hall" className="mt-4 block text-sm font-semibold text-[#F97316]">Back to the four pillars</Link>
      </section>
    </main>
  );
}
