import { useState } from 'react';

const ROLES = {
  payroll: {
    label: 'Payroll coordinator',
    skills: ['Payroll calendars', 'Timesheet checks', 'A person signs the file'],
    people: ['Sample candidate A — payroll calendars', 'Sample candidate B — timesheets', 'Sample candidate C — held for a person'],
  },
  design: {
    label: 'Learning designer',
    skills: ['Storyboards', 'SCORM packaging', 'A person decides who proceeds'],
    people: ['Sample candidate A — storyboards', 'Sample candidate B — SCORM', 'Sample candidate C — held for a person'],
  },
};

export function StaffSample() {
  const [role, setRole] = useState('payroll');
  const [step, setStep] = useState('brief');
  const current = ROLES[role];
  return (
    <article className="glass rounded-3xl p-4">
      <h3 className="text-sm font-semibold text-[#FDBA74]">Staff sample · not a live search</h3>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Sample role">
        {Object.entries(ROLES).map(([id, item]) => (
          <button key={id} type="button" aria-pressed={role === id} className={`min-h-11 rounded-full px-3 text-sm font-semibold ${role === id ? 'bg-[#F97316]' : 'bg-white/10'}`} onClick={() => { setRole(id); setStep('brief'); }}>
            {item.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-white/75">Sample brief. Sort the skills, then prepare a shortlist. A person decides who proceeds.</p>
      {step === 'brief' ? (
        <button type="button" className="mt-3 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold" onClick={() => setStep('skills')}>Sort the sample brief</button>
      ) : null}
      {step !== 'brief' ? (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/80" aria-live="polite">
          {current.skills.map((item) => <li key={item}>{item}</li>)}
        </ul>
      ) : null}
      {step === 'skills' ? (
        <button type="button" className="mt-3 min-h-11 rounded-full bg-white/10 px-4 text-sm font-semibold" onClick={() => setStep('list')}>Prepare a sample shortlist</button>
      ) : null}
      {step === 'list' ? (
        <ol className="mt-3 space-y-1 text-sm text-white/80">
          {current.people.map((item) => <li key={item}>{item}</li>)}
        </ol>
      ) : null}
      <p className="mt-4 text-sm text-white/70">Sample week: 40 regular hours, 2 overtime hours. A person checks the payroll file. This is not a payroll result.</p>
    </article>
  );
}
