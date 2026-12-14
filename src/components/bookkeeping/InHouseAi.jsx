import { useEffect, useRef, useState } from 'react';

const CSS = `
.bai-window {
  background: #121214;
  border: 1px solid rgba(249, 115, 22, 0.35);
  border-radius: 16px;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.04), 0 0 28px rgba(249, 115, 22, 0.14);
  overflow: hidden;
  min-width: 0;
}
.bai-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: #0e0e10;
}
.bai-dots { display: flex; gap: 5px; }
.bai-dots i {
  width: 7px;
  height: 7px;
  border-radius: 99px;
  background: rgba(249, 115, 22, 0.85);
  display: block;
}
.bai-body { padding: 14px; min-height: 292px; display: flex; flex-direction: column; gap: 10px; }
.bai-receipt {
  position: relative;
  overflow: hidden;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #1a1a1d;
  padding: 10px 12px;
}
.bai-scan {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 2px;
  background: #F97316;
  box-shadow: 0 0 12px #F97316;
  opacity: 0;
}
.bai-fields { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }
.bai-fields li, .bai-line {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
}
.bai-k { color: rgba(255, 255, 255, 0.45); }
.bai-pair {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr);
  align-items: center;
  gap: 6px;
  font-size: 12px;
}
.bai-cell {
  min-width: 0;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 6px 8px;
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
.bai-chart {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  height: 120px;
  padding: 8px 4px 0;
}
.bai-col { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; justify-content: flex-end; }
.bai-grow {
  width: 100%;
  border-radius: 6px 6px 2px 2px;
  background: rgba(255, 255, 255, 0.16);
  height: var(--h);
  transform-origin: bottom;
}
.bai-grow.is-spike {
  background: #F97316;
  box-shadow: 0 0 16px rgba(249, 115, 22, 0.75);
}
.bai-note {
  border-left: 2px solid #F97316;
  padding-left: 8px;
  color: rgba(255, 255, 255, 0.75);
  font-size: 13px;
  line-height: 1.45;
}
.bai-status, .bai-review {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
}
.bai-review { color: #F97316; margin-top: auto; }
.bai-check {
  width: 16px;
  height: 16px;
  border-radius: 99px;
  background: #F97316;
  display: inline-grid;
  place-items: center;
  flex: none;
}
.bai-flag {
  color: #F97316;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
}
.bk-steps-line {
  position: absolute;
  left: 0.72rem;
  top: 0.35rem;
  bottom: 0.35rem;
  width: 2px;
  background: rgba(255, 255, 255, 0.12);
}
.bk-steps-line > span {
  display: block;
  width: 100%;
  height: 100%;
  background: #F97316;
  transform-origin: top;
  transform: scaleY(0);
  box-shadow: 0 0 10px rgba(249, 115, 22, 0.6);
}
.bk-steps.is-drawn .bk-steps-line > span { animation: bk-fill 2.6s ease forwards; }
.bk-steps li > span:first-child { position: relative; z-index: 1; background: #0B0B0C; }

.bai.is-on .bai-receipt { animation: bai-slide 5.6s ease infinite; }
.bai.is-on .bai-scan { animation: bai-scan 5.6s linear infinite; }
.bai.is-on .bai-f1 { animation: bai-f1 5.6s ease infinite; }
.bai.is-on .bai-f2 { animation: bai-f2 5.6s ease infinite; }
.bai.is-on .bai-f3 { animation: bai-f3 5.6s ease infinite; }
.bai.is-on .bai-f4 { animation: bai-f4 5.6s ease infinite; }
.bai.is-on .bai-posted { animation: bai-posted 5.6s ease infinite; }
.bai.is-on .bai-review { animation: bai-review 5.6s ease infinite; }
.bai.is-on .bai-bridge { animation: bai-bridge 5.6s ease infinite; }
.bai.is-on .bai-bridge.is-gap { animation-name: bai-gap; }
.bai.is-on .bai-ok { animation: bai-ok 5.6s ease infinite; }
.bai.is-on .bai-flag { animation: bai-flag 5.6s ease infinite; }
.bai.is-on .bai-grow { animation: bai-grow 5.6s ease infinite; }
.bai.is-on .bai-grow.is-spike { animation-name: bai-spike; }
.bai.is-on .bai-explain { animation: bai-explain 5.6s ease infinite; }
.bai.is-on .bai-l1 { animation: bai-l1 5.6s ease infinite; }
.bai.is-on .bai-l2 { animation: bai-l2 5.6s ease infinite; }
.bai.is-on .bai-l3 { animation: bai-l3 5.6s ease infinite; }
.bai.is-on .bai-l4 { animation: bai-l4 5.6s ease infinite; }
.bai.is-on .bai-ready { animation: bai-ready 5.6s ease infinite; }

@keyframes bai-slide {
  0% { transform: translateX(-108%); opacity: 0; }
  12%, 96% { transform: none; opacity: 1; }
  100% { transform: translateX(-108%); opacity: 0; }
}
@keyframes bai-scan {
  0%, 14% { transform: translateY(0); opacity: 0; }
  18% { opacity: 1; }
  36% { transform: translateY(52px); opacity: 1; }
  42%, 100% { opacity: 0; }
}
@keyframes bai-f1 { 0%, 34% { opacity: 0; } 40%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-f2 { 0%, 40% { opacity: 0; } 46%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-f3 { 0%, 46% { opacity: 0; } 52%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-f4 { 0%, 52% { opacity: 0; } 58%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-posted { 0%, 58% { opacity: 0; } 64%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-review { 0%, 66% { opacity: 0; } 74%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-bridge { 0%, 14% { transform: scaleX(0); } 32%, 96% { transform: scaleX(1); } 100% { transform: scaleX(0); } }
@keyframes bai-gap { 0%, 14% { transform: scaleX(0); } 32%, 96% { transform: scaleX(0.4); } 100% { transform: scaleX(0); } }
@keyframes bai-ok { 0%, 32% { opacity: 0; } 40%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-flag { 0%, 36% { opacity: 0; } 44%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-grow { 0%, 8% { transform: scaleY(0); } 30%, 96% { transform: scaleY(1); } 100% { transform: scaleY(0); } }
@keyframes bai-spike {
  0%, 8% { transform: scaleY(0); box-shadow: none; }
  30% { transform: scaleY(1); box-shadow: none; }
  42%, 96% { transform: scaleY(1); box-shadow: 0 0 16px rgba(249, 115, 22, 0.75); }
  100% { transform: scaleY(0); box-shadow: none; }
}
@keyframes bai-explain { 0%, 42% { opacity: 0; } 52%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-l1 { 0%, 10% { opacity: 0; } 16%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-l2 { 0%, 18% { opacity: 0; } 24%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-l3 { 0%, 26% { opacity: 0; } 32%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-l4 { 0%, 34% { opacity: 0; } 40%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bai-ready { 0%, 64% { opacity: 0; } 72%, 96% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bk-fill { from { transform: scaleY(0); } to { transform: scaleY(1); } }

@media (prefers-reduced-motion: reduce) {
  .bai.is-on .bai-receipt,
  .bai.is-on .bai-scan,
  .bai.is-on .bai-f1,
  .bai.is-on .bai-f2,
  .bai.is-on .bai-f3,
  .bai.is-on .bai-f4,
  .bai.is-on .bai-posted,
  .bai.is-on .bai-review,
  .bai.is-on .bai-bridge,
  .bai.is-on .bai-ok,
  .bai.is-on .bai-flag,
  .bai.is-on .bai-grow,
  .bai.is-on .bai-explain,
  .bai.is-on .bai-l1,
  .bai.is-on .bai-l2,
  .bai.is-on .bai-l3,
  .bai.is-on .bai-l4,
  .bai.is-on .bai-word,
  .bai.is-on .bai-ready,
  .bk-steps.is-drawn .bk-steps-line > span {
    animation: none;
  }
  .bai-scan { opacity: 0; }
  .bk-steps-line > span { transform: scaleY(1); }
}
`;

