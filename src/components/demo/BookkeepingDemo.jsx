import { useEffect, useReducer, useRef, useState } from 'react';
import {
  BANK_LINES,
  DEMO_ID,
  LOCAL_FILE_NOTE,
  MATCH_EXCEPTION,
  MATCH_PAIRS,
  REVIEW_FLAG,
  REVIEW_LINE,
  SAMPLE_DOCS,
  STEPS,
  buildSampleReportPdf,
  demoReducer,
  expenseBreakdown,
  initialDemoState,
  matchSummary,
  openPayables,
  profitAndLoss,
  sampleReportLines,
} from '../../data/demo/bookkeepingDemo.js';
import { track } from '../../lib/track';

const TABS = [
  { id: 'pnl', label: 'Profit and loss' },
  { id: 'expenses', label: 'Expense breakdown' },
  { id: 'aging', label: 'Payables aging' },
  { id: 'cash', label: 'Cash flow' },
];

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

function money(value) {
  return inr.format(value);
}

function docById(id) {
  return SAMPLE_DOCS.find((doc) => doc.id === id);
}

function lineById(id) {
  return BANK_LINES.find((line) => line.id === id);
}

function downloadSample() {
  const pdf = buildSampleReportPdf(sampleReportLines());
  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'jfkc-sample-bookkeeping-report.pdf';
  link.click();
  URL.revokeObjectURL(url);
}

function Thumbnail({ doc, scanning }) {
  return (
    <article className="relative h-32 overflow-hidden rounded-xl border border-slate-200 bg-white p-3 text-left">
      <p className="text-[10px] font-semibold tracking-[0.14em] text-[#C2410C] uppercase">{doc.kind}</p>
      <p className="mt-1 text-sm font-semibold text-[#0A0A12]">{doc.vendor}</p>
      <p className="mt-2 text-xs text-[#475569]">{doc.number}</p>
      <p className="text-xs text-[#475569]">{doc.date}</p>
      {scanning ? <span className="demo-scan pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#F97316]/80 to-transparent" aria-hidden="true" /> : null}
    </article>
  );
}

function Donut({ slices }) {
  const total = slices.reduce((sum, slice) => sum + slice.amount, 0) || 1;
  const colors = ['#F97316', '#0A0A12', '#FB923C', '#9A3412'];
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const arcs = slices.reduce((list, slice) => {
    const length = (slice.amount / total) * circumference;
    const offset = list.reduce((sum, arc) => sum + arc.length, 0);
    return [...list, { category: slice.category, length, offset }];
  }, []);
  return (
    <svg viewBox="0 0 100 100" className="h-40 w-40 shrink-0" role="img" aria-label="Sample expense breakdown">
      {arcs.map((arc, index) => (
        <circle
          key={arc.category}
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={colors[index % colors.length]}
          strokeWidth="14"
          strokeDasharray={`${arc.length} ${circumference - arc.length}`}
          strokeDashoffset={-arc.offset}
          transform="rotate(-90 50 50)"
        />
      ))}
    </svg>
  );
}

