import { useState } from 'react';
import { track } from '../../lib/track';

const COPY = {
  audit: {
    title: 'Free AI Audit self-check',
    text: 'Answer seven questions. You get a readiness band and three next steps. This is guidance, not the full audit.',
  },
  bookkeeping: {
    title: 'Monthly bookkeeping health check',
    text: 'See which parts of a monthly close are missing from your answers, and what the bookkeeping service covers. No prices.',
  },
  outline: {
    title: 'Course outline generator',
    text: 'Enter a topic, an audience, a length, and a format. The outline is a template, not a finished course.',
  },
  scenario: {
    title: 'Try a short scenario',
    text: 'Two or three choices with feedback. It is a demo of branching practice, not an assessment score.',
  },
  localization: {
    title: 'Localization readiness check',
    text: 'Build a scope checklist. It does not confirm languages or a delivery date.',
  },
  hiring: {
    title: 'Hiring brief builder',
    text: 'Turn a role, skills, seniority, and location into a brief. No salary and no start date.',
  },
  amc: {
    title: 'IT asset checklist',
    text: 'Tick what you want covered. The list is the AMC scope to discuss, not a contract.',
  },
  seo: {
    title: 'Website SEO checklist',
    text: 'Five questions, a count of yes answers, and fixes. This does not promise rankings.',
  },
  lms: {
    title: 'LMS fit finder',
    text: 'Note your LMS, packaging, and learners. The result is a requirement list, not a price.',
  },
  delivery: {
    title: 'Which delivery format',
    text: 'Choose the setting. The suggestion is one of the formats JFKC already publishes.',
  },
};

export const SERVICE_TOOL = {
  'content-design': 'outline',
  'elearning-digital-innovation': 'outline',
  'recruitment-staffing': 'hiring',
  'it-assets-amc': 'amc',
  'cpa-bookkeeping': 'bookkeeping',
  'data-translation-localization': 'localization',
  'digital-marketing': 'seo',
};

export const OFFERING_TOOL = {
  'immersive-learning': 'scenario',
  'training-modules': 'scenario',
  'training-delivery': 'delivery',
  'learning-technology': 'lms',
};

export function ToolGate({ tool }) {
  const copy = COPY[tool] || COPY.audit;
  const [View, setView] = useState(null);

  const open = async () => {
    track('tool_start', { tool });
    const module = await import('./InteractiveTools.jsx');
    setView(() => module.TOOL_VIEWS[tool]);
  };

  if (!View) {
    return (
      <div className="flex min-h-64 flex-col justify-between rounded-3xl bg-white p-6 ring-1 ring-slate-200">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[#F97316] uppercase">Try it yourself</p>
          <h3 className="mt-2 text-xl font-semibold text-[#0A0A12]">{copy.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">{copy.text}</p>
        </div>
        <button type="button" className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white hover:bg-[#EA580C]" onClick={open}>
          Start
        </button>
      </div>
    );
  }

  return <View onComplete={() => track('tool_complete', { tool })} />;
}