function Check() {
  return (
    <span className="bai-check" aria-hidden="true">
      <svg viewBox="0 0 12 12" width="10" height="10">
        <path d="M2 6.2 4.6 8.8 10 3.2" fill="none" stroke="#0B0B0C" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function Window({ title, children }) {
  return (
    <article className="bai-window">
      <div className="bai-bar">
        <span className="bai-dots" aria-hidden="true"><i /><i /><i /></span>
        <h3 className="text-sm font-semibold">{title}</h3>
        <span className="text-[11px] text-white/40">In-house AI</span>
      </div>
      <div className="bai-body">{children}</div>
    </article>
  );
}

function Review() {
  return (
    <p className="bai-review">
      <Check />
      Accountant review
    </p>
  );
}

const PAIRS = [
  ['Example Vendor', '$1,240', false],
  ['Example Payroll', '$8,400', false],
  ['Example Rent', '$3,200', false],
  ['Example Transfer', '$640', true],
];

const COMMENTARY = 'Example Co. closed the month with revenue ahead of expenses. The draft commentary is ready for an accountant.'.split(' ');

const WORD_CSS = COMMENTARY.map((_, index) => {
  const start = (40 + (index / COMMENTARY.length) * 24).toFixed(1);
  const show = (40 + ((index + 1) / COMMENTARY.length) * 24).toFixed(1);
  return `.bai.is-on .bai-w${index}{animation:bai-w${index} 5.6s linear infinite}@keyframes bai-w${index}{0%,${start}%{opacity:0}${show}%,96%{opacity:1}100%{opacity:0}}`;
}).join('');

const BARS = [
  ['Jan', '36px'],
  ['Feb', '46px'],
  ['Mar', '40px'],
  ['Apr', '86px', true],
  ['May', '48px'],
];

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

export default function InHouseAi() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setOn(entry.isIntersecting);
    }, { threshold: 0.28 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="in-house-ai" className={on ? 'bai is-on' : 'bai'} aria-labelledby="in-house-ai-title">
      <style>{`${CSS}${WORD_CSS}`}</style>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 id="in-house-ai-title" className="text-3xl font-semibold">Our in-house AI, at work</h2>
        <p className="mt-3 max-w-2xl text-white/60">The routine work runs in seconds. An accountant reviews every result.</p>
        <p className="mt-2 text-sm text-white/45">JFKC’s in-house AI platform</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <Window title="Document capture">
            <div className="bai-receipt">
              <span className="bai-scan" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wide text-white/50">INVOICE</p>
              <p className="mt-1 text-sm font-semibold">Example Vendor</p>
              <p className="text-xs text-white/40">Example Co.</p>
            </div>
            <ul className="bai-fields">
              <li className="bai-f1"><span className="bai-k">Vendor</span><span>Example Vendor</span></li>
              <li className="bai-f2"><span className="bai-k">Date</span><span>Mar 12</span></li>
              <li className="bai-f3"><span className="bai-k">Amount</span><span>$1,240</span></li>
              <li className="bai-f4"><span className="bai-k">Category</span><span>Supplies</span></li>
            </ul>
            <p className="bai-status bai-posted"><Check /> Posted to ledger</p>
            <Review />
          </Window>

          <Window title="Bank reconciliation">
            <div className="grid grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)] gap-1.5 text-[11px] uppercase tracking-wide text-white/40">
              <span>Bank feed</span><span /><span>Ledger</span>
            </div>
            {PAIRS.map(([name, amount, gap]) => (
              <div className="bai-pair" key={name}>
                <div className="bai-cell">
                  <strong>{name}</strong>
                  <span className="bai-k">{amount}</span>
                </div>
                <span className={gap ? 'bai-bridge is-gap' : 'bai-bridge'} aria-hidden="true" />
                <div className="bai-cell">
                  <strong>{name}</strong>
                  <span className="flex items-center justify-between gap-1">
                    <span className="bai-k">{amount}</span>
                    {gap ? <span className="bai-flag">Review</span> : <span className="bai-ok"><Check /></span>}
                  </span>
                </div>
              </div>
            ))}
            <Review />
          </Window>

          <Window title="Variance check">
            <div className="bai-chart">
              {BARS.map(([month, height, spike]) => (
                <div className="bai-col" key={month}>
                  <div className={spike ? 'bai-grow is-spike' : 'bai-grow'} style={{ '--h': height }} />
                  <span className="text-[11px] text-white/45">{month}</span>
                </div>
              ))}
            </div>
            <p className="bai-note bai-explain">Explain variance: Example Co. expenses stepped up in April. An accountant reviews the cause.</p>
            <Review />
          </Window>

          <Window title="Report drafting">
            <p className="text-xs font-semibold tracking-wide text-white/45">P&L · Example Co. · March</p>
            <div className="grid gap-2">
              <p className="bai-line bai-l1"><span className="bai-k">Revenue</span><span>$48,000</span></p>
              <p className="bai-line bai-l2"><span className="bai-k">Cost of sales</span><span>$19,000</span></p>
              <p className="bai-line bai-l3"><span className="bai-k">Expenses</span><span>$12,000</span></p>
              <p className="bai-line bai-l4"><span>Net income</span><span>$17,000</span></p>
            </div>
            <p className="bai-note">
              {COMMENTARY.map((word, index) => (
                <span key={`${word}-${index}`} className={`bai-word bai-w${index}`}>{word}{' '}</span>
              ))}
            </p>
            <p className="bai-status bai-ready"><Check /> Ready for review</p>
            <Review />
          </Window>
        </div>
      </div>
    </section>
  );
}
