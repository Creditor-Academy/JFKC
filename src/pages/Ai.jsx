import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { PILLARS } from '../data/pillars';

const teammates = [
  ['Website & SEO', 'Drafts page structure and search notes.', 'A marketer reviews before anything is published.'],
  ['Digital Marketing & Social', 'Drafts campaign ideas and social posts.', 'A marketer approves the plan.'],
  ['Email Marketing & Market Research', 'Drafts research notes and email outlines.', 'A specialist checks the facts before sending.'],
  ['Instructional Design', 'Drafts outlines and storyboard notes. Storyline and Articulate are the published authoring tools.', 'An instructional designer reviews the draft.'],
  ['Human Resources', 'Sorts role notes and drafts internal briefs.', 'A recruiter reviews them. A person decides who proceeds.'],
  ['Admin & Operations', 'Drafts checklists and routine summaries.', 'An operations colleague reviews them.'],
  ['Development & Engineering', 'Drafts technical notes and checklists.', 'An engineer reviews the work.'],
  ['Client Support', 'The site assistants answer only from published pages.', 'A person handles anything the assistant cannot.'],
];

const flow = ['Brief', 'AI drafts', 'Expert review', 'Delivery', 'AI-assisted reporting'];

const Ai = () => (
  <main className="bg-[#07070d] text-white">
    <SEO {...seo.ai} />
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <p className="text-xs font-semibold tracking-[0.2em] text-[#FB923C] uppercase">AI at JFKC</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-medium tracking-tight sm:text-5xl">An AI-enabled organisation, powered by Grok Bot</h1>
      <p className="mt-4 max-w-2xl text-lg text-white/75">
        AI teammates help our team draft, research, automate, and report. A person reviews every deliverable.
      </p>
    </section>

    <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6" aria-labelledby="operating-model">
      <h2 id="operating-model" className="text-2xl font-semibold">AI operating model</h2>
      <p className="mt-2 text-sm text-white/70">The hub is the JFKC team plus Grok Bot. Each node is a teammate, and a person still owns the review.</p>
      <div className="mt-8 rounded-3xl border border-white/10 bg-[#12121a] p-6">
        <p className="text-center text-sm font-semibold tracking-wide text-[#FDBA74]">JFKC team + Grok Bot</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {teammates.map(([name, does, human]) => (
            <li key={name} className="rounded-2xl border border-white/10 bg-[#0A0A12] p-4">
              <h3 className="font-semibold">{name}</h3>
              <p className="mt-2 text-sm text-white/75">{does}</p>
              <p className="mt-2 text-sm text-[#FDBA74]">Human review: {human}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6" aria-labelledby="project-flow">
      <h2 id="project-flow" className="text-2xl font-semibold">How a project flows</h2>
      <ol className="mt-6 grid gap-3 sm:grid-cols-5">
        {flow.map((step, index) => (
          <li key={step} className="rounded-2xl border border-[#F97316]/40 bg-[#12121a] p-4">
            <p className="text-xs font-semibold text-[#FB923C]">0{index + 1}</p>
            <p className="mt-2 text-sm font-semibold">{step}</p>
          </li>
        ))}
      </ol>
    </section>

    <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6" aria-labelledby="responsible">
      <h2 id="responsible" className="text-2xl font-semibold">Responsible AI</h2>
      <ul className="mt-4 space-y-2 text-sm text-white/80">
        <li>Human review on every deliverable.</li>
        <li>Client data handled confidentially.</li>
        <li>No client data used to train public models.</li>
      </ul>
    </section>

    <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
      <h2 className="text-2xl font-semibold">The four pillars</h2>
      <ul className="mt-4 space-y-2 text-sm">
        {PILLARS.map((pillar) => (
          <li key={pillar.slug}>
            <Link className="text-[#FDBA74] hover:underline" to={pillar.to}>{pillar.name}</Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/contact#consult" className="inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">Book a free consultation</Link>
        <Link to="/#audit" className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-white ring-1 ring-white/20">Free AI audit</Link>
      </div>
      <p className="mt-8 text-xs text-white/50">Grok Bot is a product of its respective owner; JFKC uses it as a customer.</p>
    </section>
  </main>
);

export default Ai;
