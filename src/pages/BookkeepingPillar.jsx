import { Link } from 'react-router-dom';
import { AiMini, AiStyles, useDrawnOnce } from '../components/bookkeeping/InHouseAi';
import SEO from '../components/SEO';
import { TextLinkList } from '../components/site/DarkPage';
import { faqSchemaFromItems, pillarServiceSchema } from '../data/schema';
import { StockPhoto } from '../components/visuals/StockPhoto';
import { bookkeepingCountryList } from '../data/bookkeepingCountries';

const SERVICES = [
  {
    title: 'Core bookkeeping and clean-up',
    body: 'Transaction coding, ledger maintenance, chart-of-accounts set-up and month-end close. Catch-up and clean-up projects bring neglected books back to a reliable state.',
    people: 'Accountants approve codes and resolve anything the AI flags.',
    photo: 'tile-books',
    alt: 'An accountant working through documents with a calculator and a laptop',
    position: '[&_img]:object-[center_28%]',
    ai: 'capture',
  },
  {
    title: 'Accounts payable',
    body: 'Invoice intake, coding, approval routing, payment runs and vendor statement checks. Keeps cash timing under control and suppliers on schedule.',
    people: 'Finance staff approve payments. AI never releases money on its own.',
    photo: 'acct-talk',
    alt: 'Two colleagues talking through notes at an office table',
    ai: 'payable',
  },
  {
    title: 'Accounts receivable',
    body: 'Invoicing, cash application, aging review and collections follow-up. Helps clients get paid on time and see what is outstanding.',
    people: 'Account managers decide who to contact and how, and send the final wording.',
    photo: 'books-review',
    alt: 'Two colleagues talking through notes on a whiteboard',
    ai: 'receivable',
  },
  {
    title: 'Reconciliations',
    body: 'Bank, credit card and balance-sheet account reconciliations on a regular cycle, with exceptions explained.',
    people: 'Accountants investigate and clear every exception.',
    photo: 'acct-statement',
    alt: 'Hands reviewing a bank statement beside a laptop and a calculator',
    ai: 'reconcile',
  },
  {
    title: 'Payroll accounting',
    body: 'Payroll journal entries, liability and benefit reconciliations, and reporting that ties payroll back to the ledger.',
    people: 'Accountants review variances and post corrections.',
    photo: 'acct-payroll',
    alt: 'Two colleagues in conversation at a bright office table',
    ai: 'payroll',
  },
  {
    title: 'Financial statements and reporting',
    body: 'Profit and loss, balance sheet, cash flow and management reports delivered on a fixed schedule, with budget-versus-actual views.',
    people: 'Accountants check every figure and finalize the commentary.',
    photo: 'books-meeting',
    alt: 'Professionals reviewing papers and laptops around a meeting table',
    ai: 'report',
  },
  {
    title: 'Tax preparation support',
    body: 'Organized workpapers, schedules, sales-tax data and year-end packages that make tax filing smoother. Accounting and CPA professionals prepare filing-ready packages and work alongside the client’s tax filer.',
    people: 'JFKC’s accounting and CPA professionals review every package before it goes for filing.',
    photo: 'acct-return',
    alt: 'A calculator and a magnifying glass on tax forms',
    ai: 'tax',
  },
  {
    title: 'CPA and advisory services',
    body: 'Audit preparation support, budgeting, cash-flow forecasting and finance guidance for decision makers.',
    people: 'Advisors interpret the models and make the recommendations.',
    photo: 'acct-advisor',
    alt: 'An advisor standing in front of a whiteboard of figures',
    position: '[&_img]:object-[center_30%]',
    ai: 'variance',
  },
  {
    title: 'Bookkeeping staffing and engagement models',
    body: 'Choose how to work: a dedicated bookkeeper, a small team, white-label support for accounting practices, a project-based clean-up or seasonal peak cover.',
    people: 'Experienced professionals do the work. AI makes them faster and more consistent.',
    photo: 'books-team',
    alt: 'A diverse group of colleagues standing together in an office',
    position: '[&_img]:object-top',
    ai: 'queue',
  },
];

