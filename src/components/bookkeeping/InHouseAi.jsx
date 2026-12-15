import { useEffect, useRef, useState } from 'react';

const STEP_CSS = Array.from({ length: 8 }, (_, index) => {
  const start = 16 + index * 7;
  const show = start + 6;
  return `.bai.is-on .s${index}{animation:bai-s${index} 5.6s ease infinite}@keyframes bai-s${index}{0%,${start}%{opacity:0}${show}%,96%{opacity:1}100%{opacity:0}}`;
}).join('');

const WORD_CSS = ['Example', 'Co.', 'closed', 'March', 'ahead', 'of', 'expenses.'].map((word, index) => {
  const start = (42 + index * 4).toFixed(1);
  const show = (46 + index * 4).toFixed(1);
  return `.bai.is-on .w${index}{animation:bai-w${index} 5.6s linear infinite}@keyframes bai-w${index}{0%,${start}%{opacity:0}${show}%,96%{opacity:1}100%{opacity:0}}`;
});

const CSS = `
.bai-window {
  background: #121214;
  border: 1px solid rgba(249, 115, 22, 0.35);
  border-radius: 12px;
  box-shadow: 0 0 18px rgba(249, 115, 22, 0.12);
  overflow: hidden;
  min-width: 0;
}
.bai-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: #0e0e10;
  font-size: 12px;
  font-weight: 600;
}
.bai-dots { display: flex; gap: 4px; }
.bai-dots i { width: 6px; height: 6px; border-radius: 99px; background: #F97316; display: block; }
.bai-body {
  min-height: 196px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
}
.bai-receipt {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #1a1a1d;
  padding: 8px 10px;
}
.bai-scan {
  position: absolute;
  left: 0; right: 0; top: 0;
  height: 2px;
  background: #F97316;
  box-shadow: 0 0 10px #F97316;
  opacity: 0;
}
.bai-row, .bai-line { display: flex; justify-content: space-between; gap: 8px; }
.bai-k { color: rgba(255, 255, 255, 0.45); }
.bai-pair {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 22px minmax(0, 1fr);
  align-items: center;
  gap: 4px;
}
.bai-cell {
  min-width: 0;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 7px;
  padding: 4px 6px;
  background: #0e0e10;
}
.bai-cell strong { display: block; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bai-bridge {
  width: 100%;
  height: 2px;
  border-radius: 99px;
  background: #F97316;
  box-shadow: 0 0 8px rgba(249, 115, 22, 0.7);
  transform-origin: left center;
}
.bai-bridge.is-gap { transform: scaleX(0.4); }
.bai-chart { display: flex; align-items: flex-end; gap: 6px; height: 72px; }
.bai-col { flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 4px; }
.bai-grow {
  width: 100%;
  height: var(--h);
  border-radius: 4px 4px 2px 2px;
  background: rgba(255, 255, 255, 0.16);
  transform-origin: bottom;
}
.bai-grow.is-spike { background: #F97316; box-shadow: 0 0 12px rgba(249, 115, 22, 0.75); }
.bai-note { border-left: 2px solid #F97316; padding-left: 8px; color: rgba(255, 255, 255, 0.75); line-height: 1.4; }
.bai-status, .bai-review { display: flex; align-items: center; gap: 6px; font-weight: 600; }
.bai-review { color: #F97316; margin-top: auto; }
.bai-check {
  width: 14px; height: 14px; border-radius: 99px; background: #F97316;
  display: inline-grid; place-items: center; flex: none;
}
.bai-flag { color: #F97316; font-size: 10px; font-weight: 700; }
.bk-steps-line {
  position: absolute; left: 0.72rem; top: 0.35rem; bottom: 0.35rem; width: 2px;
  background: rgba(255, 255, 255, 0.12);
}
.bk-steps-line > span {
  display: block; width: 100%; height: 100%; background: #F97316; transform-origin: top; transform: scaleY(0);
  box-shadow: 0 0 10px rgba(249, 115, 22, 0.6);
}
.bk-steps.is-drawn .bk-steps-line > span { animation: bk-fill 2.6s ease forwards; }
.bk-steps li > span:first-child { position: relative; z-index: 1; background: #0B0B0C; }
.bai.is-on .bai-receipt { animation: bai-slide 5.6s ease infinite; }
.bai.is-on .bai-scan { animation: bai-scan 5.6s linear infinite; }
.bai.is-on .bai-bridge { animation: bai-bridge 5.6s ease infinite; }
.bai.is-on .bai-bridge.is-gap { animation-name: bai-gap; }
.bai.is-on .bai-grow { animation: bai-grow 5.6s ease infinite; }
.bai.is-on .bai-grow.is-spike { animation-name: bai-spike; }
@keyframes bai-slide { 0% { transform: translateX(-110%); opacity: 0; } 14%, 96% { transform: none; opacity: 1; } 100% { transform: translateX(-110%); opacity: 0; } }
@keyframes bai-scan { 0%, 16% { opacity: 0; transform: translateY(0); } 22% { opacity: 1; } 40% { opacity: 1; transform: translateY(36px); } 48%, 100% { opacity: 0; } }
@keyframes bai-bridge { 0%, 18% { transform: scaleX(0); } 36%, 96% { transform: scaleX(1); } 100% { transform: scaleX(0); } }
@keyframes bai-gap { 0%, 18% { transform: scaleX(0); } 36%, 96% { transform: scaleX(0.4); } 100% { transform: scaleX(0); } }
@keyframes bai-grow { 0%, 10% { transform: scaleY(0); } 32%, 96% { transform: scaleY(1); } 100% { transform: scaleY(0); } }
@keyframes bai-spike {
  0%, 10% { transform: scaleY(0); box-shadow: none; }
  32% { transform: scaleY(1); box-shadow: none; }
  44%, 96% { transform: scaleY(1); box-shadow: 0 0 12px rgba(249, 115, 22, 0.75); }
  100% { transform: scaleY(0); box-shadow: none; }
}
@keyframes bk-fill { from { transform: scaleY(0); } to { transform: scaleY(1); } }
@media (prefers-reduced-motion: reduce) {
  .bai.is-on .bai-receipt,
  .bai.is-on .bai-scan,
  .bai.is-on .bai-bridge,
  .bai.is-on .bai-grow,
  .bai.is-on [class*="s"],
  .bai.is-on [class*="w"],
  .bk-steps.is-drawn .bk-steps-line > span { animation: none !important; }
  .bai-scan { opacity: 0; }
  .bk-steps-line > span { transform: scaleY(1); }
}
${STEP_CSS}
${WORD_CSS.join('')}
`;

