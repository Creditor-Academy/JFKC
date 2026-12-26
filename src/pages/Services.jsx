import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { PILLARS } from '../data/pillars';
import { PillarOrbit } from '../components/home/PillarOrbit';

const SUMMARIES = {
  'elearning-digital-innovation':
    'We design and build custom courses, microlearning, simulations and explainer video, and convert classroom material for online use. Instructional designers set the learning goals and sign off every course. Finished courses can be packaged for the LMS you already use, in SCORM or xAPI.',
  'cpa-bookkeeping':
    'We keep day-to-day books, reconcile accounts, manage payables and receivables, and prepare month-end reports for businesses and accounting practices. Software reads and matches the documents. An accountant reviews the entries before you rely on a report.',
  'recruitment-staffing':
    'We help you hire permanent, contract or temporary team members, and run payroll for the people you employ. AI sorts applications and checks payroll inputs. Recruiters decide who proceeds, and payroll specialists approve each run.',
  'digital-marketing':
    'We create websites, SEO content, paid campaigns, social media and brand copy, and connect them to lead capture and reporting. Strategists, designers and writers set the direction and check each claim before it is published.',
};

const Services = () => (
  <main className="bg-[#05050c] text-white">
    <SEO {...seo.services} />
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-xs font-semibold tracking-[0.22em] text-[#FB923C]">FOUR PILLARS</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-medium tracking-tight sm:text-5xl">E-learning, bookkeeping, staffing and marketing services</h1>
      <PillarOrbit />
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {PILLARS.map((pillar) => (
          <li key={pillar.slug} className="flex flex-col rounded-2xl border border-white/10 bg-[#111] p-5">
            <h2 className="text-lg font-semibold">
              <Link to={pillar.to} className="text-[#FDBA74] hover:text-[#F97316]">{pillar.name}</Link>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{SUMMARIES[pillar.slug]}</p>
          </li>
        ))}
      </ul>
    </section>
  </main>
);

export default Services;
