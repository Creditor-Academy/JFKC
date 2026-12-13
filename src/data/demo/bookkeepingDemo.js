export const DEMO_ID = 'bookkeeping-upload';

export const STEPS = [
  { id: 'upload', label: 'Upload' },
  { id: 'extract', label: 'AI extracts' },
  { id: 'match', label: 'Auto-match' },
  { id: 'reports', label: 'Reports' },
  { id: 'review', label: 'Expert review' },
];

export const REVIEW_LINE = 'Reviewed by a Chartered Accountant before it reaches you';
export const LOCAL_FILE_NOTE = 'Your file stays on your device. This demo runs on sample data.';
export const REVIEW_FLAG = 'Sent for accountant review';

export const SAMPLE_INCOME = 120000;

export const SAMPLE_DOCS = [
  {
    id: 'inv-1',
    kind: 'invoice',
    vendor: 'Northwind Paper Co.',
    date: '12 Mar 2026',
    number: 'INV-1042',
    amount: 18400,
    tax: 3312,
    category: 'Office supplies',
    confidence: 'High',
    review: false,
  },
  {
    id: 'inv-2',
    kind: 'invoice',
    vendor: 'Harbor Lane Utilities',
    date: '18 Mar 2026',
    number: 'INV-7781',
    amount: 6200,
    tax: 1116,
    category: 'Utilities',
    confidence: 'High',
    review: false,
  },
  {
    id: 'rcp-1',
    kind: 'receipt',
    vendor: 'Maple Street Cafe',
    date: '4 Apr 2026',
    number: 'RCT-19',
    amount: 860,
    tax: 0,
    category: 'Meals',
    confidence: 'High',
    review: false,
  },
  {
    id: 'rcp-2',
    kind: 'receipt',
    vendor: 'Brightline Stationery',
    date: '9 Apr 2026',
    number: 'RCT-44',
    amount: 1240,
    tax: 223,
    category: 'Office supplies',
    confidence: 'High',
    review: false,
  },
  {
    id: 'inv-3',
    kind: 'invoice',
    vendor: 'Cedar and Co. Consulting',
    date: '2 Apr 2026',
    number: 'INV-2209',
    amount: 45000,
    tax: 8100,
    category: 'Professional fees',
    confidence: 'Low',
    review: true,
  },
  {
    id: 'stmt-1',
    kind: 'statement',
    vendor: 'Sample National Bank',
    date: '30 Apr 2026',
    number: 'STMT-04',
    amount: 0,
    tax: 0,
    category: 'Bank statement',
    confidence: 'High',
    review: false,
  },
];

export const BANK_LINES = [
  { id: 'ln-1', date: '12 Mar 2026', label: 'Northwind Paper Co.', amount: 21712 },
  { id: 'ln-2', date: '18 Mar 2026', label: 'Harbor Lane Utilities', amount: 7316 },
  { id: 'ln-3', date: '4 Apr 2026', label: 'Maple Street Cafe', amount: 860 },
  { id: 'ln-4', date: '9 Apr 2026', label: 'Brightline Stationery', amount: 1463 },
  { id: 'ln-5', date: '11 Apr 2026', label: 'Unidentified sample transfer', amount: 3000 },
];

export const MATCH_PAIRS = [
  { docId: 'inv-1', lineId: 'ln-1' },
  { docId: 'inv-2', lineId: 'ln-2' },
  { docId: 'rcp-1', lineId: 'ln-3' },
  { docId: 'rcp-2', lineId: 'ln-4' },
];

export const MATCH_EXCEPTION = {
  docId: 'inv-3',
  lineId: 'ln-5',
  reason: 'No statement line for this invoice. The unidentified transfer is a separate exception.',
};

const STEP_IDS = new Set(STEPS.map((step) => step.id));

export function initialDemoState() {
  return {
    step: 'upload',
    phase: 'idle',
    started: false,
    localFileName: '',
    revealed: 0,
    scanIndex: 0,
    matched: 0,
    exceptionShown: false,
    reportTab: 'pnl',
    completed: false,
  };
}

export function documentsFor() {
  return SAMPLE_DOCS;
}

