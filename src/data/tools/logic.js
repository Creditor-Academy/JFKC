export const AUDIT_QUESTIONS = [
  { id: 'goal', prompt: 'Is the goal of this work written down?' },
  { id: 'audience', prompt: 'Is the audience or the team named?' },
  { id: 'records', prompt: 'Can you share the current material, records, or process?' },
  { id: 'reviewer', prompt: 'Is a subject expert or a qualified reviewer available?' },
  { id: 'system', prompt: 'Does this need to run in a system you already use?' },
  { id: 'owner', prompt: 'Is there one owner for the work on your side?' },
  { id: 'brief', prompt: 'Could you describe the problem in a short brief?' },
];

const AUDIT_TIPS = {
  goal: 'Write the outcome in one sentence before a course, a hire, or a close is scoped.',
  audience: 'Name who the work is for, so the format matches that group.',
  records: 'Gather what already exists. JFKC can redesign current material instead of starting from a blank page.',
  reviewer: 'Plan a review for accuracy. Learning work uses subject experts. Bookkeeping uses a Chartered Accountant review.',
  system: 'Say which system it must fit: your LMS (SCORM or xAPI), your accounts, or your site.',
  owner: 'Name one owner so questions have a single path.',
  brief: 'A short brief is enough to book a free consultation. We reply within 1 business day.',
};

export function scoreAudit(answers) {
  const values = AUDIT_QUESTIONS.map((question) => {
    const value = Number(answers?.[question.id]);
    return value === 0 || value === 1 || value === 2 ? value : 0;
  });
  const raw = values.reduce((sum, value) => sum + value, 0);
  const score = Math.round((raw / (AUDIT_QUESTIONS.length * 2)) * 100);
  const band = score >= 70 ? 'Ready to scope' : score >= 40 ? 'Partly ready' : 'Early';
  const weak = AUDIT_QUESTIONS
    .map((question, index) => ({ id: question.id, value: values[index] }))
    .filter((item) => item.value < 2)
    .sort((a, b) => a.value - b.value);
  const picked = (weak.length ? weak : AUDIT_QUESTIONS.map((question) => ({ id: question.id }))).slice(0, 3);
  return {
    score,
    band,
    recommendations: picked.map((item) => AUDIT_TIPS[item.id]),
    guidance: true,
  };
}

export function bookkeepingHealth({ transactions = 'under-100', entities = 1, ap = false, ar = false, reconcile = 'monthly' } = {}) {
  const gaps = [];
  if (reconcile === 'rarely' || reconcile === 'never') {
    gaps.push('Bank reconciliation is not on a regular schedule.');
  }
  if (!ap) gaps.push('Accounts payable is not part of the monthly routine.');
  if (!ar) gaps.push('Accounts receivable is not part of the monthly routine.');
  if (Number(entities) > 1) gaps.push('More than one entity needs one consistent way of keeping the books.');
  if (transactions === '500-plus') gaps.push('A higher number of transactions needs a set monthly close, not a catch-up.');
  if (!gaps.length) gaps.push('These answers do not show an obvious gap. A consultation can still look at the close.');
  return {
    gaps,
    handles: [
      'Monthly bookkeeping',
      'Accounts payable and receivable',
      'Bank reconciliations',
      'Financial reporting',
      'Year-end support',
      'A Chartered Accountant review before reports are relied on',
    ],
    guidance: true,
  };
}

const OUTLINE_STEPS = [
  (topic, audience) => `Why ${topic} matters for ${audience}`,
  () => 'The core ideas, in plain language',
  () => 'A worked example',
  () => 'Practice',
  () => 'A check for understanding',
  () => 'What to do back on the job',
];

const FORMAT_NOTES = {
  elearning: 'Self-paced eLearning that can be packaged for an LMS (SCORM or xAPI).',
  ilt: 'Instructor-led session with a facilitator guide and participant materials.',
  vilt: 'Virtual instructor-led session designed for live interaction.',
  blended: 'A live session plus a short digital module.',
  micro: 'Short pieces a learner can use on the job.',
};

