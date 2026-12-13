export const assistants = {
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
};

export function getAssistant(slug) {
  return assistants[slug] || null;
}