function Check() {
  return (
    <span className="bai-check" aria-hidden="true">
      <svg viewBox="0 0 12 12" width="9" height="9">
        <path d="M2 6.2 4.6 8.8 10 3.2" fill="none" stroke="#0B0B0C" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function Review({ step = 's6' }) {
  return (
    <p className={`bai-review ${step}`}>
      <Check />
      Accountant review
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

function Capture() {
  return (
    <>
      <div className="bai-receipt">
        <span className="bai-scan" aria-hidden="true" />
        <p className="text-[10px] tracking-wide text-white/45">INVOICE · Example Co.</p>
        <p className="font-semibold">Example Vendor</p>
      </div>
      <p className="bai-row s0"><span className="bai-k">Vendor</span><span>Example Vendor</span></p>
      <p className="bai-row s1"><span className="bai-k">Date</span><span>Mar 12</span></p>
      <p className="bai-row s2"><span className="bai-k">Amount</span><span>$1,240</span></p>
      <p className="bai-row s3"><span className="bai-k">Category</span><span>Supplies</span></p>
      <p className="bai-status s4"><Check /> Posted to ledger</p>
      <Review step="s5" />
    </>
  );
}

function Payable() {
  return (
    <>
      <p className="bai-row s0"><span className="bai-k">Invoice</span><span>Example Vendor · $860</span></p>
      <p className="bai-row s1"><span className="bai-k">Purchase order</span><span>PO-1042 · $860</span></p>
      <p className="bai-status s2"><Check /> Matched</p>
      <p className="bai-status s3"><Check /> Approval queued</p>
      <Review step="s4" />
    </>
  );
}

function Receivable() {
  return (
    <>
      <p className="bai-row s0"><span>Example Client A</span><span className="bai-k">30 days · $2,400</span></p>
      <p className="bai-row s1"><span>Example Client B</span><span className="bai-k">60 days · $1,100</span></p>
      <p className="bai-note s2">Reminder drafted: please send the open balance for Example Co.</p>
      <Review step="s3" />
    </>
  );
}

function Reconcile() {
  const rows = [
    ['Example Vendor', '$1,240', false],
    ['Example Rent', '$3,200', false],
    ['Example Transfer', '$640', true],
  ];
  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)_22px_minmax(0,1fr)] text-[10px] uppercase tracking-wide text-white/40">
        <span>Bank feed</span><span /><span>Ledger</span>
      </div>
      {rows.map(([name, amount, gap]) => (
        <div className="bai-pair" key={name}>
          <div className="bai-cell"><strong>{name}</strong><span className="bai-k">{amount}</span></div>
          <span className={gap ? 'bai-bridge is-gap' : 'bai-bridge'} aria-hidden="true" />
          <div className="bai-cell">
            <strong>{name}</strong>
            <span className="flex items-center justify-between">
              <span className="bai-k">{amount}</span>
              {gap ? <span className="bai-flag s2">Review</span> : <span className="s1"><Check /></span>}
            </span>
          </div>
        </div>
      ))}
      <Review step="s3" />
    </>
  );
}

function Payroll() {
  return (
    <>
      <p className="bai-row s0"><span>Wages</span><span>$18,000 · Posted</span></p>
      <p className="bai-row s1"><span>Taxes</span><span>$2,400 · Posted</span></p>
      <p className="bai-row s2"><span>Benefits</span><span>$1,600 · Reconciled</span></p>
      <Review step="s3" />
    </>
  );
}

const BARS = [['Jan', '22px'], ['Feb', '28px'], ['Mar', '24px'], ['Apr', '52px', true], ['May', '30px']];
const WORDS = ['Example', 'Co.', 'closed', 'March', 'ahead', 'of', 'expenses.'];

function Report() {
  return (
    <>
      <p className="text-[10px] tracking-wide text-white/45">P&L · Example Co. · March</p>
      <p className="bai-row s0"><span className="bai-k">Revenue</span><span>$48,000</span></p>
      <p className="bai-row s1"><span className="bai-k">Expenses</span><span>$31,000</span></p>
      <p className="bai-row s2"><span>Net income</span><span>$17,000</span></p>
      <p className="bai-note">
        {WORDS.map((word, index) => <span key={word} className={`w${index}`}>{word} </span>)}
      </p>
      <p className="bai-status s4"><Check /> Ready for review</p>
      <Review step="s5" />
    </>
  );
}

function Tax() {
  return (
    <>
      <p className="bai-status s0"><Check /> W-2s gathered</p>
      <p className="bai-status s1"><Check /> Sales-tax file</p>
      <p className="bai-status s2"><Check /> Ledger tie-out</p>
      <p className="bai-status s3"><Check /> Schedule drafted</p>
      <Review step="s4" />
    </>
  );
}

function Variance() {
  return (
    <>
      <div className="bai-chart" aria-hidden="true">
        {BARS.map(([month, height, spike]) => (
          <div className="bai-col" key={month}>
            <div className={spike ? 'bai-grow is-spike' : 'bai-grow'} style={{ '--h': height }} />
            <span className="text-[10px] text-white/45">{month}</span>
          </div>
        ))}
      </div>
      <p className="bai-note s2">Explain variance: Example Co. expenses stepped up in April.</p>
      <Review step="s3" />
    </>
  );
}

function Queue() {
  const rows = [['Clean-up', 'AI'], ['Month-end', 'Team'], ['White-label', 'Team']];
  return (
    <>
      {rows.map(([task, owner], index) => (
        <p className="bai-row" key={task}>
          <span>{task}</span>
          <span className={`s${index} font-semibold text-[#F97316]`}>{owner}</span>
        </p>
      ))}
      <Review step="s3" />
    </>
  );
}

const SCENES = {
  capture: Capture,
  payable: Payable,
  receivable: Receivable,
  reconcile: Reconcile,
  payroll: Payroll,
  report: Report,
  tax: Tax,
  variance: Variance,
  queue: Queue,
};

export function AiStyles() {
  return <style>{CSS}</style>;
}

export function AiMini({ kind }) {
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

export function useDrawnOnce() {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || drawn) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setDrawn(true);
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [drawn]);
  return [ref, drawn];
}
