import assert from 'node:assert/strict';
import test from 'node:test';
import knowledge from './knowledge.json' with { type: 'json' };
import { assistants } from '../assistants.js';
import { buildIndex, matchQuery } from './match.js';

const index = buildIndex(knowledge);
const books = assistants['cpa-bookkeeping'];

test('bookkeeping assistant boosts its own intents and still answers general questions', () => {
  const scoped = { boostIds: books.boostIds };
  const reconciliation = matchQuery('do you do bank reconciliation', index, scoped);
  assert.equal(reconciliation.confident, true);
  assert.equal(reconciliation.intent.id, 'bookkeeping');

  const started = matchQuery('how do i get started', index, scoped);
  assert.equal(started.confident, true);
  assert.equal(started.intent.id, 'consultation');

  const whatsapp = matchQuery('whatsapp number', index, scoped);
  assert.equal(whatsapp.intent.id, 'whatsapp');

  const pricing = matchQuery('how much does bookkeeping cost', index, scoped);
  assert.equal(pricing.intent.id, 'pricing');
  assert.doesNotMatch(pricing.intent.answer, /\$|₹|\d+/);
});

test('bookkeeping scope prefers bookkeeping when the question also names another service', () => {
  const query = 'cpa and recruitment';
  const plain = matchQuery(query, index);
  const scoped = matchQuery(query, index, { boostIds: books.boostIds });
  assert.equal(plain.intent.id, 'recruitment');
  assert.equal(scoped.confident, true);
  assert.ok(scoped.intent.id.startsWith('bookkeeping'));
  assert.equal(matchQuery('staff augmentation', index, { boostIds: books.boostIds }).intent.id, 'recruitment');
  assert.equal(matchQuery('instructional design', index, { boostIds: books.boostIds }).intent.id, 'content-design');
});

test('gst is not invented as a bookkeeping fact', () => {
  const result = matchQuery('do you file gst returns', index, { boostIds: books.boostIds });
  const text = result.intent?.answer || '';
  assert.doesNotMatch(text, /GST|gst/);
  if (result.confident) assert.doesNotMatch(text, /we file|we do gst/i);
});

test('assistant chips point at published intents', () => {
  const ids = new Set(knowledge.intents.map((intent) => intent.id));
  assert.equal(books.chips.length >= 4 && books.chips.length <= 6, true);
  for (const chip of books.chips) assert.ok(ids.has(chip.intent), chip.intent);
  assert.match(books.greeting, /published JFKC pages/);
  assert.doesNotMatch(`${books.name} ${books.greeting} ${books.blurb}`, /Grok|ChatGPT|OpenAI|Claude|Gemini/i);
});