export function courseOutline({ topic = '', audience = '', duration = 30, format = 'elearning' } = {}) {
  const cleanTopic = String(topic).trim() || 'this subject';
  const cleanAudience = String(audience).trim() || 'the learners';
  const minutes = [15, 30, 60, 180].includes(Number(duration)) ? Number(duration) : 30;
  const count = minutes <= 15 ? 3 : minutes <= 30 ? 4 : minutes <= 60 ? 5 : 6;
  return {
    topic: cleanTopic,
    audience: cleanAudience,
    minutes,
    formatNote: FORMAT_NOTES[format] || FORMAT_NOTES.elearning,
    lessons: OUTLINE_STEPS.slice(0, count).map((step, index) => ({
      n: index + 1,
      title: step(cleanTopic, cleanAudience),
    })),
    guidance: true,
  };
}

export const SCENARIO = {
  start: 'open',
  nodes: {
    open: {
      prompt: 'A teammate is about to skip a required check. What do you do first?',
      choices: [
        { id: 'rush', label: 'Let it go so the task finishes', next: 'rush' },
        { id: 'pause', label: 'Pause and look at the check together', next: 'pause' },
        { id: 'report', label: 'Send a report and say nothing to them', next: 'report' },
      ],
    },
    rush: {
      prompt: 'The task is done, and the check was skipped. What is the better follow-up?',
      choices: [
        { id: 'fix', label: 'Go back and complete the check', next: 'fix' },
        { id: 'leave', label: 'Leave it and move on', next: 'leave' },
      ],
    },
    pause: {
      prompt: 'You look at the check together. It was unclear. What next?',
      choices: [
        { id: 'note', label: 'Note the unclear step and finish the check', next: 'note' },
        { id: 'skip', label: 'Skip it because it was unclear', next: 'leave' },
      ],
    },
    report: {
      prompt: 'The report is filed. Your teammate still does not know why. What next?',
      choices: [
        { id: 'talk', label: 'Explain the check and do it with them', next: 'note' },
        { id: 'done', label: 'Treat the report as the end', next: 'leave' },
      ],
    },
  },
  feedback: {
    rush: 'Speed without the check leaves the gap in place.',
    pause: 'Looking at the step together keeps the person and the standard in the same conversation.',
    report: 'A report can be part of the process. It does not replace telling the person what the check is for.',
    fix: 'Going back to the check is the correction. This is a practice scenario, not a scored assessment.',
    leave: 'Leaving the gap does not meet the check. This demo stops here so you can try another choice.',
    note: 'Naming the unclear step, then completing the check, is a complete response. This is guidance, not a test score.',
  },
};

export function scenarioStep(nodeId, choiceId) {
  const node = SCENARIO.nodes[nodeId];
  if (!node) return null;
  const choice = node.choices.find((item) => item.id === choiceId);
  if (!choice) return null;
  const next = SCENARIO.nodes[choice.next];
  return {
    feedback: SCENARIO.feedback[choice.next] || SCENARIO.feedback[choice.id],
    nextId: next?.choices ? choice.next : null,
    done: !next?.choices,
  };
}

export function localizationScope({ languages = '', types = [], voice = false, subtitles = false } = {}) {
  const named = String(languages).trim();
  const items = ['Translation into multiple languages, ask us about yours.'];
  if (named) items.push(`You asked about: ${named}. This checker does not confirm that those languages are in scope.`);
  if (types.includes('courses')) items.push('Courses: adapt examples and tone, not only the words.');
  if (types.includes('interface')) items.push('On-screen text and interface copy.');
  if (voice) items.push('Voice-over, reviewed with the on-screen text.');
  if (subtitles) items.push('Subtitles or captions for video lessons.');
  if (!types.length && !voice && !subtitles) items.push('Select the content types so the checklist matches the work.');
  items.push('A person reviews the work before it is treated as final. Course work is part of E-learning.');
  return { items, guidance: true };
}

export function hiringBrief({ role = '', skills = '', seniority = 'mid', location = '' } = {}) {
  const skillList = String(skills)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  return {
    role: String(role).trim() || 'Role title to confirm in the brief',
    seniority: ['junior', 'mid', 'senior', 'lead'].includes(seniority) ? seniority : 'mid',
    skills: skillList.length ? skillList : ['Skills to add in the consultation'],
    location: String(location).trim() || 'Location to confirm',
    notes: [
      'Permanent, contract, or staff augmentation is chosen in the consultation.',
      'Candidates are screened against the role before they reach you.',
      'This brief has no salary and no start date.',
    ],
    guidance: true,
  };
}

