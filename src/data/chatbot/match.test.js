import assert from 'node:assert/strict';
import test from 'node:test';
import knowledge from './knowledge.json' with { type: 'json' };
import { buildIndex, matchQuery } from './match.js';

const index = buildIndex(knowledge);

const cases = [
  ['what services do you offer', 'services-overview'],
  ['instructional design', 'content-design'],
  ['do you design ilt and vilt content', 'content-ilt-vilt'],
  ['we already have content can you work with it', 'content-existing'],
  ['are you scorm ready', 'lms-ready'],
  ['custom elearning development', 'elearning'],
  ['what elearning formats do you build', 'elearning-formats'],
  ['staff augmentation', 'recruitment'],
  ['hardware amc for laptops', 'it-amc'],
  ['do you maintain websites', 'it-websites'],
  ['cpa bookkeeping', 'bookkeeping'],
  ['chartered accountant review', 'bookkeeping-hybrid'],
  ['who is bookkeeping for', 'bookkeeping-who'],
  ['do you localize courses', 'translation'],
  ['which languages do you cover', 'translation-languages'],
  ['seo services', 'marketing'],
  ['do you guarantee rankings', 'marketing-guarantee'],
  ['gamification and vr', 'immersive'],
  ['what is athena lms', 'athena-lms'],
  ['what is vilt', 'training-delivery'],
  ['compliance module', 'training-modules'],
  ['what products do you have', 'products'],
  ['showreel', 'portfolio-samples'],
  ['which industries do you work with', 'industries'],
  ['are you hiring', 'careers'],
  ['free ai audit', 'free-ai-audit'],
  ['how much does it cost', 'pricing'],
  ['how fast do you reply', 'reply-time'],
  ['whatsapp number', 'whatsapp'],
  ['seattle office hours', 'hours-us'],
  ['new delhi address', 'office-india'],
  ['do you support on site', 'onsite-support'],
  ['book a free consultation', 'consultation'],
  ['linkedin', 'linkedin'],
];

test('knowledge base is large enough', () => {
  const questions = knowledge.intents.reduce((sum, intent) => sum + intent.questions.length, 0);
  assert.ok(knowledge.intents.length >= 50, `intents ${knowledge.intents.length}`);
  assert.ok(questions >= 150, `questions ${questions}`);
});

test('sample questions match the expected intent', () => {
  assert.ok(cases.length >= 20);
  const misses = [];
  for (const [question, id] of cases) {
    const result = matchQuery(question, index);
    if (!result.confident || result.intent?.id !== id) {
      misses.push(`${question} -> ${result.intent?.id || 'none'} (${result.score.toFixed(3)}) expected ${id}`);
    }
  }
  assert.deepEqual(misses, []);
});

test('unknown questions are not confident', () => {
  const result = matchQuery('asdf qwerty quantum pottery', index);
  assert.equal(result.confident, false);
});

test('pricing never returns a number', () => {
  const result = matchQuery('how much does bookkeeping cost', index);
  assert.equal(result.intent?.id, 'pricing');
  assert.match(result.intent.answer, /Custom quote/);
  assert.doesNotMatch(result.intent.answer, /\$|₹|£|€|\d+\s*(rupee|dollar|usd|inr)/i);
});
