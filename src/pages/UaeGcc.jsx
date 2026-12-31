import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { TextLinkList } from '../components/site/DarkPage';
import { StockPhoto } from '../components/visuals/StockPhoto';
import { faqSchemaFromItems, organizationSchema, SITE_ORIGIN } from '../data/schema';

const PATH = '/uae-gcc';
const TITLE = 'E-Learning and Bookkeeping Support in UAE and GCC | JFKC';
const DESCRIPTION =
  'E-learning development, course localization and outsourced bookkeeping for businesses in the UAE and GCC. Ask about Arabic and English. Free consultation.';

const GCC_COUNTRIES = [
  'United Arab Emirates',
  'Saudi Arabia',
  'Qatar',
  'Kuwait',
  'Bahrain',
  'Oman',
];

const ELEARNING = [
  ['Custom e-learning courses', 'Interactive courses built from your brief and packaged as SCORM or xAPI for the LMS you already use.'],
  ['Instructor-led and virtual training', 'In-person programmes and live online sessions, with the supporting materials built for each.'],
  ['Microlearning and gamification', 'Short single-objective lessons, plus points, levels and challenges for training people need to finish.'],
  ['Branching scenarios and explainer video', 'Decision-based stories and short videos that show learners how a process works.'],
  ['Course localization', 'Adapting an existing course for another language and audience: text, examples, images, narration and layout.'],
  ['Specialist review', 'AI drafts storyboards, scripts and assessments. Instructional designers set the goals and sign off every course.'],
];

const BOOKKEEPING = [
  ['Monthly bookkeeping', 'Day-to-day transactions coded and the ledger kept up to date in your accounting software.'],
  ['Payables and receivables', 'Supplier invoices, payments, customer invoicing and collections follow-up.'],
  ['Bank reconciliations', 'Bank and card accounts reconciled on a regular cycle, with exceptions explained.'],
  ['Financial reporting', 'Monthly profit and loss, balance sheet and cash-flow reports for decision makers.'],
  ['Year-end and tax-ready records', 'Organized workpapers and schedules that your tax agent or auditor can work from.'],
  ['Engagement models', 'A dedicated bookkeeper, a small team, white-label support for accounting practices, a clean-up project or seasonal cover.'],
];

const STEPS = [
  ['Consultation', 'Tell us your countries, teams, languages and what you need delivered. We confirm scope before any work starts.'],
  ['Structure', 'Instructional designers or accountants set the objectives, the close calendar or the course structure.'],
  ['AI-assisted production', 'AI drafts course content and translations, or reads documents and matches transactions.'],
  ['Specialist review', 'A person checks and approves the work before it is treated as final.'],
];

const FAQ = [
  {
    q: 'Does JFKC work with businesses in the UAE and other GCC countries?',
    a: 'Yes. JFKC serves clients across the US, UK, Europe and the GCC. Work is delivered remotely, and the scope, timelines and meeting times are agreed during the consultation.',
  },
  {
    q: 'Can you produce Arabic and English versions of a course?',
    a: 'Course localization is part of JFKC’s e-learning services. Tell us the languages you need during the consultation and we will confirm what is possible for your course. Arabic reads right to left, so layout, navigation and on-screen text need to be checked as well as translated.',
  },
  {
    q: 'Do you build courses for the LMS we already use?',
    a: 'Courses can be packaged as SCORM or xAPI so they can run in a learning management system you already use.',
  },
  {
    q: 'What bookkeeping support is available for GCC businesses?',
    a: 'Monthly bookkeeping, payables and receivables, bank reconciliations, financial reporting and year-end support, with accounting professionals reviewing the work. Tax filing itself stays with your tax agent; JFKC prepares organized records they can work from.',
  },
  {
    q: 'How do we get started?',
    a: 'Book a free consultation through the contact page. Share your country, the service you need and any deadlines, and the team will come back with a proposed scope.',
  },
];

const RELATED = [
  { to: '/elearning-digital-innovation', label: 'E-learning, Digital Innovation & Content Creation' },
  { to: '/bookkeeping-accounting-cpa', label: 'Bookkeeping, Accounting & CPA Services' },
  { to: '/elearning-portfolio', label: 'E-learning portfolio' },
  { to: '/bookkeeping-services-uae', label: 'Bookkeeping services in Dubai and the UAE' },
  { to: '/blog/elearning-localization-guide', label: 'eLearning Localization: Translating Training for Global Teams' },
  { to: '/blog/outsourced-bookkeeping-what-to-expect', label: 'Outsourced Bookkeeping: What Small Businesses Should Expect' },
  { to: '/blog/ca-ai-bookkeeping-international-business', label: 'Why International Businesses Are Moving to CA + AI Bookkeeping' },
  { to: '/blog/custom-e-learning-vs-off-the-shelf-training', label: 'Custom E-Learning vs. Off-the-Shelf Training' },
];

const areaServed = GCC_COUNTRIES.map((name) => ({ '@type': 'Country', name }));

const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: organizationSchema.name,
  alternateName: organizationSchema.alternateName,
  url: organizationSchema.url,
  logo: organizationSchema.logo,
  email: organizationSchema.email,
  areaServed,
};

const serviceLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'E-learning development, course localization and outsourced bookkeeping for the UAE and GCC',
  serviceType: 'E-learning development, course localization and outsourced bookkeeping',
  description: DESCRIPTION,
  url: `${SITE_ORIGIN}${PATH}`,
  areaServed,
  provider: { '@type': 'Organization', name: organizationSchema.name, url: organizationSchema.url },
};

function CardGrid({ items }) {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([title, body]) => (
        <article key={title} className="rounded-2xl border border-white/10 bg-[#111] p-5">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/70">{body}</p>
        </article>
      ))}
    </div>
  );
}

export default function UaeGcc() {
  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        breadcrumbLabel="UAE & GCC"
        jsonLd={[organizationLd, serviceLd, faqSchemaFromItems(FAQ)]}
      />

      <section className="bg-[#0B0B0C]">
        <div className="mx-auto grid min-h-[70vh] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-[#F97316]">UAE AND GCC</p>
            <h1 className="mt-4 max-w-xl text-3xl font-medium tracking-tight sm:text-4xl">
              E-learning, course localization and bookkeeping support for UAE and GCC businesses
            </h1>
            <p className="mt-4 max-w-md text-lg text-white/80">
              JF Knowledge Centre builds training courses, adapts them for new languages and audiences, and keeps the books for businesses in the UAE, Saudi Arabia, Qatar, Kuwait, Bahrain and Oman. AI drafts. A person reviews before anything is treated as final.
            </p>
            <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
          </div>
          <StockPhoto name="work-learn" priority alt="A person working on a course at a large monitor" className="aspect-[4/3] w-full rounded-2xl border border-[#F97316]" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-semibold">E-learning development for GCC teams</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-white/70">
          Onboarding, compliance, product and process training built around your goals and your people. See the full list on the <Link className="font-semibold text-[#F97316] hover:text-[#FDBA74]" to="/elearning-digital-innovation">e-learning services page</Link> and sample courses in the <Link className="font-semibold text-[#F97316] hover:text-[#FDBA74]" to="/elearning-portfolio">portfolio</Link>.
        </p>
        <CardGrid items={ELEARNING} />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h2 className="text-3xl font-semibold">Arabic and English versions of your training</h2>
        <p className="mt-4 leading-relaxed text-white/70">
          Many GCC organisations train mixed teams, so the same course often needs more than one language. Localization covers more than translation: examples, images, names, units and narration need to fit the audience, and right-to-left languages such as Arabic need the layout, navigation and on-screen text checked as well.
        </p>
        <p className="mt-4 leading-relaxed text-white/70">
          Tell us which languages you need during the consultation and we will confirm the scope for your course. Our guide to <Link className="font-semibold text-[#F97316] hover:text-[#FDBA74]" to="/blog/elearning-localization-guide">eLearning localization</Link> explains the process step by step.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-semibold">Outsourced bookkeeping and accounting support</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-white/70">
          Clean, reconciled books and monthly reports for owner-managed businesses, startups and accounting practices. AI reads documents and matches transactions; accounting professionals review the entries and stand behind the reports. More on the <Link className="font-semibold text-[#F97316] hover:text-[#FDBA74]" to="/bookkeeping-accounting-cpa">bookkeeping, accounting and CPA page</Link>.
        </p>
        <CardGrid items={BOOKKEEPING} />
        <p className="mt-8 max-w-3xl leading-relaxed text-white/70">
          For businesses in Dubai, Abu Dhabi and Sharjah, see our page on <Link className="font-semibold text-[#F97316] hover:text-[#FDBA74]" to="/bookkeeping-services-uae">bookkeeping services in the UAE</Link>, including records for VAT and corporate tax.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <p className="text-sm font-semibold tracking-[0.16em] text-[#F97316]">HOW WE WORK</p>
        <h2 className="mt-3 text-3xl font-semibold">From first call to reviewed work</h2>
        <ol className="mt-6 space-y-4">
          {STEPS.map(([title, text], index) => (
            <li key={title} className="grid grid-cols-[2rem_1fr] gap-3">
              <span className="text-sm font-semibold text-[#F97316]">{index + 1}</span>
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-white/60">{text}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-white/70">
          Also available: <Link className="font-semibold text-[#F97316] hover:text-[#FDBA74]" to="/staff-augmentation-payroll">staff augmentation and payroll</Link> and <Link className="font-semibold text-[#F97316] hover:text-[#FDBA74]" to="/digital-marketing-web-brand">digital marketing, web and brand</Link>.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-semibold">Frequently Asked Questions</h2>
        <dl className="mt-6 space-y-5">
          {FAQ.map((item) => (
            <div key={item.q}>
              <dt className="font-semibold text-white">{item.q}</dt>
              <dd className="mt-2 leading-relaxed text-white/70">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <TextLinkList title="Related services and guides" links={RELATED} />

      <section className="px-4 py-16 text-center sm:px-6">
        <h2 className="text-3xl font-semibold">Talk to us about your UAE or GCC project</h2>
        <p className="mx-auto mt-3 max-w-lg text-white/65">Share your country, the service you need and your timeline. We will confirm scope before any work starts.</p>
        <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
      </section>
    </main>
  );
}