export function amcChecklist({ laptops = false, servers = false, websites = false, software = false, helpdesk = false } = {}) {
  const selected = [];
  if (laptops) selected.push('Laptops, desktops, printers, and other end-user hardware.');
  if (servers) selected.push('Servers and networking equipment.');
  if (websites) selected.push('Website maintenance and technical support.');
  if (software) selected.push('Software installs, updates, and licence tracking.');
  if (helpdesk) selected.push('A helpdesk path when something breaks.');
  if (!selected.length) selected.push('Select the assets you want in the checklist.');
  selected.push('Preventive maintenance can sit alongside the items you selected.');
  selected.push('On-site and remote support are available. Ask us about your location.');
  return { items: selected, guidance: true };
}

const SEO_CHECKS = [
  { id: 'titles', prompt: 'Do important pages have a unique title and a clear heading?', fix: 'Give each important page one title and one clear heading.' },
  { id: 'mobile', prompt: 'Can someone complete the main task on a phone?', fix: 'Check the main task on a phone, not only on a desktop layout.' },
  { id: 'cta', prompt: 'Does each key page have one obvious next step?', fix: 'Put one next step on the page, such as a consultation or a contact form.' },
  { id: 'links', prompt: 'Do related pages link to each other?', fix: 'Link related services, articles, and contact from the page.' },
  { id: 'intent', prompt: 'Does the page answer the question a visitor typed?', fix: 'Match the page to the question. This quiz does not promise rankings.' },
];

export function seoChecklist(answers = {}) {
  const fixes = SEO_CHECKS.filter((item) => answers[item.id] !== true).map((item) => item.fix);
  const yes = SEO_CHECKS.filter((item) => answers[item.id] === true).length;
  return {
    score: yes,
    total: SEO_CHECKS.length,
    fixes: fixes.length ? fixes : ['Nothing in these five answers needs a fix. This is not a ranking guarantee.'],
    guidance: true,
    questions: SEO_CHECKS,
  };
}

export function lmsFit({ learners = '', scorm = false, xapi = false, haveLms = 'yes', integrations = '' } = {}) {
  const items = [];
  if (haveLms === 'yes') {
    items.push('You already have an LMS. Courses can be packaged as SCORM or xAPI for that system.');
  } else if (haveLms === 'no') {
    items.push('You do not have an LMS. Athena is JFKC’s own LMS. It is a choice, not a requirement.');
  } else {
    items.push('Say whether an LMS is already in place before a platform is chosen.');
  }
  if (scorm) items.push('SCORM packaging is in scope.');
  if (xapi) items.push('xAPI packaging is in scope.');
  if (!scorm && !xapi && haveLms === 'yes') items.push('Confirm whether the LMS expects SCORM, xAPI, or both.');
  if (String(learners).trim()) items.push(`Learner group noted: ${String(learners).trim()}. This finder does not price by learner count.`);
  if (String(integrations).trim()) items.push(`Integrations to discuss: ${String(integrations).trim()}.`);
  items.push('Learning technology also covers portals, authoring tools, and moving older courses.');
  return { items, guidance: true };
}

