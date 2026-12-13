import { useState } from 'react';
import { Link } from 'react-router-dom';
import { recommendPlan } from '../../data/tools/logic.js';
import { track } from '../../lib/track';
import { AiMesh } from '../visuals/AiMesh';

export function GoalPlanner() {
  const [goal, setGoal] = useState('');
  const [working, setWorking] = useState(false);
  const [plan, setPlan] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    const next = recommendPlan(goal);
    track('tool_start', { tool: 'goal-planner' });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setWorking(false);
      setPlan(next);
      track('tool_complete', { tool: 'goal-planner' });
      return;
    }
    setWorking(true);
    setPlan(null);
    window.setTimeout(() => {
      setWorking(false);
      setPlan(next);
      track('tool_complete', { tool: 'goal-planner' });
    }, 700);
  };

  return (
    <div className="relative min-h-[22rem] overflow-hidden rounded-[1.4rem] bg-[#0A0A12] p-5 text-white shadow-2xl ring-1 ring-white/10">
      <AiMesh />
      <div className="relative">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#FDBA74] uppercase">AI working from your goal</p>
        <form onSubmit={submit} className="mt-4">
          <label htmlFor="goal-planner" className="text-sm font-medium">What do you need to get done?</label>
          <input
            id="goal-planner"
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
            required
            className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white placeholder:text-white/50"
            placeholder="For example, onboard new hires"
          />
          <button type="submit" className="mt-3 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white hover:bg-[#EA580C]">
            Build a plan
          </button>
        </form>
        <div className="mt-4 min-h-28" aria-live="polite">
          {working ? <p className="text-sm text-[#FDBA74]">Matching your goal to published services…</p> : null}
          {plan ? (
            <>
              <p className="text-sm text-white/80">Guidance for “{plan.goal}”. Not a quote.</p>
              <ul className="mt-2 space-y-2">
                {plan.picks.map((pick) => (
                  <li key={pick.to}>
                    <Link to={pick.to} className="text-sm font-semibold text-[#FDBA74] hover:underline">{pick.name}</Link>
                    <p className="text-sm text-white/75">{pick.why}</p>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
