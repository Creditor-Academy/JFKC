import { Link } from 'react-router-dom';
import { AiStyles, useDrawnOnce } from '../components/bookkeeping/InHouseAi';
import { StaffMini } from '../components/staffing/StaffAi';
import SEO from '../components/SEO';
import { StockPhoto } from '../components/visuals/StockPhoto';

const SERVICES = [
  {
    title: 'Role intake and job posting',
    body: 'Define the role, skills and must-haves, then publish to the right channels. A clear brief at the start saves effort at every later stage.',
    people: 'Recruiters and hiring managers agree the final role brief.',
    photo: 'staff-desk',
    alt: 'A professional at a desk with a laptop and an open notebook',
    ai: 'post',
  },
  {
    title: 'Sourcing',
    body: 'Finding candidates from talent pools, job channels and referrals, with outreach tailored to the role. Sourcing runs on modern applicant tracking and HRIS systems.',
    people: 'Recruiters choose who to approach and personalize the outreach.',
    photo: 'staff-talk',
    alt: 'Two colleagues in conversation at an office table',
    position: '[&_img]:object-[68%_center]',
    ai: 'source',
  },
  {
    title: 'Screening and shortlisting',
    body: 'The AI tool reads applications, compares them to the role’s criteria and surfaces a ranked shortlist with reasons. Recruiters make every final call.',
    people: 'Recruiters review every shortlist and make every hiring decision.',
    photo: 'staff-screen',
    alt: 'Two colleagues reviewing work together on a computer',
    ai: 'screen',
  },
  {
    title: 'Interviews',
    body: 'Scheduling, structured interview kits and scorecards that keep assessments fair and comparable.',
    people: 'Interviewers assess candidates. AI only prepares and summarizes.',
    photo: 'work-staff',
    alt: 'A recruiter interviewing a candidate across a table',
    ai: 'interview',
  },
  {
    title: 'Background verification',
    body: 'Identity, education, employment and reference checks, run with candidate consent and recorded for audit.',
    people: 'Verification specialists review every flag before a decision.',
    photo: 'photo-interview',
    alt: 'Two colleagues talking at a bright office table',
    ai: 'background',
  },
  {
    title: 'Offer and onboarding',
    body: 'Offer letters, document collection, e-signatures and first-day setup, so new people are productive sooner.',
    people: 'HR staff welcome new hires and handle anything sensitive.',
    photo: 'staff-portrait',
    alt: 'A professional seated by an office window with a notebook',
    position: '[&_img]:object-[center_22%]',
    ai: 'onboard',
  },
  {
    title: 'Staff augmentation models',
    body: 'Contract, contract-to-hire and dedicated-team arrangements that flex with demand. Timesheet and engagement data stay with the assignment.',
    people: 'Account managers agree team plans with the client.',
    photo: 'staff-meet',
    alt: 'Three colleagues smiling around a meeting table',
    ai: 'model',
  },
  {
    title: 'Payroll processing',
    body: 'Collecting inputs, calculating pay, issuing payslips and handling disbursement on a reliable calendar. Weekly, every two weeks, and monthly cycles can be set up to match the client’s calendar.',
    people: 'Payroll specialists approve every run before it is paid.',
    photo: 'staff-pay',
    alt: 'A professional in a light shirt and tie, facing the camera',
    position: '[&_img]:object-[center_18%]',
    ai: 'payroll',
  },
  {
    title: 'Payroll compliance',
    body: 'Statutory deductions, filings, records and changes in regulation handled to calendar. Compliance follows the rules of each country where the client’s people are paid.',
    people: 'Compliance specialists interpret rule changes and sign off filings.',
    photo: 'staff-lead',
    alt: 'A professional in a striped jacket, facing the camera',
    position: '[&_img]:object-[center_18%]',
    ai: 'compliance',
  },
];

const STEPS = [
  { title: 'Discovery', text: 'We start from the role to fill and the pay calendar, not a blank requisition.' },
  { title: 'Structure', text: 'Recruiters set the brief, the scorecard and what a person must approve.' },
  { title: 'AI-assisted production', text: 'AI drafts the job post, screens applications, schedules interviews and checks the payroll run.' },
  { title: 'Specialist review', text: 'Recruiters and payroll specialists decide who is hired, what is paid and what is filed.' },
  { title: 'Refinement', text: 'Each layer has an owner, so updates do not send the work back to the start.' },
];