const PLAN_RULES = [
  { test: /e-?learning|\belearn|\btrain|storyboard|curriculum|\bcontent\b/, name: 'E-learning, Digital Innovation & Content Creation', to: '/elearning-digital-innovation', why: 'Custom e-learning and content built for your industry, with expert review.' },
  { test: /book|account|cpa|invoice|reconcil|finance|ledger/, name: 'Bookkeeping, Accounting & CPA Services', to: '/bookkeeping-accounting-cpa', why: 'Accounting-firm bookkeeping and CPA services, with AI-assisted capture and a Chartered Accountant review.' },
  { test: /hire|recruit|staff|talent|role|candidate|payroll|augment/, name: 'Staff Augmentation & Payroll', to: '/staff-augmentation-payroll', why: 'AI-assisted staff augmentation and payroll to scale a team and control costs.' },
  { test: /seo|marketing|campaign|search|social|website|web site|brand|copywrit/, name: 'Digital Marketing, Website Creation & Brand Building', to: '/digital-marketing-web-brand', why: 'Websites, digital marketing, and brand building. Rankings are not guaranteed.' },
  { test: /translat|locali|language|voice-?over|subtitle/, name: 'E-learning, Digital Innovation & Content Creation', to: '/elearning-digital-innovation', why: 'Course localization sits with e-learning. Ask which languages you need. Scope covers courses, on-screen text, and voice-over when needed.' },
  { test: /laptop|amc|hardware|asset|helpdesk|server/, name: 'JF Knowledge Centre', to: '/', why: 'Hardware and annual maintenance are not one of the four pillars. Start from the homepage and tell us what you need.' },
  { test: /lms|scorm|xapi|portal|athena/, name: 'E-learning, Digital Innovation & Content Creation', to: '/elearning-digital-innovation', why: 'LMS fit, including SCORM or xAPI, is part of e-learning. Athena is a choice, not a requirement.' },
  { test: /game|vr|scenario|immersive|branch/, name: 'E-learning, Digital Innovation & Content Creation', to: '/elearning-digital-innovation', why: 'Scenarios, games, or branching practice when the skill has to be applied.' },
  { test: /compliance|onboard|leadership|module|soft skill/, name: 'E-learning, Digital Innovation & Content Creation', to: '/elearning-digital-innovation', why: 'A module theme such as onboarding, compliance, or leadership.' },
  { test: /course|lesson|training/, name: 'E-learning, Digital Innovation & Content Creation', to: '/elearning-digital-innovation', why: 'Instructional design for ILT, VILT, eLearning, or a blend.' },
];

export function recommendPlan(goal = '') {
  const text = String(goal).toLowerCase();
  const picks = [];
  for (const rule of PLAN_RULES) {
    if (rule.test.test(text) && !picks.some((item) => item.to === rule.to)) {
      picks.push({ name: rule.name, to: rule.to, why: rule.why });
    }
  }
  if (!picks.length) {
    picks.push({
      name: 'E-learning, Digital Innovation & Content Creation',
      to: '/elearning-digital-innovation',
      why: 'Start with the learning goal, the audience, and the format. A consultation narrows it.',
    });
  }
  return {
    goal: String(goal).trim() || 'your goal',
    picks: picks.slice(0, 4),
    guidance: true,
  };
}

function clamp(value, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number)) return min;
  return Math.min(max, Math.max(min, number));
}

export function estimateSavings({
  people = 1,
  hoursPerWeek = 0,
  hourlyCost = 0,
  automatableShare = 0.4,
} = {}) {
  const headcount = clamp(people, 0, 10000);
  const hours = clamp(hoursPerWeek, 0, 168);
  const rate = clamp(hourlyCost, 0, 1e9);
  const share = clamp(automatableShare, 0.1, 0.8);
  const beforeHoursWeek = headcount * hours;
  const hoursSavedWeek = beforeHoursWeek * share;
  const hoursSavedMonth = hoursSavedWeek * (52 / 12);
  return {
    automatableShare: share,
    beforeHoursWeek,
    afterHoursWeek: beforeHoursWeek - hoursSavedWeek,
    hoursSavedWeek,
    hoursSavedMonth,
    fte: hoursSavedWeek / 40,
    monthlySaving: hoursSavedMonth * rate,
    annualSaving: hoursSavedWeek * 52 * rate,
  };
}

export function deliveryFit({ setting = 'desk', live = false, practice = false } = {}) {
  let format = 'elearning';
  let note = 'Self-paced eLearning fits when people can learn at a desk or on a phone.';
  if (live && setting === 'room') {
    format = 'ilt';
    note = 'Instructor-led training fits a shared room and a live facilitator.';
  } else if (live && setting === 'remote') {
    format = 'vilt';
    note = 'Virtual instructor-led training fits a live session with people in different places.';
  } else if (live && practice) {
    format = 'blended';
    note = 'A blended programme fits when a live session needs practice before or after it.';
  } else if (setting === 'job') {
    format = 'micro';
    note = 'Micro-learning fits a short task at the moment of work.';
  }
  return { format, note, guidance: true };
}
