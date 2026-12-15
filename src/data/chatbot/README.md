# Website chatbot knowledge

`knowledge.json` is the only source the on-site helper uses. It does not call an API.

## Add a question

1. Find the intent, or add one with a new `id`.
2. Add the visitor’s wording to `questions`. Three or more phrasings work better than one.
3. Write `answer` from a page that is already published. Do not add prices, client names, stats, or timelines that are not on the site.
4. Add `links` with an internal `to` path or an external `href`.

## Check it

```bash
npm test
```

The matcher is TF–IDF over the intent title and questions, with a small synonym list in `match.js` (`cpa` → bookkeeping, `cost` → pricing, and similar). If a new phrasing loses to the wrong intent, add that phrasing to `questions` or extend `CANON` in `match.js`.

Quick replies in `chips` jump straight to an intent id. The low-confidence reply is `fallback` in the JSON.