function Reports({ tab, onTab }) {
  const pnl = profitAndLoss();
  const slices = expenseBreakdown();
  const open = openPayables();
  const maxLine = Math.max(...BANK_LINES.map((line) => line.amount));
  return (
    <div>
      <div role="tablist" aria-label="Sample reports" className="flex flex-wrap gap-2">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`demo-tab-${item.id}`}
            aria-selected={tab === item.id}
            aria-controls={`demo-panel-${item.id}`}
            className={`min-h-11 rounded-full px-3 text-sm font-semibold ${tab === item.id ? 'bg-[#0A0A12] text-white' : 'bg-white text-[#0A0A12] ring-1 ring-slate-200'}`}
            onClick={() => onTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`demo-panel-${tab}`} aria-labelledby={`demo-tab-${tab}`} className="mt-4 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
        {tab === 'pnl' ? (
          <dl className="grid gap-3 sm:grid-cols-3">
            <div><dt className="text-xs text-[#475569]">Sample sales</dt><dd className="text-xl font-semibold">{money(pnl.income)}</dd></div>
            <div><dt className="text-xs text-[#475569]">Sample expenses</dt><dd className="text-xl font-semibold">{money(pnl.expenses)}</dd></div>
            <div><dt className="text-xs text-[#475569]">Sample result</dt><dd className="text-xl font-semibold">{money(pnl.net)}</dd></div>
          </dl>
        ) : null}
        {tab === 'expenses' ? (
          <div className="flex flex-wrap items-center gap-6">
            <Donut slices={slices} />
            <ul className="space-y-2 text-sm">
              {slices.map((slice) => (
                <li key={slice.category} className="flex justify-between gap-6">
                  <span>{slice.category}</span>
                  <span className="font-semibold">{money(slice.amount)}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {tab === 'aging' ? (
          <table className="w-full text-left text-sm">
            <caption className="mb-2 text-left text-xs text-[#475569]">Open sample bills. Matched sample items are treated as paid.</caption>
            <thead>
              <tr className="text-xs text-[#475569]">
                <th className="py-1 pr-3 font-semibold">Vendor</th>
                <th className="py-1 pr-3 font-semibold">Number</th>
                <th className="py-1 pr-3 font-semibold">Current</th>
                <th className="py-1 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {open.map((doc) => (
                <tr key={doc.id} className="border-t border-slate-100">
                  <td className="py-2 pr-3">{doc.vendor}</td>
                  <td className="py-2 pr-3">{doc.number}</td>
                  <td className="py-2 pr-3">{money(doc.amount + doc.tax)}</td>
                  <td className="py-2">{REVIEW_FLAG}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
        {tab === 'cash' ? (
          <div className="flex h-40 items-end gap-3" aria-label="Sample cash movements from the statement">
            {BANK_LINES.map((line) => (
              <div key={line.id} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-28 w-full items-end">
                  <div className="w-full rounded-t-lg bg-[#F97316]" style={{ height: `${Math.max(8, (line.amount / maxLine) * 100)}%` }} />
                </div>
                <span className="text-center text-[10px] text-[#475569]">{line.date}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className="inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white" onClick={downloadSample}>
          Download sample report
        </button>
        <button type="button" className="inline-flex min-h-11 items-center rounded-full bg-[#0A0A12] px-4 text-sm font-semibold text-white" onClick={() => onTab('review')}>
          Show expert review
        </button>
      </div>
    </div>
  );
}

export default function BookkeepingDemo() {
  const [state, dispatch] = useReducer(demoReducer, undefined, initialDemoState);
  const [reduceMotion, setReduceMotion] = useState(false);
  const seenStep = useRef(state.step);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (state.phase !== 'playing') return undefined;
    if (reduceMotion) {
      const id = window.setTimeout(() => dispatch({ type: 'settle' }), 300);
      return () => window.clearTimeout(id);
    }
    const id = window.setInterval(() => dispatch({ type: 'tick' }), 850);
    return () => window.clearInterval(id);
  }, [state.phase, reduceMotion]);

  useEffect(() => {
    if (state.step === seenStep.current) return;
    const previous = seenStep.current;
    seenStep.current = state.step;
    if (!state.started || state.step === 'upload') return;
    track('demo_step', { demo: DEMO_ID, step: state.step });
    if (state.step === 'review' && previous !== 'review') track('demo_complete', { demo: DEMO_ID });
  }, [state.step, state.started]);

  const startSamples = () => {
    track('demo_start', { demo: DEMO_ID });
    dispatch({ type: 'use-samples' });
  };

  const takeLocalName = (file) => {
    if (!file || !file.name) return;
    track('demo_start', { demo: DEMO_ID });
    dispatch({ type: 'local-file', name: file.name });
  };

  const summary = matchSummary();
  const visibleDocs = SAMPLE_DOCS.slice(0, state.revealed);

  return (
    <section id="bookkeeping-demo" className="scroll-mt-24 mx-auto min-h-[52rem] max-w-7xl px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="bookkeeping-demo-title">
      <p className="text-xs font-semibold tracking-[0.18em] text-[#F97316] uppercase">Demo with sample data</p>
      <h2 id="bookkeeping-demo-title" className="mt-2 text-3xl font-semibold tracking-tight text-[#0A0A12]">See AI bookkeeping in action</h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
        Watch sample invoices, receipts and a bank statement move through extraction, matching and a sample report. A person still checks the work.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <ol className="flex flex-wrap gap-2" aria-label="Demo steps">
          {STEPS.map((step, index) => (
            <li key={step.id}>
              <button
                type="button"
                className={`min-h-11 rounded-full px-3 text-sm font-semibold ${state.step === step.id ? 'bg-[#F97316] text-white' : 'bg-white text-[#0A0A12] ring-1 ring-slate-200'}`}
                aria-current={state.step === step.id ? 'step' : undefined}
                disabled={!state.started && step.id !== 'upload'}
                onClick={() => dispatch({ type: 'goto', step: step.id })}
              >
                {index + 1}. {step.label}
              </button>
            </li>
          ))}
        </ol>
        {state.started ? (
          <button type="button" className="min-h-11 rounded-full px-3 text-sm font-semibold text-[#0A0A12] ring-1 ring-slate-300" onClick={() => dispatch({ type: 'replay' })}>
            Replay demo
          </button>
        ) : null}
      </div>
      <p className="sr-only" aria-live="polite">
        {STEPS.find((step) => step.id === state.step)?.label}. Demo with sample data.
      </p>
      <div className="mt-6 min-h-[36rem] rounded-3xl bg-[#FFF7ED] p-4 sm:p-6">
        {state.step === 'upload' ? (
          <div
            className="flex min-h-64 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#F97316]/50 bg-white px-4 py-10 text-center"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              takeLocalName(event.dataTransfer.files?.[0]);
            }}
          >
            <p className="text-lg font-semibold text-[#0A0A12]">Drop a document here</p>
            <p className="mt-2 max-w-md text-sm text-[#475569]">Or choose a file. Nothing is uploaded. The walkthrough continues on the built-in sample documents.</p>
            <label className="mt-4 inline-flex min-h-11 cursor-pointer items-center rounded-full bg-white px-4 text-sm font-semibold text-[#0A0A12] ring-1 ring-slate-300">
              Choose a file
              <input
                className="sr-only"
                type="file"
                onChange={(event) => {
                  takeLocalName(event.target.files?.[0]);
                  event.target.value = '';
                }}
              />
            </label>
            <button type="button" className="mt-3 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white" onClick={startSamples}>
              Use sample documents
            </button>
          </div>
        ) : null}

        {state.localFileName ? (
          <p className="mb-4 rounded-2xl bg-white px-4 py-3 text-sm text-[#1F2937] ring-1 ring-slate-200" role="status">
            <span className="font-semibold">{state.localFileName}. </span>
            {LOCAL_FILE_NOTE}
          </p>
        ) : null}

        {state.step === 'extract' ? (
          <div>
            <p className="text-sm font-semibold text-[#0A0A12]">AI reading documents</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {SAMPLE_DOCS.map((doc, index) => (
                <Thumbnail key={doc.id} doc={doc} scanning={state.phase === 'playing' && index === state.scanIndex && state.revealed <= index} />
              ))}
            </div>
            <div className="mt-4 overflow-x-auto rounded-2xl bg-white ring-1 ring-slate-200">
              <table className="w-full min-w-[40rem] text-left text-sm">
                <caption className="sr-only">Fields found in the sample documents</caption>
                <thead className="text-xs text-[#475569]">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Vendor</th>
                    <th className="px-3 py-2 font-semibold">Date</th>
                    <th className="px-3 py-2 font-semibold">Invoice number</th>
                    <th className="px-3 py-2 font-semibold">Amount</th>
                    <th className="px-3 py-2 font-semibold">Tax amount</th>
                    <th className="px-3 py-2 font-semibold">Suggested category</th>
                    <th className="px-3 py-2 font-semibold">Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleDocs.map((doc) => (
                    <tr key={doc.id} className="border-t border-slate-100">
                      <td className="px-3 py-2">{doc.vendor}</td>
                      <td className="px-3 py-2">{doc.date}</td>
                      <td className="px-3 py-2">{doc.number}</td>
                      <td className="px-3 py-2">{doc.kind === 'statement' ? '—' : money(doc.amount)}</td>
                      <td className="px-3 py-2">{doc.kind === 'statement' ? '—' : money(doc.tax)}</td>
                      <td className="px-3 py-2">{doc.category}</td>
                      <td className="px-3 py-2">
                        <span className={`rounded-full px-2 py-1 text-xs font-semibold ${doc.review ? 'bg-[#FFF7ED] text-[#C2410C]' : 'bg-slate-100 text-[#0A0A12]'}`}>{doc.confidence}</span>
                        {doc.review ? <span className="mt-1 block text-xs font-semibold text-[#C2410C]">{REVIEW_FLAG}</span> : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {state.step === 'match' ? (
          <div id="demo-match">
            <p className="text-sm font-semibold text-[#0A0A12]">
              Matched {Math.min(state.matched, summary.matched)}. Unmatched {state.exceptionShown ? summary.unmatched : 0}.
            </p>
            <ul className="mt-4 space-y-3">
              {MATCH_PAIRS.map((pair, index) => {
                const doc = docById(pair.docId);
                const line = lineById(pair.lineId);
                const on = state.matched > index;
                return (
                  <li key={pair.docId} className="grid items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-[1fr_5rem_1fr]">
                    <span className="text-sm font-semibold">{doc.vendor}<span className="mt-1 block text-xs font-normal text-[#475569]">{money(doc.amount + doc.tax)}</span></span>
                    <span className={`hidden h-1 rounded-full sm:block ${on ? 'demo-connector bg-[#F97316]' : 'bg-slate-200'}`} aria-hidden="true" />
                    <span className="text-sm">{line.label}<span className="mt-1 block text-xs text-[#475569]">{line.date}</span></span>
                  </li>
                );
              })}
              <li className={`grid items-center gap-3 rounded-2xl p-3 ring-1 sm:grid-cols-[1fr_5rem_1fr] ${state.exceptionShown ? 'bg-[#FFF7ED] ring-[#F97316]' : 'bg-white ring-slate-200'}`}>
                <span className="text-sm font-semibold">{docById(MATCH_EXCEPTION.docId).vendor}<span className="mt-1 block text-xs font-normal text-[#475569]">{REVIEW_FLAG}</span></span>
                <span className="hidden h-1 rounded-full bg-slate-200 sm:block" aria-hidden="true" />
                <span className="text-sm">{lineById(MATCH_EXCEPTION.lineId).label}<span className="mt-1 block text-xs text-[#475569]">{MATCH_EXCEPTION.reason}</span></span>
              </li>
            </ul>
          </div>
        ) : null}

        {state.step === 'reports' ? (
          <Reports
            tab={state.reportTab}
            onTab={(tab) => {
              if (tab === 'review') dispatch({ type: 'goto', step: 'review' });
              else dispatch({ type: 'set-tab', tab });
            }}
          />
        ) : null}

        {state.step === 'review' ? (
          <div className="rounded-2xl bg-[#0A0A12] p-6 text-white">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#FB923C] uppercase">Expert review</p>
            <p className="mt-3 text-2xl font-semibold">{REVIEW_LINE}</p>
            <p className="mt-3 max-w-2xl text-sm text-white/75">The sample report above is ready for that check. This demo does not file, pay, or send anything.</p>
          </div>
        ) : null}
      </div>
      <p className="mt-6 text-base font-semibold text-[#0A0A12]">
        Want this for your books? <a className="text-[#F97316] underline-offset-2 hover:underline" href="#consult">Book a free consultation.</a>
      </p>
    </section>
  );
}
