import { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AiStyles, useDrawnOnce } from '../components/bookkeeping/InHouseAi';
import { StaffClip } from '../components/staffing/StaffClip';
import SEO from '../components/SEO';
import { faqSchemaFromItems, pillarServiceSchema } from '../data/schema';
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
    video: {
      title: 'Website templates designed and built by JFKC',
      src: '/videos/marketing/website-creation.mp4',
      poster: '/videos/marketing/website-creation.jpg',
    },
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
    video: {
      title: 'Paid campaigns that turn spend into leads',
      src: '/videos/marketing/paid-campaigns.mp4',
      poster: '/videos/marketing/paid-campaigns.jpg',
    },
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
    imageWidth: 960,
    imageHeight: 1200,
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
  ['facebook', 'Facebook'],
  ['instagram', 'Instagram'],
  ['x', 'X'],
  ['pinterest', 'Pinterest'],
  ['quora', 'Quora'],
  ['tiktok', 'TikTok'],
  ['youtube', 'YouTube'],
  ['whatsapp', 'WhatsApp'],
  ['meta', 'Meta ads'],
  ['googleads', 'Google Ads'],
  ['web', 'Website / SEO'],
  ['email', 'Email'],
  ['webinar', 'Webinars & events'],
  ['referrals', 'Referrals'],
];

