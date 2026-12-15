import assert from 'node:assert/strict';
import test from 'node:test';
import {
  amcChecklist,
  recommendPlan,
  bookkeepingHealth,
  courseOutline,
  deliveryFit,
  estimateSavings,
  hiringBrief,
  lmsFit,
  localizationScope,
  scenarioStep,
  scoreAudit,
  seoChecklist,
  SCENARIO,
} from './logic.js';

test('audit score and three recommendations', () => {
  const none = scoreAudit({});
  assert.equal(none.score, 0);
  assert.equal(none.band, 'Early');
  assert.equal(none.recommendations.length, 3);
  const ready = scoreAudit({
    goal: 2, audience: 2, records: 2, reviewer: 2, system: 2, owner: 2, brief: 2,
  });
  assert.equal(ready.score, 100);
  assert.equal(ready.band, 'Ready to scope');
  assert.equal(ready.recommendations.length, 3);
});

test('bookkeeping health lists gaps and services, not prices', () => {
  const result = bookkeepingHealth({
    transactions: '500-plus', entities: 2, ap: false, ar: true, reconcile: 'never',
  });
  assert.ok(result.gaps.length >= 3);
  assert.ok(result.handles.includes('Monthly bookkeeping'));
  assert.doesNotMatch(JSON.stringify(result), /\$|₹|save|%/);
});

test('course outline follows duration and format', () => {
  const outline = courseOutline({ topic: 'Safety checks', audience: 'New hires', duration: 15, format: 'micro' });
  assert.equal(outline.lessons.length, 3);
  assert.match(outline.lessons[0].title, /Safety checks/);
  assert.match(outline.formatNote, /job/);
});

test('scenario branches and ends', () => {
  const first = scenarioStep(SCENARIO.start, 'pause');
  assert.equal(first.nextId, 'pause');
  assert.equal(first.done, false);
  const end = scenarioStep('pause', 'note');
  assert.equal(end.done, true);
  assert.match(end.feedback, /guidance/i);
});

test('localization checklist does not confirm languages', () => {
  const result = localizationScope({ languages: 'French, Arabic', types: ['courses'], voice: true, subtitles: false });
  assert.match(result.items[0], /ask us about yours/);
  assert.match(result.items.join(' '), /does not confirm/);
  assert.match(result.items.join(' '), /Voice-over/);
});

test('hiring brief has no salary', () => {
  const brief = hiringBrief({ role: 'Instructional designer', skills: 'Storyline, workshops', seniority: 'senior', location: 'Remote' });
  assert.equal(brief.role, 'Instructional designer');
  assert.deepEqual(brief.skills, ['Storyline', 'workshops']);
  assert.match(brief.notes.join(' '), /no salary/i);
});

test('AMC checklist echoes selected coverage', () => {
  const list = amcChecklist({ laptops: true, websites: true, software: false, servers: false, helpdesk: true });
  assert.match(list.items.join(' '), /Laptops/);
  assert.match(list.items.join(' '), /Website/);
  assert.match(list.items.join(' '), /helpdesk/i);
  assert.match(list.items.join(' '), /location/);
});

test('SEO quiz scores yes answers and lists fixes', () => {
  const result = seoChecklist({ titles: true, mobile: false, cta: true, links: false, intent: true });
  assert.equal(result.score, 3);
  assert.equal(result.total, 5);
  assert.equal(result.fixes.length, 2);
  assert.match(result.fixes.join(' '), /phone|next step|Link/);
});

test('LMS fit does not price by learners', () => {
  const withLms = lmsFit({ learners: '200 store staff', scorm: true, xapi: false, haveLms: 'yes', integrations: 'HR system' });
  assert.match(withLms.items.join(' '), /SCORM/);
  assert.match(withLms.items.join(' '), /does not price/);
  const without = lmsFit({ haveLms: 'no' });
  assert.match(without.items.join(' '), /Athena/);
});

test('goal planner maps words to published services', () => {
  const books = recommendPlan('monthly books and invoices');
  assert.equal(books.picks[0].name, 'Bookkeeping, Accounting & CPA Services');
  assert.equal(books.picks[0].to, '/bookkeeping-accounting-cpa');
  const hire = recommendPlan('hire a designer');
  assert.equal(hire.picks[0].name, 'Staff Augmentation & Payroll');
  assert.equal(hire.picks[0].to, '/staff-augmentation-payroll');
  const blank = recommendPlan('   ');
  assert.equal(blank.picks[0].to, '/elearning-digital-innovation');
  assert.ok(blank.picks.length <= 4);
  assert.doesNotMatch(JSON.stringify(books), /\$|₹|guarantee/i);
});

test('multi-need goals return more than one pillar', () => {
  const result = recommendPlan('We need to train our sales team online and manage our books');
  const names = result.picks.map((pick) => pick.name);
  assert.ok(names.includes('E-learning, Digital Innovation & Content Creation'));
  assert.ok(names.includes('Bookkeeping, Accounting & CPA Services'));
  assert.ok(result.picks.length >= 2 && result.picks.length <= 4);
  assert.equal(recommendPlan('train our sales team online').picks[0].name, 'E-learning, Digital Innovation & Content Creation');
  assert.equal(recommendPlan('staff augmentation and payroll').picks[0].to, '/staff-augmentation-payroll');
  const all = recommendPlan('train the team, manage the books, hire payroll staff, and build a website and brand');
  const allNames = all.picks.map((pick) => pick.name);
  assert.equal(all.picks.length, 4);
  assert.ok(allNames.includes('E-learning, Digital Innovation & Content Creation'));
  assert.ok(allNames.includes('Bookkeeping, Accounting & CPA Services'));
  assert.ok(allNames.includes('Staff Augmentation & Payroll'));
  assert.ok(allNames.includes('Digital Marketing, Website Creation & Brand Building'));
});

test('savings estimator uses only the numbers entered', () => {
  const result = estimateSavings({ people: 3, hoursPerWeek: 20, hourlyCost: 500, automatableShare: 0.4 });
  assert.equal(result.hoursSavedWeek, 24);
  assert.ok(Math.abs(result.hoursSavedMonth - 104) < 0.001);
  assert.equal(result.fte, 0.6);
  assert.equal(result.afterHoursWeek, 36);
  assert.equal(result.monthlySaving, result.hoursSavedMonth * 500);
  assert.equal(result.annualSaving, 24 * 52 * 500);
  assert.equal(estimateSavings({ people: 2, hoursPerWeek: 10, hourlyCost: 1, automatableShare: 0.01 }).automatableShare, 0.1);
  assert.equal(estimateSavings({ people: 2, hoursPerWeek: 10, hourlyCost: 1, automatableShare: 0.99 }).automatableShare, 0.8);
  assert.equal(estimateSavings({ people: -4, hoursPerWeek: 10, hourlyCost: 1, automatableShare: 0.4 }).beforeHoursWeek, 0);
  assert.doesNotMatch(JSON.stringify(result), /client|guarantee|case study/i);
});

test('delivery fit picks a published format', () => {
  assert.equal(deliveryFit({ setting: 'remote', live: true }).format, 'vilt');
  assert.equal(deliveryFit({ setting: 'job' }).format, 'micro');
  assert.equal(deliveryFit({ setting: 'room', live: true }).format, 'ilt');
});
