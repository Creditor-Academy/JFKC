import assert from 'node:assert/strict';
import test from 'node:test';
import { estimateSavings } from './tools/logic.js';
import { estimatorDefaults, estimatorServiceKeys } from './estimatorDefaults.js';

const required = [
  'home',
  'content-design',
  'elearning-digital-innovation',
  'recruitment-staffing',
  'it-assets-amc',
  'cpa-bookkeeping',
  'data-translation-localization',
  'digital-marketing',
  'immersive-learning',
  'learning-technology',
  'training-delivery',
  'training-modules',
];

test('every service page has estimator defaults', () => {
  for (const key of required) {
    const defaults = estimatorDefaults[key];
    assert.ok(defaults, key);
    assert.ok(defaults.people >= 1 && defaults.people <= 20);
    assert.ok(defaults.hoursPerWeek >= 1 && defaults.hoursPerWeek <= 40);
    assert.ok(defaults.hourlyCost > 0);
    assert.ok(defaults.currency === 'INR' || defaults.currency === 'USD');
    const result = estimateSavings({
      people: defaults.people,
      hoursPerWeek: defaults.hoursPerWeek,
      hourlyCost: defaults.hourlyCost,
      automatableShare: 0.4,
    });
    assert.ok(result.hoursSavedWeek > 0);
    assert.equal(result.automatableShare, 0.4);
  }
  assert.equal(estimatorServiceKeys.length, required.length);
});