const ROLES = [
  ['Talent acquisition specialists and recruiters', 'Own each hiring brief from intake to offer. A team of 15–20 works with AI.'],
  ['Sourcing specialists', 'Find and engage candidates across talent pools and channels.'],
  ['Technical recruiters', 'Assess specialist and technical roles with hiring managers.'],
  ['Screening coordinators', 'Run first-round screens and keep shortlists moving.'],
  ['Background verification executives', 'Run identity, education, employment and reference checks.'],
  ['Onboarding coordinators', 'Handle offers, documents and first-day setup.'],
  ['HR operations specialists', 'Maintain employee records, policies and lifecycle changes.'],
  ['Payroll specialists', 'Process pay, payslips and disbursements.'],
  ['Compliance and statutory specialists', 'Keep deductions, filings and records compliant.'],
  ['Account and client managers', 'Plan staffing with each client and own service quality.'],
];

const FAQ = [
  {
    q: 'Who decides who is hired?',
    a: 'Recruiters review every shortlist and make every hiring decision. AI reads applications and ranks them with reasons. A person makes the call.',
  },
  {
    q: 'Who approves a payroll run?',
    a: 'Payroll specialists approve every run before it is paid. AI checks inputs and flags unusual changes. It does not release pay on its own.',
  },
  {
    q: 'How does AI fit in?',
    a: 'AI writes job posts, screens applications, schedules interviews and checks payroll runs. JFKC’s talent specialists and payroll specialists decide who is hired, what is paid and what is filed.',
  },
  {
    q: 'Who is this for?',
    a: 'Businesses that are hiring, and organizations that need payroll, compliance and dedicated or contract teams.',
  },
  {
    q: 'Where do you work?',
    a: 'JFKC serves clients across the US, UK, Europe, the GCC and India. Payroll compliance follows the rules of each country where the client’s people are paid.',
  },
];

export default function StaffingPillar() {
  const [stepsRef, drawn] = useDrawnOnce();
  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO
        title="Staffing, Recruitment and Payroll | JFKC"
        description="From the job post to the payslip. JFKC’s 15–20 talent specialists and payroll specialists review every hire and every pay run."
        path="/staff-augmentation-payroll"
        breadcrumbLabel="Staffing"
      />

      <section className="bg-[#0B0B0C]">
        <div className="mx-auto grid min-h-[80vh] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-[#F97316]">STAFFING & PAYROLL</p>
            <h1 className="mt-4 max-w-xl text-4xl font-medium tracking-tight sm:text-5xl">Staffing, Recruitment & Payroll</h1>
            <p className="mt-4 max-w-md text-lg text-white/80">One process from the job post to the payslip. For businesses that are hiring, and for payroll and dedicated-team support.</p>
            <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
            <Link to="/#pillar-hall" className="mt-4 block text-sm font-semibold text-[#F97316]">Back to the four pillars</Link>
          </div>
          <StockPhoto name="staff-group" priority alt="A diverse group of professionals seated along a conference table" className="aspect-[4/3] w-full rounded-2xl border border-[#F97316] [&_img]:object-[22%_42%]" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-semibold">What we handle</h2>
        <p className="mt-3 max-w-2xl text-white/60">AI writes job posts, screens applications, schedules interviews and checks payroll runs. People make every hiring and pay decision.</p>
        <p className="mt-2 max-w-2xl text-sm text-white/50">Each service runs on JFKC’s in-house AI platform, and a specialist reviews every result.</p>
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
                <StaffMini kind={item.ai} />
                <p className="mt-3 text-sm leading-relaxed text-white/50">{item.people}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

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
        <StockPhoto name="staff-round" alt="Three colleagues talking around a conference table" className="aspect-[4/3] w-full rounded-2xl border border-[#F97316]" sizes="(min-width: 1024px) 50vw, 100vw" />
      </section>

      <section className="bg-[#0B0B0C] px-4 py-14 text-center sm:px-6">
        <h2 className="text-lg font-semibold">The team on this work</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/70">15–20 talent acquisition specialists, working with AI, supported by onboarding, HR operations and payroll specialists.</p>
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
        <h2 className="text-3xl font-semibold">Talk through a hire or a pay run</h2>
        <p className="mx-auto mt-3 max-w-lg text-white/65">Tell us the roles you need, or how pay is run today. AI can draft. A specialist reviews before anything is treated as final.</p>
        <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
        <Link to="/#pillar-hall" className="mt-4 block text-sm font-semibold text-[#F97316]">Back to the four pillars</Link>
      </section>
    </main>
  );
}