const STEPS = [
  { title: 'Discovery', text: 'We start from the books and what the close needs to show.' },
  { title: 'Structure', text: 'Accountants set the chart of accounts, the close calendar and what gets reviewed.' },
  { title: 'AI-assisted production', text: 'AI reads documents, matches transactions, checks variances and drafts reports.' },
  { title: 'Specialist review', text: 'Accountants approve entries, clear exceptions and stand behind every report.' },
  { title: 'Refinement', text: 'Each layer has an owner, so updates do not send the work back to the start.' },
];

const ROLES = [
  ['Accounting and CPA professionals', 'Own accuracy, close the books and stand behind every report. A team of 20–25 works with AI.'],
  ['Bookkeepers', 'Maintain ledgers and code day-to-day transactions.'],
  ['AP and AR specialists', 'Manage invoices, payments, collections and cash application.'],
  ['Reconciliation and reporting analysts', 'Reconcile accounts and prepare financial statements.'],
  ['Tax preparation specialists', 'Prepare filing-ready packages and schedules.'],
  ['Client finance managers', 'Lead each engagement and advise decision makers.'],
];

const FAQ = [
  {
    q: 'Who signs off the numbers?',
    a: 'JFKC’s 20–25 accounting and CPA professionals review exceptions, approve entries and stand behind every report. AI captures and drafts. An accountant owns the result.',
  },
  {
    q: 'Who is this for?',
    a: 'Businesses that need day-to-day bookkeeping and reporting, and accounting practices that want white-label support, a dedicated bookkeeper, a small team, a clean-up project or seasonal cover.',
  },
  {
    q: 'How does AI fit in?',
    a: 'AI reads documents, matches transactions, checks variances and drafts reports. An accountant reviews every result. AI never releases a payment on its own.',
  },
  {
    q: 'Where do you work?',
    a: 'JFKC serves clients across the US, UK, Europe, the GCC and India.',
  },
];

const JOURNAL_LINKS = [
  {
    to: '/blog/cpa-services-for-small-businesses',
    label: 'CPA Services for Small Businesses: A Practical Guide to Better Financial Management',
  },
  {
    to: '/blog/delayed-financial-reporting-ca-ai',
    label: 'Problem vs. Solution: Delayed Financial Visibility vs. Timely CA + AI Reporting',
  },
  {
    to: '/blog/jfkc-hybrid-model-ai-chartered-accountant-oversight',
    label: 'How the JFKC Hybrid Model Works: AI Efficiency + Chartered Accountant Oversight',
  },
  {
    to: '/blog/ca-ai-bookkeeping-international-business',
    label: 'Problem vs. Solution: Why International Businesses Are Moving to CA + AI Bookkeeping',
  },
  {
    to: '/blog/month-end-close-checklist',
    label: 'Month-End Close Checklist for Small Businesses',
  },
  {
    to: '/blog/outsourced-bookkeeping-what-to-expect',
    label: 'Outsourced Bookkeeping: What Small Businesses Should Expect',
  },
];