const STAGES = [
  { n: '01', icon: 'form', title: 'Landing page & forms', pills: ['Form', 'Page'], caption: 'Visitors land on a page and send a form.' },
  { n: '02', icon: 'crm', title: 'CRM', pills: ['New', 'Qualified', 'Won'], caption: 'Leads land in a pipeline such as WonderEngine or HubSpot.' },
  { n: '03', icon: 'score', title: 'AI lead scoring', pills: ['Hot', 'Warm', 'Cold'], caption: 'AI scores every lead on fit and intent; a strategist reviews hot leads the same day.' },
  { n: '04', icon: 'mail', title: 'Nurture', pills: ['Email', 'SMS', 'Retargeting'], caption: 'Email, SMS, and retargeting keep warm leads moving.' },
  { n: '05', icon: 'cal', title: 'Sales call booked', pills: ['Booked'], caption: 'A person books the sales call.' },
  { n: '06', icon: 'trophy', title: 'Customer', pills: ['Won'], caption: 'Won work becomes a customer.' },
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

const FAQ = [
  {
    q: 'What does the digital marketing service cover?',
    a: 'Website creation, SEO and organic campaigns, paid campaigns, social media, brand building and copywriting, lead generation and funnel design, and analytics and reporting. You can start with one service and add others later.',
  },
  {
    q: 'Can you guarantee a first-page ranking on Google?',
    a: 'No. Rankings depend on the site, the offer, the competition and Google itself, so JFKC does not promise a position. We agree the work, the pages and the measures at the start, and report on them regularly.',
  },
  {
    q: 'How does AI fit in?',
    a: 'AI drafts copy, creative variants, keyword clusters and lead summaries. Strategists, designers and writers set the direction and review the work before it is published.',
  },
  {
    q: 'Can you work with our existing website and channels?',
    a: 'Yes. We start from the brand, the site and the channels you already use, then decide with you what to keep, improve or rebuild.',
  },
  {
    q: 'Where do you work?',
    a: 'JFKC serves clients across the US, UK, Europe, the GCC and India.',
  },
];

const FLOW_CSS = `
.logo-chip { width: 28px; height: 28px; border-radius: 8px; background: #fff; display: grid; place-items: center; flex: none; }
.logo-chip svg { width: 16px; height: 16px; }
.logo-chip.is-mail { background: #241C15; }
.lead-panel { border: 1px solid rgba(255,255,255,.1); border-radius: 12px; background: #111; padding: 22px 20px 18px; }
.lead-panel h3 { margin: 0 0 18px; text-align: center; font-size: 13px; font-weight: 650; letter-spacing: .12em; text-transform: uppercase; color: #FDBA74; }
.lead-tiles { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px 12px; list-style: none; margin: 0; padding: 0; }
.lead-tile { display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; min-width: 0; flex: 0 0 calc((100% - 7 * 12px) / 8); }
.lead-tile .box { width: 64px; height: 64px; border-radius: 12px; background: #fff; display: grid; place-items: center; }
.lead-tile .box svg { width: 36px; height: 36px; }
.lead-tile .name { font-size: 11px; font-weight: 650; line-height: 1.25; min-height: 2.5em; color: rgba(255,255,255,.82); }
.lead-drop { position: relative; height: 52px; margin: 8px auto 4px; width: 2px; background: #F97316; }
.lead-drop i { position: absolute; left: -3px; width: 8px; height: 8px; border-radius: 99px; background: #fff; box-shadow: 0 0 8px #F97316; animation: lead-y 1.6s linear infinite; }
.lead-drop svg { position: absolute; left: 50%; bottom: -2px; transform: translateX(-50%); background: #0B0B0C; }
.journey { display: grid; grid-template-columns: 1fr 22px 1fr 22px 1fr 22px 1fr 22px 1fr 22px 1fr; align-items: stretch; list-style: none; margin: 8px 0 0; padding: 0; }
.lead-card { border: 1px solid rgba(255,255,255,.1); border-radius: 12px; background: #111; padding: 14px 12px 16px; display: flex; flex-direction: column; gap: 8px; min-width: 0; height: 100%; }
.lead-card .top { display: flex; align-items: center; justify-content: space-between; }
.lead-card .badge { font-size: 11px; font-weight: 700; letter-spacing: .06em; color: #F97316; }
.lead-card .ico { width: 22px; height: 22px; color: #F97316; }
.lead-card h3 { margin: 0; min-height: 2.5em; font-size: 14px; font-weight: 650; line-height: 1.25; }
.lead-pills { display: flex; flex-wrap: wrap; gap: 4px; min-height: 22px; }
.lead-pills b { font-size: 10px; font-weight: 700; letter-spacing: .02em; border-radius: 99px; padding: 2px 6px; background: rgba(255,255,255,.08); color: rgba(255,255,255,.8); }
.lead-pills b.hot { background: rgba(249,115,22,.2); color: #FDBA74; }
.lead-card p { margin: 0; margin-top: auto; color: rgba(255,255,255,.62); font-size: 12px; line-height: 1.45; }
.lead-chev { position: relative; display: flex; align-items: center; justify-content: center; }
.lead-chev::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: rgba(249,115,22,.9); }
.lead-chev svg { position: relative; background: #0B0B0C; }
.lead-return { margin-top: 18px; }
.lead-return svg.arc { display: block; width: 100%; height: 48px; }
.lead-return p { margin: 2px 0 0; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 13px; font-weight: 650; color: #FDBA74; }
.lead-return p svg { width: 16px; height: 16px; flex: none; }
@keyframes lead-y { from { top: 0; } to { top: calc(100% - 10px); } }
@media (max-width: 1100px) {
  .lead-tile { flex-basis: calc((100% - 4 * 12px) / 5); }
  .journey { grid-template-columns: 1fr 1fr; gap: 14px; }
  .lead-chev { display: none; }
  .lead-card h3 { min-height: 0; }
}
@media (max-width: 700px) {
  .lead-tiles { gap: 14px 8px; }
  .lead-tile { flex-basis: calc((100% - 2 * 8px) / 3); }
  .lead-tile .box { width: 52px; height: 52px; }
  .lead-tile .box svg { width: 28px; height: 28px; }
  .journey { display: flex; flex-direction: column; gap: 14px; padding-left: 40px; position: relative; }
  .journey::before { content: ""; position: absolute; left: 19px; top: 22px; bottom: 22px; width: 1px; background: rgba(249,115,22,.9); }
  .lead-card { position: relative; }
  .lead-card .top { justify-content: flex-start; }
  .lead-card .badge { position: absolute; left: -33px; top: 14px; width: 26px; height: 26px; border-radius: 99px; background: #0B0B0C; border: 1px solid #F97316; display: grid; place-items: center; font-size: 9px; }
}
@media (prefers-reduced-motion: reduce) {
  .lead-drop i { animation: none; top: 8px; }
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
  facebook: '#0866FF',
  whatsapp: '#25D366',
};

const TIKTOK = 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z';
const YOUTUBE = [
  'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z',
  'M9.545 15.568V8.432L15.818 12l-6.273 3.568z',
];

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
  if (name === 'youtube') {
    return (
      <svg {...shared}>
        <path fill="#FF0000" d={YOUTUBE[0]} />
        <path fill="#fff" d={YOUTUBE[1]} />
      </svg>
    );
  }
  if (name === 'tiktok') {
    return (
      <svg {...shared}>
        <path fill="#25F4EE" d={TIKTOK} transform="translate(-0.55 0.4)" />
        <path fill="#FE2C55" d={TIKTOK} transform="translate(0.55 -0.3)" />
        <path fill="#000" d={TIKTOK} />
      </svg>
    );
  }
  if (name === 'webinar') {
    return (
      <svg {...shared}>
        <rect x="3" y="5" width="13" height="13" rx="2" fill="none" stroke="#F97316" strokeWidth="1.6" />
        <path d="M6 3.5v3M13 3.5v3M3 9h13" fill="none" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="15.2" y="11" width="3.2" height="5" rx="1.6" fill="#F97316" />
        <path d="M16.8 16v1.6M15.2 18.2h3.2" fill="none" stroke="#F97316" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'referrals') {
    return (
      <svg {...shared}>
        <circle cx="9" cy="8" r="2.2" fill="none" stroke="#F97316" strokeWidth="1.6" />
        <circle cx="16" cy="8.6" r="1.7" fill="none" stroke="#F97316" strokeWidth="1.6" />
        <path d="M4.2 18.2c.5-2.7 2.3-4.1 4.8-4.1s4.3 1.4 4.8 4.1" fill="none" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M13.6 14.4c1.1-.4 2.2-.5 3.2-.1 1.3.6 2.1 1.7 2.4 3.4" fill="none" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  const even = name === 'linkedin' || name === 'quora' || name === 'facebook' || name === 'whatsapp';
  return (
    <svg {...shared}>
      <path fill={BRAND_FILL[name]} fillRule={even ? 'evenodd' : undefined} d={MARKS[name]} />
    </svg>
  );
}

function StageIcon({ name }) {
  const common = { viewBox: '0 0 24 24', className: 'ico', fill: 'none', stroke: 'currentColor', strokeWidth: '1.6', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (name === 'form') {
    return <svg {...common}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>;
  }
  if (name === 'crm') {
    return <svg {...common}><ellipse cx="12" cy="6" rx="7" ry="2.5" /><path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" /><path d="M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" /></svg>;
  }
  if (name === 'score') {
    return <svg {...common}><path d="M12 3.5 13.6 8h4.7l-3.8 2.8 1.5 4.6L12 12.7 8 15.4l1.5-4.6L5.7 8h4.7z" /></svg>;
  }
  if (name === 'mail') {
    return <svg {...common}><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4.5 7.5 7.5 5.5 7.5-5.5" /></svg>;
  }
  if (name === 'cal') {
    return <svg {...common}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3.5v3M16 3.5v3M4 10h16" /></svg>;
  }
  return (
    <svg {...common}>
      <path d="M8 4h8v4.5a4 4 0 0 1-8 0V4z" />
      <path d="M8 6H5.2A2.2 2.2 0 0 0 7.2 9.2" />
      <path d="M16 6h2.8A2.2 2.2 0 0 1 16.8 9.2" />
      <path d="M12 12.5V16" />
      <path d="M9 20h6" />
      <path d="M10 16h4l.6 4h-5.2z" />
    </svg>
  );
}

function CardMedia({ item }) {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  if (!item.video) {
    return (
      <img
        src={`/videos/marketing/${item.image}.webp`}
        alt={item.alt}
        width={item.imageWidth || 960}
        height={item.imageHeight || 640}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full shrink-0 object-cover"
      />
    );
  }
  const start = () => {
    const el = videoRef.current;
    if (!el || started) return;
    el.controls = true;
    el.src = item.video.src;
    setStarted(true);
    el.play();
  };
  return (
    <div className="relative aspect-[16/10] w-full shrink-0 bg-[#0B0B0C]">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster={item.video.poster}
        preload="none"
        playsInline
        controls={started}
        aria-label={item.video.title}
      />
      {started ? null : (
        <button
          type="button"
          className="absolute inset-0 flex items-center justify-center"
          aria-label={`Play ${item.video.title}`}
          onClick={start}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F97316]" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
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
        title="Digital Marketing, SEO & Website Creation | JFKC"
        description="Website creation, SEO, paid campaigns, social media, branding and lead generation from strategists, designers and writers. Book a free consultation."
        path="/digital-marketing-web-brand"
        breadcrumbLabel="Digital Marketing"
        jsonLd={[pillarServiceSchema({
          name: 'Digital Marketing, Website Creation & Brand Building',
          description: 'A brand, a site, and a growth engine built by strategists, designers, and writers, with AI speeding up content, testing, and lead handling.',
          path: '/digital-marketing-web-brand',
        }), faqSchemaFromItems(FAQ)]}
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
              <CardMedia item={item} />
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
        <div className="lead-panel mt-8">
          <h3>Where leads come from</h3>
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
        </div>
        <div className="lead-drop" aria-hidden="true">
          <i />
          <svg width="14" height="10" viewBox="0 0 14 10"><path d="M1 1.5 L7 8 L13 1.5" fill="none" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <ol className="journey">
          {STAGES.map((stage, index) => (
            <li key={stage.title} className="contents">
              {index > 0 ? (
                <span className="lead-chev" aria-hidden="true">
                  <svg width="10" height="12" viewBox="0 0 10 12"><path d="M1.5 1 L7.5 6 L1.5 11" fill="none" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              ) : null}
              <article className="lead-card">
                <div className="top">
                  <span className="badge">{stage.n}</span>
                  <StageIcon name={stage.icon} />
                </div>
                <h3>{stage.title}</h3>
                <div className="lead-pills">
                  {stage.pills.map((pill) => (
                    <b key={pill} className={pill === 'Hot' ? 'hot' : undefined}>{pill}</b>
                  ))}
                </div>
                <p>{stage.caption}</p>
              </article>
            </li>
          ))}
        </ol>
        <div className="lead-return">
          <svg className="arc" viewBox="0 0 800 52" aria-hidden="true">
            <path d="M760 6 C 760 42, 48 42, 48 8" fill="none" stroke="#F97316" strokeWidth="1.5" />
            <path d="M48 8 L58 2 L60 14 Z" fill="#F97316" />
          </svg>
          <p>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 12a8 8 0 0 1 13.5-5.8L20 8" />
              <path d="M20 4v4h-4" />
              <path d="M20 12a8 8 0 0 1-13.5 5.8L4 16" />
              <path d="M4 20v-4h4" />
            </svg>
            Reporting & optimization
          </p>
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

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h2 className="text-3xl font-semibold">Questions</h2>
        <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {FAQ.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="cursor-pointer text-base font-semibold">{item.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{item.a}</p>
            </details>
          ))}
        </div>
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
