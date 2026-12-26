import { Link } from 'react-router-dom';
import { StockPhoto } from '../visuals/StockPhoto';

const CARDS = [
  {
    key: 'learn',
    photo: 'work-learn',
    alt: 'A designer working at a large monitor',
    position: '[&_img]:object-[68%_center]',
    eyebrow: 'E-learning',
    title: 'Storyboards in hours',
    line: 'AI drafts the storyboard; our instructional designers refine it.',
    to: '/elearning-digital-innovation',
    linkLabel: 'Explore e-learning services',
  },
  {
    key: 'books',
    photo: 'work-books',
    alt: 'An accountant reviewing papers at a desk',
    position: '[&_img]:object-center',
    eyebrow: 'Bookkeeping',
    title: 'Invoices to ledger',
    line: 'AI reads and codes invoices; our accountants review every entry.',
    to: '/bookkeeping-accounting-cpa',
    linkLabel: 'Explore bookkeeping & CPA services',
  },
  {
    key: 'staff',
    photo: 'work-staff',
    alt: 'A recruiter interviewing a candidate across a table',
    position: '[&_img]:object-center',
    eyebrow: 'Staff & payroll',
    title: 'Shortlists in minutes',
    line: 'AI screens profiles; our talent specialists make the shortlist.',
    to: '/staff-augmentation-payroll',
    linkLabel: 'Explore staffing & payroll services',
  },
  {
    key: 'brand',
    photo: 'work-brand',
    alt: 'A marketing team seated in front of a large screen',
    position: '[&_img]:object-[70%_40%]',
    eyebrow: 'Digital marketing',
    title: 'Campaigns that convert',
    line: 'AI drafts content and ads; our marketers shape the brand.',
    to: '/digital-marketing-web-brand',
    linkLabel: 'Explore digital marketing services',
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
            <article key={card.key} className="work-card">
              <StockPhoto name={card.photo} alt={card.alt} priority className={`aspect-[16/10] w-full shrink-0 rounded-none ${card.position}`} sizes="(min-width: 768px) 40vw, 100vw" />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#F97316] uppercase">{card.eyebrow}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{card.line}</p>
                <Link to={card.to} className="mt-auto inline-flex min-h-11 items-center pt-3 text-sm font-semibold text-[#F97316] hover:text-[#FDBA74]">{card.linkLabel} →</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
