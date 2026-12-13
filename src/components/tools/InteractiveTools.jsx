import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AUDIT_QUESTIONS,
  SCENARIO,
  amcChecklist,
  bookkeepingHealth,
  courseOutline,
  deliveryFit,
  hiringBrief,
  lmsFit,
  localizationScope,
  scenarioStep,
  scoreAudit,
  seoChecklist,
} from '../../data/tools/logic.js';

function Actions() {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <Link to="/contact#consult" className="inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">Book a free consultation</Link>
      <Link to="/contact" className="inline-flex min-h-11 items-center rounded-full bg-[#0A0A12] px-4 text-sm font-semibold text-white">Contact</Link>
    </div>
  );
}

function Shell({ title, children }) {
  return (
    <div className="rounded-3xl bg-white p-5 text-[#1F2937] ring-1 ring-slate-200">
      <p className="text-xs font-semibold tracking-[0.16em] text-[#F97316] uppercase">Guidance, not a quote</p>
      <h3 className="mt-2 text-lg font-semibold text-[#0A0A12]">{title}</h3>
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="mt-3 block text-sm font-medium text-[#1F2937]">
      {label}
      <div className="mt-1">{children}</div>
    </label>
  );
}

const inputClass = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm';

export function AuditTool({ onComplete }) {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const submit = (event) => {
    event.preventDefault();
    setResult(scoreAudit(answers));
    onComplete?.();
  };
  return (
    <Shell title="Free AI Audit self-check">
      {result ? (
        <>
          <p className="mt-3 text-sm">Readiness band: <strong>{result.band}</strong> ({result.score} of 100). This is not a maturity certification.</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#475569]">
            {result.recommendations.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="mt-3 text-sm">Book the full free audit if you want a person to review the same ground.</p>
          <Actions />
        </>
      ) : (
        <form onSubmit={submit}>
          {AUDIT_QUESTIONS.map((question) => (
            <fieldset key={question.id} className="mt-3">
              <legend className="text-sm font-medium">{question.prompt}</legend>
              <div className="mt-1 flex flex-wrap gap-3 text-sm">
                {[['0', 'No'], ['1', 'Partly'], ['2', 'Yes']].map(([value, label]) => (
                  <label key={value} className="inline-flex items-center gap-1">
                    <input required type="radio" name={question.id} value={value} onChange={() => setAnswers((current) => ({ ...current, [question.id]: Number(value) }))} />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <button type="submit" className="mt-4 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">See the result</button>
        </form>
      )}
    </Shell>
  );
}

export function BookkeepingTool({ onComplete }) {
  const [result, setResult] = useState(null);
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setResult(bookkeepingHealth({
      transactions: data.get('transactions'),
      entities: Number(data.get('entities')),
      ap: data.get('ap') === 'yes',
      ar: data.get('ar') === 'yes',
      reconcile: data.get('reconcile'),
    }));
    onComplete?.();
  };
  return (
    <Shell title="Monthly bookkeeping health check">
      {result ? (
        <>
          <p className="mt-3 text-sm font-semibold">Gaps in these answers</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{result.gaps.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className="mt-3 text-sm font-semibold">What the service covers</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{result.handles.map((item) => <li key={item}>{item}</li>)}</ul>
          <Actions />
        </>
      ) : (
        <form onSubmit={submit}>
          <Field label="Transactions in a typical month">
            <select name="transactions" className={inputClass} defaultValue="under-100">
              <option value="under-100">Under 100</option>
              <option value="100-500">100 to 500</option>
              <option value="500-plus">More than 500</option>
            </select>
          </Field>
          <Field label="Number of entities">
            <input name="entities" type="number" min="1" max="50" defaultValue="1" className={inputClass} />
          </Field>
          <Field label="Are payables in the monthly routine?">
            <select name="ap" className={inputClass} defaultValue="no"><option value="yes">Yes</option><option value="no">No</option></select>
          </Field>
          <Field label="Are receivables in the monthly routine?">
            <select name="ar" className={inputClass} defaultValue="no"><option value="yes">Yes</option><option value="no">No</option></select>
          </Field>
          <Field label="How often are bank accounts reconciled?">
            <select name="reconcile" className={inputClass} defaultValue="monthly">
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="rarely">Rarely</option>
              <option value="never">Never</option>
            </select>
          </Field>
          <button type="submit" className="mt-4 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">See the checklist</button>
        </form>
      )}
    </Shell>
  );
}

export function OutlineTool({ onComplete }) {
  const [result, setResult] = useState(null);
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setResult(courseOutline({
      topic: data.get('topic'),
      audience: data.get('audience'),
      duration: Number(data.get('duration')),
      format: data.get('format'),
    }));
    onComplete?.();
  };
  return (
    <Shell title="Course outline">
      {result ? (
        <>
          <p className="mt-3 text-sm">{result.formatNote} Planned length from your answer: {result.minutes} minutes.</p>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
            {result.lessons.map((lesson) => <li key={lesson.n}>{lesson.title}</li>)}
          </ol>
          <Actions />
        </>
      ) : (
        <form onSubmit={submit}>
          <Field label="Topic"><input name="topic" required className={inputClass} /></Field>
          <Field label="Audience"><input name="audience" required className={inputClass} /></Field>
          <Field label="Length">
            <select name="duration" className={inputClass} defaultValue="30">
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">60 minutes</option>
              <option value="180">Half day</option>
            </select>
          </Field>
          <Field label="Format">
            <select name="format" className={inputClass} defaultValue="elearning">
              <option value="elearning">eLearning</option>
              <option value="ilt">ILT</option>
              <option value="vilt">VILT</option>
              <option value="blended">Blended</option>
              <option value="micro">Micro-learning</option>
            </select>
          </Field>
          <button type="submit" className="mt-4 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">Build the outline</button>
        </form>
      )}
    </Shell>
  );
}

export function ScenarioTool({ onComplete }) {
  const [nodeId, setNodeId] = useState(SCENARIO.start);
  const [note, setNote] = useState('');
  const node = SCENARIO.nodes[nodeId];
  const pick = (choiceId) => {
    const step = scenarioStep(nodeId, choiceId);
    setNote(step.feedback);
    if (step.done) onComplete?.();
    if (step.nextId) setNodeId(step.nextId);
  };
  return (
    <Shell title="Branching scenario">
      <p className="mt-3 text-sm">{node?.prompt}</p>
      {node?.choices ? (
        <div className="mt-3 flex flex-col gap-2">
          {node.choices.map((choice) => (
            <button key={choice.id} type="button" className="min-h-11 rounded-xl bg-[#FFF7ED] px-3 text-left text-sm font-medium hover:bg-orange-100" onClick={() => pick(choice.id)}>
              {choice.label}
            </button>
          ))}
        </div>
      ) : null}
      {note ? <p className="mt-3 text-sm text-[#475569]">{note}</p> : null}
      <Actions />
    </Shell>
  );
}

export function LocalizationTool({ onComplete }) {
  const [result, setResult] = useState(null);
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setResult(localizationScope({
      languages: data.get('languages'),
      types: data.getAll('types'),
      voice: data.get('voice') === 'on',
      subtitles: data.get('subtitles') === 'on',
    }));
    onComplete?.();
  };
  return (
    <Shell title="Localization readiness">
      {result ? (
        <>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{result.items.map((item) => <li key={item}>{item}</li>)}</ul>
          <Actions />
        </>
      ) : (
        <form onSubmit={submit}>
          <Field label="Languages you want to ask about"><input name="languages" className={inputClass} placeholder="For example, French" /></Field>
          <fieldset className="mt-3 text-sm">
            <legend className="font-medium">Content</legend>
            <label className="mt-1 block"><input type="checkbox" name="types" value="courses" /> Courses</label>
            <label className="block"><input type="checkbox" name="types" value="interface" /> Interface or on-screen text</label>
            <label className="block"><input type="checkbox" name="voice" /> Voice-over</label>
            <label className="block"><input type="checkbox" name="subtitles" /> Subtitles</label>
          </fieldset>
          <button type="submit" className="mt-4 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">Build the checklist</button>
        </form>
      )}
    </Shell>
  );
}

export function HiringTool({ onComplete }) {
  const [result, setResult] = useState(null);
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setResult(hiringBrief({
      role: data.get('role'),
      skills: data.get('skills'),
      seniority: data.get('seniority'),
      location: data.get('location'),
    }));
    onComplete?.();
  };
  return (
    <Shell title="Hiring brief">
      {result ? (
        <>
          <p className="mt-3 text-sm"><strong>{result.role}</strong> · {result.seniority} · {result.location}</p>
          <p className="mt-2 text-sm">Skills: {result.skills.join(', ')}</p>
          <ul className="mt-2 list-disc pl-5 text-sm">{result.notes.map((item) => <li key={item}>{item}</li>)}</ul>
          <Actions />
        </>
      ) : (
        <form onSubmit={submit}>
          <Field label="Role"><input name="role" required className={inputClass} /></Field>
          <Field label="Skills, separated by commas"><input name="skills" className={inputClass} /></Field>
          <Field label="Seniority">
            <select name="seniority" className={inputClass} defaultValue="mid">
              <option value="junior">Junior</option>
              <option value="mid">Mid</option>
              <option value="senior">Senior</option>
              <option value="lead">Lead</option>
            </select>
          </Field>
          <Field label="Location"><input name="location" className={inputClass} /></Field>
          <button type="submit" className="mt-4 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">Build the brief</button>
        </form>
      )}
    </Shell>
  );
}

export function AmcTool({ onComplete }) {
  const [result, setResult] = useState(null);
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setResult(amcChecklist({
      laptops: data.get('laptops') === 'on',
      servers: data.get('servers') === 'on',
      websites: data.get('websites') === 'on',
      software: data.get('software') === 'on',
      helpdesk: data.get('helpdesk') === 'on',
    }));
    onComplete?.();
  };
  return (
    <Shell title="AMC coverage checklist">
      {result ? (
        <>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{result.items.map((item) => <li key={item}>{item}</li>)}</ul>
          <Actions />
        </>
      ) : (
        <form onSubmit={submit} className="mt-3 text-sm">
          {[['laptops', 'Laptops and desktops'], ['servers', 'Servers and networking'], ['websites', 'Websites'], ['software', 'Software and licences'], ['helpdesk', 'Helpdesk']].map(([name, label]) => (
            <label key={name} className="mt-1 block"><input type="checkbox" name={name} /> {label}</label>
          ))}
          <button type="submit" className="mt-4 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">Build the checklist</button>
        </form>
      )}
    </Shell>
  );
}

export function SeoTool({ onComplete }) {
  const [result, setResult] = useState(null);
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const answers = {};
    seoChecklist().questions.forEach((question) => {
      answers[question.id] = data.get(question.id) === 'yes';
    });
    setResult(seoChecklist(answers));
    onComplete?.();
  };
  const questions = seoChecklist().questions;
  return (
    <Shell title="SEO checklist">
      {result ? (
        <>
          <p className="mt-3 text-sm">{result.score} of {result.total} answers were yes. This is not a ranking.</p>
          <ul className="mt-2 list-disc pl-5 text-sm">{result.fixes.map((item) => <li key={item}>{item}</li>)}</ul>
          <Actions />
        </>
      ) : (
        <form onSubmit={submit}>
          {questions.map((question) => (
            <fieldset key={question.id} className="mt-3">
              <legend className="text-sm">{question.prompt}</legend>
              <label className="mr-3 text-sm"><input required type="radio" name={question.id} value="yes" /> Yes</label>
              <label className="text-sm"><input type="radio" name={question.id} value="no" /> No</label>
            </fieldset>
          ))}
          <button type="submit" className="mt-4 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">See fixes</button>
        </form>
      )}
    </Shell>
  );
}

export function LmsTool({ onComplete }) {
  const [result, setResult] = useState(null);
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setResult(lmsFit({
      learners: data.get('learners'),
      scorm: data.get('scorm') === 'on',
      xapi: data.get('xapi') === 'on',
      haveLms: data.get('haveLms'),
      integrations: data.get('integrations'),
    }));
    onComplete?.();
  };
  return (
    <Shell title="LMS requirements">
      {result ? (
        <>
          <ul className="mt-3 list-disc pl-5 text-sm">{result.items.map((item) => <li key={item}>{item}</li>)}</ul>
          <Actions />
        </>
      ) : (
        <form onSubmit={submit}>
          <Field label="Who are the learners?"><input name="learners" className={inputClass} /></Field>
          <Field label="Do you already have an LMS?">
            <select name="haveLms" className={inputClass} defaultValue="yes">
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="unsure">Not sure</option>
            </select>
          </Field>
          <label className="mt-2 block text-sm"><input type="checkbox" name="scorm" /> SCORM</label>
          <label className="block text-sm"><input type="checkbox" name="xapi" /> xAPI</label>
          <Field label="Integrations to discuss"><input name="integrations" className={inputClass} /></Field>
          <button type="submit" className="mt-4 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">See requirements</button>
        </form>
      )}
    </Shell>
  );
}

export function DeliveryTool({ onComplete }) {
  const [result, setResult] = useState(null);
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setResult(deliveryFit({
      setting: data.get('setting'),
      live: data.get('live') === 'yes',
      practice: data.get('practice') === 'yes',
    }));
    onComplete?.();
  };
  return (
    <Shell title="Delivery format">
      {result ? (
        <>
          <p className="mt-3 text-sm">Suggested format: <strong>{result.format}</strong>. {result.note}</p>
          <Actions />
        </>
      ) : (
        <form onSubmit={submit}>
          <Field label="Where are the learners?">
            <select name="setting" className={inputClass} defaultValue="desk">
              <option value="desk">At a desk or on a phone</option>
              <option value="room">In one room</option>
              <option value="remote">Remote, live together</option>
              <option value="job">On the job</option>
            </select>
          </Field>
          <Field label="Does a facilitator need to be live?">
            <select name="live" className={inputClass} defaultValue="no"><option value="no">No</option><option value="yes">Yes</option></select>
          </Field>
          <Field label="Do they need practice as well as the live session?">
            <select name="practice" className={inputClass} defaultValue="no"><option value="no">No</option><option value="yes">Yes</option></select>
          </Field>
          <button type="submit" className="mt-4 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">See a format</button>
        </form>
      )}
    </Shell>
  );
}

export const TOOL_VIEWS = {
  audit: AuditTool,
  bookkeeping: BookkeepingTool,
  outline: OutlineTool,
  scenario: ScenarioTool,
  localization: LocalizationTool,
  hiring: HiringTool,
  amc: AmcTool,
  seo: SeoTool,
  lms: LmsTool,
  delivery: DeliveryTool,
};
