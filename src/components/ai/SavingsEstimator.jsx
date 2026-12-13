import { useState } from 'react';
import { Link } from 'react-router-dom';
import { estimateSavings } from '../../data/tools/logic';
import { estimatorDefaults } from '../../data/estimatorDefaults';
import { track } from '../../lib/track';

function formatHours(value) {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 }).format(value);
}

function formatMoney(value, currency) {
  return new Intl.NumberFormat(currency === 'USD' ? 'en-US' : 'en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function SavingsEstimator({
  service = 'cpa-bookkeeping',
  eyebrow = 'Your numbers',
  title = 'AI automation savings estimator',
  intro = 'Enter the people who do this work, the hours, and what that time costs. The estimate uses only those figures and the share you set.',
}) {
  const defaults = estimatorDefaults[service] || estimatorDefaults['cpa-bookkeeping'];
  const serviceLabel = defaults.label;
  const [people, setPeople] = useState(defaults.people);
  const [hoursPerWeek, setHoursPerWeek] = useState(defaults.hoursPerWeek);
  const [hourlyCost, setHourlyCost] = useState(defaults.hourlyCost);
  const [currency, setCurrency] = useState(defaults.currency);
  const [share, setShare] = useState(40);
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);

  const result = estimateSavings({
    people,
    hoursPerWeek,
    hourlyCost,
    automatableShare: share / 100,
  });
  const beforeWidth = result.beforeHoursWeek > 0 ? 100 : 0;
  const afterWidth = result.beforeHoursWeek > 0 ? (result.afterHoursWeek / result.beforeHoursWeek) * 100 : 0;

  const markStart = () => {
    if (started) return;
    setStarted(true);
    track('estimator_start', { service: serviceLabel });
  };

  const markComplete = () => {
    markStart();
    if (completed) return;
    setCompleted(true);
    track('estimator_complete', { service: serviceLabel });
  };

  return (
    <section id="savings-estimator" className="scroll-mt-24 bg-[#FFF7ED]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-[#C2410C] uppercase">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0A0A12]">{title}</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">{intro}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <form
            className="rounded-3xl bg-white p-5 ring-1 ring-orange-100 sm:p-6"
            onSubmit={(event) => {
              event.preventDefault();
              markComplete();
            }}
            onChange={markComplete}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-[#0A0A12]" htmlFor="estimator-people">
                People doing the task
                <input
                  id="estimator-people"
                  name="people"
                  type="number"
                  min="0"
                  max="10000"
                  inputMode="numeric"
                  value={people}
                  onChange={(event) => setPeople(event.target.value)}
                  className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 px-3 text-base font-normal"
                />
              </label>
              <label className="block text-sm font-semibold text-[#0A0A12]" htmlFor="estimator-hours">
                Hours per week, each
                <input
                  id="estimator-hours"
                  name="hours"
                  type="number"
                  min="0"
                  max="168"
                  inputMode="decimal"
                  value={hoursPerWeek}
                  onChange={(event) => setHoursPerWeek(event.target.value)}
                  className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 px-3 text-base font-normal"
                />
              </label>
              <label className="block text-sm font-semibold text-[#0A0A12]" htmlFor="estimator-rate">
                Loaded hourly cost
                <input
                  id="estimator-rate"
                  name="rate"
                  type="number"
                  min="0"
                  inputMode="decimal"
                  value={hourlyCost}
                  onChange={(event) => setHourlyCost(event.target.value)}
                  className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 px-3 text-base font-normal"
                />
              </label>
              <label className="block text-sm font-semibold text-[#0A0A12]" htmlFor="estimator-currency">
                Currency
                <select
                  id="estimator-currency"
                  name="currency"
                  value={currency}
                  onChange={(event) => setCurrency(event.target.value)}
                  className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 px-3 text-base font-normal"
                >
                  <option value="INR">INR</option>
                  <option value="USD">USD</option>
                </select>
              </label>
            </div>
            <label className="mt-4 block text-sm font-semibold text-[#0A0A12]" htmlFor="estimator-share">
              Expected share automatable: {share}%. This is your assumption.
              <input
                id="estimator-share"
                name="share"
                type="range"
                min="10"
                max="80"
                step="5"
                value={share}
                onChange={(event) => setShare(Number(event.target.value))}
                className="mt-3 w-full accent-[#F97316]"
              />
            </label>
            <p className="mt-2 text-xs text-[#475569]">Range 10% to 80%. JFKC does not set this number.</p>
            <button type="submit" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">
              Update the estimate
            </button>
          </form>
          <div id="estimator-result" className="rounded-3xl bg-white p-5 ring-1 ring-slate-200 sm:p-6" aria-live="polite">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C2410C] uppercase">Estimate from your numbers</p>
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <dt className="text-xs text-[#475569]">Hours saved per week</dt>
                <dd className="text-2xl font-semibold text-[#0A0A12]">{formatHours(result.hoursSavedWeek)}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Hours saved per month</dt>
                <dd className="text-2xl font-semibold text-[#0A0A12]">{formatHours(result.hoursSavedMonth)}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Full-time staff freed for higher-value work</dt>
                <dd className="text-2xl font-semibold text-[#0A0A12]">{formatHours(result.fte)}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Estimated monthly saving</dt>
                <dd className="text-2xl font-semibold text-[#0A0A12]">{formatMoney(result.monthlySaving, currency)}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-[#475569]">Estimated annual saving</dt>
                <dd className="text-2xl font-semibold text-[#0A0A12]">{formatMoney(result.annualSaving, currency)}</dd>
              </div>
            </dl>
            <div className="mt-6 space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold text-[#475569]">
                  <span>Before</span>
                  <span>{formatHours(result.beforeHoursWeek)} h/week</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div className="estimate-bar h-3 rounded-full bg-slate-400" style={{ width: `${beforeWidth}%` }} />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold text-[#475569]">
                  <span>After, at your assumption</span>
                  <span>{formatHours(result.afterHoursWeek)} h/week</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div className="estimate-bar h-3 rounded-full bg-[#F97316]" style={{ width: `${afterWidth}%` }} />
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#1F2937]">
              Estimate based on the numbers you entered. Actual results depend on your processes; we confirm in a free consultation.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link to="/contact#consult" className="inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">
                Get your free AI audit
              </Link>
              <a href="#consult" className="inline-flex min-h-11 items-center rounded-full bg-[#0A0A12] px-4 text-sm font-semibold text-white">
                Book a free consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