export default function BookkeepingPillar() {
  const [stepsRef, drawn] = useDrawnOnce();
  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO
        title="Outsourced Bookkeeping, Accounting & CPA Services | JFKC"
        description="Outsourced bookkeeping, AP and AR, reconciliations and CPA support for businesses and accounting firms in the US, UK and GCC. Accountants review every entry."
        path="/bookkeeping-accounting-cpa"
        breadcrumbLabel="Bookkeeping"
        jsonLd={[
          pillarServiceSchema({
            name: 'Bookkeeping, Accounting & CPA Services',
            description: 'Accounting expertise, with the routine work automated. For businesses that need the books kept, and white-label support for accounting practices.',
            path: '/bookkeeping-accounting-cpa',
          }),
          faqSchemaFromItems(FAQ),
        ]}
      />

      <section className="bg-[#0B0B0C]">
        <div className="mx-auto grid min-h-[80vh] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-[#F97316]">BOOKKEEPING & CPA</p>
            <h1 className="mt-4 max-w-xl text-4xl font-medium tracking-tight sm:text-5xl">Bookkeeping, Accounting & CPA Services</h1>
            <p className="mt-4 max-w-md text-lg text-white/80">Accounting expertise, with the routine work automated. For businesses that need the books kept, and white-label support for accounting practices.</p>
            <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
            <Link to="/#pillar-hall" className="mt-4 block text-sm font-semibold text-[#F97316]">Back to the four pillars</Link>
          </div>
          <StockPhoto name="work-books" priority alt="An accountant reviewing papers at a desk with a laptop and a calculator" className="aspect-[4/3] w-full rounded-2xl border border-[#F97316]" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-semibold">What we handle</h2>
        <p className="mt-3 max-w-2xl text-white/60">AI reads documents, matches transactions and drafts reports. Accountants review every entry and stand behind the numbers. The same team supports businesses directly and accounting firms that need a back office.</p>
        <p className="mt-2 max-w-2xl text-sm text-white/50">Each service runs on JFKC’s in-house AI platform, and an accountant reviews every result.</p>
        <AiStyles />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((item) => (
            <article key={item.title} className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <StockPhoto
                name={item.photo}
                alt={item.alt}
                className={`aspect-[16/10] w-full shrink-0 rounded-none ${item.position || ''}`}
                sizes="(min-width: 1024px) 30vw, 100vw"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/70">{item.body}</p>
                <AiMini kind={item.ai} />
                <p className="mt-3 text-sm leading-relaxed text-white/50">{item.people}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-[#F97316]">HOW WE WORK</p>
          <h2 className="mt-3 text-3xl font-semibold">AI speed. Accountant review.</h2>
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
        <StockPhoto name="books-meeting" alt="Professionals reviewing papers and laptops around a meeting table" className="aspect-[4/3] w-full rounded-2xl border border-[#F97316]" sizes="(min-width: 1024px) 50vw, 100vw" />
      </section>

      <section className="bg-[#0B0B0C] px-4 py-14 text-center sm:px-6">
        <h2 className="text-lg font-semibold">The team on this work</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/70">20–25 accounting and CPA professionals, working with AI, supported by bookkeepers and reviewers.</p>
        <ul className="mx-auto mt-8 grid max-w-5xl gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map(([role, text]) => (
            <li key={role} className="rounded-2xl border border-white/10 bg-[#111] p-4">
              <p className="font-semibold">{role}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/70">Clients across the US, UK, Europe, the GCC and India. Leading cloud accounting platforms, plus AI document capture and reconciliation.</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="text-3xl font-semibold">Bookkeeping by region</h2>
        <p className="mt-3 max-w-2xl text-white/60">The same reviewed bookkeeping service, described for the records and reporting that businesses in each region ask about.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {bookkeepingCountryList.map((item) => (
            <li key={item.path} className="rounded-2xl border border-white/10 bg-[#111] p-5">
              <Link to={item.path} className="text-lg font-semibold text-[#F97316]">{item.title.replace(' | JFKC', '')}</Link>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{item.description}</p>
            </li>
          ))}
        </ul>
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

      <TextLinkList title="Journal" links={JOURNAL_LINKS} />

      <section className="px-4 py-16 text-center sm:px-6">
        <h2 className="text-3xl font-semibold">Talk through the books</h2>
        <p className="mx-auto mt-3 max-w-lg text-white/65">Tell us how the books are kept today, whether you run a business or an accounting firm. AI can draft. An accountant reviews before anything is treated as final.</p>
        <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
        <Link to="/#pillar-hall" className="mt-4 block text-sm font-semibold text-[#F97316]">Back to the four pillars</Link>
      </section>
    </main>
  );
}
