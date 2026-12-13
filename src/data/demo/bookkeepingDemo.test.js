import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BANK_LINES,
  LOCAL_FILE_NOTE,
  MATCH_PAIRS,
  REVIEW_FLAG,
  REVIEW_LINE,
  SAMPLE_DOCS,
  buildSampleReportPdf,
  demoReducer,
  documentsFor,
  expenseTotal,
  initialDemoState,
  matchSummary,
  openPayables,
  profitAndLoss,
  sampleReportLines,
} from './bookkeepingDemo.js';

test('sample set is 3 invoices, 2 receipts and 1 statement', () => {
  assert.equal(SAMPLE_DOCS.filter((doc) => doc.kind === 'invoice').length, 3);
  assert.equal(SAMPLE_DOCS.filter((doc) => doc.kind === 'receipt').length, 2);
  assert.equal(SAMPLE_DOCS.filter((doc) => doc.kind === 'statement').length, 1);
  assert.equal(openPayables().length, 1);
  assert.equal(openPayables()[0].confidence, 'Low');
  assert.equal(REVIEW_FLAG, 'Sent for accountant review');
  assert.doesNotMatch(SAMPLE_DOCS.map((doc) => doc.confidence).join(' '), /%|\d/);
});

test('use samples starts extraction and replay clears it', () => {
  const started = demoReducer(initialDemoState(), { type: 'use-samples' });
  assert.equal(started.step, 'extract');
  assert.equal(started.started, true);
  assert.equal(started.phase, 'playing');
  assert.equal(started.localFileName, '');
  const again = demoReducer(started, { type: 'replay' });
  assert.deepEqual(again, initialDemoState());
});

test('a local file name never replaces the sample documents', () => {
  const next = demoReducer(initialDemoState(), {
    type: 'local-file',
    name: '  private-scan.pdf  ',
    content: 'do not keep this',
    text: 'do not keep this',
  });
  assert.equal(next.localFileName, 'private-scan.pdf');
  assert.equal(next.step, 'extract');
  assert.equal('content' in next, false);
  assert.equal('text' in next, false);
  assert.deepEqual(documentsFor(next), SAMPLE_DOCS);
  assert.equal(LOCAL_FILE_NOTE.includes('stays on your device'), true);
  const blank = demoReducer(initialDemoState(), { type: 'local-file', name: '   ' });
  assert.equal(blank.step, 'upload');
});

test('ticks reveal rows, then matches, then stop on reports', () => {
  let state = demoReducer(initialDemoState(), { type: 'use-samples' });
  for (let i = 0; i < SAMPLE_DOCS.length; i += 1) state = demoReducer(state, { type: 'tick' });
  assert.equal(state.revealed, SAMPLE_DOCS.length);
  assert.equal(state.step, 'extract');
  state = demoReducer(state, { type: 'tick' });
  assert.equal(state.step, 'match');
  for (let i = 0; i < MATCH_PAIRS.length; i += 1) state = demoReducer(state, { type: 'tick' });
  assert.equal(state.matched, MATCH_PAIRS.length);
  assert.equal(state.exceptionShown, false);
  state = demoReducer(state, { type: 'tick' });
  assert.equal(state.exceptionShown, true);
  assert.equal(state.step, 'match');
  state = demoReducer(state, { type: 'tick' });
  assert.equal(state.step, 'reports');
  assert.equal(state.phase, 'settled');
  const stuck = demoReducer(state, { type: 'tick' });
  assert.equal(stuck.step, 'reports');
});

test('stepper cannot skip ahead before the demo starts', () => {
  const blocked = demoReducer(initialDemoState(), { type: 'goto', step: 'reports' });
  assert.equal(blocked.step, 'upload');
  const started = demoReducer(initialDemoState(), { type: 'use-samples' });
  const reports = demoReducer(started, { type: 'goto', step: 'reports' });
  assert.equal(reports.step, 'reports');
  assert.equal(reports.revealed, SAMPLE_DOCS.length);
  const review = demoReducer(reports, { type: 'goto', step: 'review' });
  assert.equal(review.completed, true);
  assert.equal(review.step, 'review');
  const tab = demoReducer(reports, { type: 'set-tab', tab: 'aging' });
  assert.equal(tab.reportTab, 'aging');
  assert.equal(demoReducer(tab, { type: 'set-tab', tab: 'nope' }).reportTab, 'aging');
});

test('sample report math and pdf stay on the sample', () => {
  const pnl = profitAndLoss();
  assert.equal(pnl.expenses, expenseTotal());
  assert.equal(pnl.net, pnl.income - pnl.expenses);
  assert.equal(matchSummary().matched, MATCH_PAIRS.length);
  assert.equal(matchSummary().unmatched, 2);
  assert.equal(BANK_LINES.length, 5);
  const lines = sampleReportLines();
  assert.match(lines.join('\n'), new RegExp(REVIEW_LINE));
  assert.match(lines.join('\n'), /Cedar and Co\. Consulting/);
  assert.doesNotMatch(lines.join('\n'), /%|accuracy|saved|guarantee|client name/i);
  const pdf = buildSampleReportPdf(lines);
  assert.match(pdf, /^%PDF-1\.4/);
  assert.match(pdf, /%%EOF/);
  assert.match(pdf, /Demo with sample data/);
  assert.match(pdf, /Cedar and Co\. Consulting/);
});
