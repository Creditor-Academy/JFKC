export const assistants = {
  'elearning-digital-innovation': {
    id: 'elearning-digital-innovation',
    name: 'E-learning, Digital Innovation & Content Creation Assistant',
    service: 'E-learning, Digital Innovation & Content Creation',
    blurb: 'Custom e-learning and content, with a person reviewing the draft.',
    greeting: 'Ask about custom e-learning, formats, or SCORM and xAPI. I only answer from published JFKC pages.',
    chips: [
      { label: 'Custom e-learning', intent: 'elearning' },
      { label: 'Formats', intent: 'elearning-formats' },
      { label: 'Content and design', intent: 'content-design' },
      { label: 'Pricing', intent: 'pricing' },
      { label: 'How to start', intent: 'consultation' },
    ],
    boostIds: ['elearning', 'elearning-formats', 'content-design', 'content-ilt-vilt', 'content-existing'],
  },
  'cpa-bookkeeping': {
    id: 'cpa-bookkeeping',
    name: 'Bookkeeping & Accounting Assistant',
    service: 'Bookkeeping & Accounting',
    blurb: 'Monthly books, reconciliations, and what a Chartered Accountant reviews.',
    greeting:
      'Ask about monthly bookkeeping, bank reconciliations, payables and receivables, or a Chartered Accountant review. I only answer from published JFKC pages.',
    chips: [
      { label: 'What bookkeeping covers', intent: 'bookkeeping' },
      { label: 'CA review', intent: 'bookkeeping-hybrid' },
      { label: 'Who it is for', intent: 'bookkeeping-who' },
      { label: 'Pricing', intent: 'pricing' },
      { label: 'How to start', intent: 'consultation' },
      { label: 'Hours', intent: 'hours' },
    ],
    boostIds: ['bookkeeping', 'bookkeeping-hybrid', 'bookkeeping-who'],
  },
  'recruitment-staffing': {
    id: 'recruitment-staffing',
    name: 'Staff Augmentation & Payroll Assistant',
    service: 'Staff Augmentation & Payroll',
    blurb: 'Staff augmentation. A person still decides who proceeds.',
    greeting: 'Ask about recruitment, staffing, or staff augmentation. I only answer from published JFKC pages. Payroll scope is not fully published yet.',
    chips: [
      { label: 'Staff augmentation', intent: 'recruitment' },
      { label: 'Pricing', intent: 'pricing' },
      { label: 'How to start', intent: 'consultation' },
      { label: 'Hours', intent: 'hours' },
    ],
    boostIds: ['recruitment'],
  },
  'digital-marketing': {
    id: 'digital-marketing',
    name: 'Digital Marketing, Website Creation & Brand Building Assistant',
    service: 'Digital Marketing, Website Creation & Brand Building',
    blurb: 'Websites, marketing, and brand. Rankings are not guaranteed.',
    greeting: 'Ask about digital marketing, SEO, or campaigns. I only answer from published JFKC pages. Rankings are not guaranteed.',
    chips: [
      { label: 'Digital marketing', intent: 'marketing' },
      { label: 'Rankings', intent: 'marketing-guarantee' },
      { label: 'WebStudio', intent: 'web-and-learning' },
      { label: 'Pricing', intent: 'pricing' },
      { label: 'How to start', intent: 'consultation' },
    ],
    boostIds: ['marketing', 'marketing-guarantee', 'web-and-learning'],
  },
};

export function getAssistant(slug) {
  return assistants[slug] || null;
}