export function demoReducer(state, action) {
  switch (action.type) {
    case 'use-samples':
      return {
        ...initialDemoState(),
        step: 'extract',
        phase: 'playing',
        started: true,
      };
    case 'local-file': {
      const name = String(action.name || '').trim().slice(0, 180);
      if (!name) return state;
      return {
        ...initialDemoState(),
        step: 'extract',
        phase: 'playing',
        started: true,
        localFileName: name,
      };
    }
    case 'tick': {
      if (state.phase !== 'playing') return state;
      if (state.step === 'extract') {
        if (state.revealed < SAMPLE_DOCS.length) {
          const revealed = state.revealed + 1;
          return {
            ...state,
            revealed,
            scanIndex: Math.min(revealed, SAMPLE_DOCS.length - 1),
          };
        }
        return { ...state, step: 'match', matched: 0, exceptionShown: false };
      }
      if (state.step === 'match') {
        if (state.matched < MATCH_PAIRS.length) {
          return { ...state, matched: state.matched + 1 };
        }
        if (!state.exceptionShown) return { ...state, exceptionShown: true };
        return { ...state, step: 'reports', phase: 'settled' };
      }
      return state;
    }
    case 'settle':
      if (!state.started) return state;
      return {
        ...state,
        step: 'reports',
        phase: 'settled',
        revealed: SAMPLE_DOCS.length,
        matched: MATCH_PAIRS.length,
        exceptionShown: true,
      };
    case 'set-tab':
      if (!['pnl', 'expenses', 'aging', 'cash'].includes(action.tab)) return state;
      return { ...state, reportTab: action.tab };
    case 'goto': {
      if (!STEP_IDS.has(action.step)) return state;
      if (!state.started && action.step !== 'upload') return state;
      if (action.step === 'upload') return { ...state, step: 'upload' };
      return {
        ...state,
        step: action.step,
        phase: action.step === 'extract' || action.step === 'match' ? state.phase : 'settled',
        revealed: SAMPLE_DOCS.length,
        matched: MATCH_PAIRS.length,
        exceptionShown: true,
        completed: action.step === 'review' ? true : state.completed,
      };
    }
    case 'replay':
      return initialDemoState();
    default:
      return state;
  }
}

export function expenseDocuments(docs = SAMPLE_DOCS) {
  return docs.filter((doc) => doc.kind !== 'statement');
}

export function expenseTotal(docs = SAMPLE_DOCS) {
  return expenseDocuments(docs).reduce((sum, doc) => sum + doc.amount + doc.tax, 0);
}

export function profitAndLoss(docs = SAMPLE_DOCS, income = SAMPLE_INCOME) {
  const expenses = expenseTotal(docs);
  return { income, expenses, net: income - expenses };
}

export function expenseBreakdown(docs = SAMPLE_DOCS) {
  const totals = new Map();
  for (const doc of expenseDocuments(docs)) {
    const total = doc.amount + doc.tax;
    totals.set(doc.category, (totals.get(doc.category) || 0) + total);
  }
  return [...totals.entries()].map(([category, amount]) => ({ category, amount }));
}

export function openPayables(docs = SAMPLE_DOCS) {
  return docs.filter((doc) => doc.review);
}

export function matchSummary() {
  return {
    matched: MATCH_PAIRS.length,
    unmatched: 2,
  };
}

export function sampleReportLines() {
  const pnl = profitAndLoss();
  const open = openPayables()[0];
  return [
    'Demo with sample data',
    'Sample bookkeeping report',
    'Period: March to April 2026',
    `Sample sales: ${pnl.income}`,
    `Sample expenses: ${pnl.expenses}`,
    `Sample result: ${pnl.net}`,
    `${REVIEW_FLAG}: ${open.vendor} ${open.number}`,
    REVIEW_LINE,
    'This is not a client report.',
  ];
}

function pdfEscape(value) {
  return String(value).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

export function buildSampleReportPdf(lines = sampleReportLines()) {
  const commands = lines.map((line, index) => (
    `BT /F1 11 Tf 50 ${760 - index * 18} Td (${pdfEscape(line)}) Tj ET`
  )).join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Count 1 /Kids [3 0 R] >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${commands.length + 1} >>\nstream\n${commands}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];
  let body = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(body.length);
    body += `${index + 1} 0 obj ${object} endobj\n`;
  });
  const xref = body.length;
  body += `xref\n0 ${objects.length + 1}\n`;
  body += '0000000000 65535 f \n';
  for (let index = 1; index < offsets.length; index += 1) {
    body += `${String(offsets[index]).padStart(10, '0')} 00000 n \n`;
  }
  body += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return body;
}
