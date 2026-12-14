import { useEffect, useRef, useState } from 'react';

function Check() {
  return (
    <span className="bai-check" aria-hidden="true">
      <svg viewBox="0 0 12 12" width="9" height="9">
        <path d="M2 6.2 4.6 8.8 10 3.2" fill="none" stroke="#0B0B0C" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function Review({ step, label }) {
  return (
    <p className={`bai-review ${step}`}>
      <Check />
      {label}
    </p>
  );
}

function useInView() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => setOn(entry.isIntersecting), { threshold: 0.55 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, on];
}

function Post() {
  return (
    <>
      <p className="bai-row s0"><span className="bai-k">Role</span><span>Example Analyst</span></p>
      <p className="bai-row s1"><span className="bai-k">Must-have</span><span>Example skill</span></p>
      <p className="bai-status s2"><Check /> Job post drafted</p>
      <Review step="s3" label="Recruiter review" />
    </>
  );
}

function Source() {
  return (
    <>
      <p className="bai-row s0"><span>Example Candidate A</span><span className="bai-k">Talent pool</span></p>
      <p className="bai-note s1">Outreach drafted for the Example Analyst role.</p>
      <Review step="s2" label="Recruiter review" />
    </>
  );
}

function Screen() {
  return (
    <>
      <p className="bai-row s0"><span>Example Candidate A</span><span>On shortlist</span></p>
      <p className="bai-row s1"><span>Example Candidate B</span><span className="bai-flag">Needs review</span></p>
      <p className="bai-status s2"><Check /> Shortlist ready</p>
      <Review step="s3" label="Recruiter review" />
    </>
  );
}

function Interview() {
  return (
    <>
      <p className="bai-row s0"><span className="bai-k">Role</span><span>Example Analyst</span></p>
      <p className="bai-row s1"><span className="bai-k">Time</span><span>Tue 10:00</span></p>
      <p className="bai-status s2"><Check /> Scorecard drafted</p>
      <Review step="s3" label="Recruiter review" />
    </>
  );
}

function Background() {
  return (
    <>
      <p className="bai-status s0"><Check /> Identity</p>
      <p className="bai-status s1"><Check /> Employment</p>
      <p className="bai-row s2"><span>Example Candidate B</span><span className="bai-flag">Flagged</span></p>
      <Review step="s3" label="Specialist review" />
    </>
  );
}

function Onboard() {
  return (
    <>
      <p className="bai-status s0"><Check /> Offer letter</p>
      <p className="bai-status s1"><Check /> Documents</p>
      <p className="bai-status s2"><Check /> First day</p>
      <Review step="s3" label="HR review" />
    </>
  );
}

function Model() {
  return (
    <>
      <p className="bai-row s0"><span>Example Analyst</span><span className="text-[#F97316]">Dedicated team</span></p>
      <p className="bai-row s1"><span>Timesheet</span><span className="text-[#F97316]">AI</span></p>
      <p className="bai-row s2"><span>Peak cover</span><span className="text-[#F97316]">Team</span></p>
      <Review step="s3" label="Account manager review" />
    </>
  );
}

function Payroll() {
  return (
    <>
      <p className="bai-row s0"><span>Example Employee A</span><span>Gross $4,800</span></p>
      <p className="bai-row s1"><span className="bai-k">Taxes</span><span>$720</span></p>
      <p className="bai-row s2"><span>Net</span><span>$4,080 · Posted</span></p>
      <p className="bai-row s3"><span>Example Employee B</span><span className="bai-flag">Review</span></p>
      <Review step="s4" label="Payroll specialist review" />
    </>
  );
}

function Compliance() {
  return (
    <>
      <p className="bai-status s0"><Check /> Deduction record</p>
      <p className="bai-status s1"><Check /> Filing deadline</p>
      <p className="bai-row s2"><span>Example filing</span><span className="bai-flag">Needs review</span></p>
      <Review step="s3" label="Compliance specialist review" />
    </>
  );
}

const SCENES = {
  post: Post,
  source: Source,
  screen: Screen,
  interview: Interview,
  background: Background,
  onboard: Onboard,
  model: Model,
  payroll: Payroll,
  compliance: Compliance,
};

export function StaffMini({ kind }) {
  const Scene = SCENES[kind];
  const [ref, on] = useInView();
  return (
    <div ref={ref} className={on ? 'bai is-on bai-window mt-4' : 'bai bai-window mt-4'}>
      <div className="bai-bar">
        <span className="bai-dots" aria-hidden="true"><i /><i /><i /></span>
        In-house AI
      </div>
      <div className="bai-body">
        <Scene />
      </div>
    </div>
  );
}
