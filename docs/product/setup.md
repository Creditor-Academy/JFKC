# JFKC website: setup

> Farah's product documents folder (reviewed 12 Dec 2026) has no document for this repo. Until one is added, see `overview.md`.

## Local setup

> Derived from the repo's own files (README, package.json, lockfiles, env example, config, CI). Env vars are listed by NAME only: never commit values or paste them into prompts. "(verify)" = inferred, not confirmed by running it.

**Stack:** React 19 + Vite 8, Tailwind 4, oxlint, with a prerender step.

**Prerequisites:** Node.js + npm (not pinned; build verified on Node 24).

**Clone and install**
```bash
git clone https://github.com/Creditor-Academy/JFKC.git && cd JFKC
npm ci
```

**Environment variables (names only)**
- `VITE_CONTACT_SCRIPT_URL`: endpoint that receives contact-form submissions (see `GOOGLE_SHEETS_SETUP.md`); the site builds without it

**Services:** None; there is no backend in this repo.

**Migrations and seed data:** None.

**Run in dev:** `npm run dev` (Vite).

**Build, test, lint:** `npm run build` (vite build, then `scripts/prerender.mjs`; verified: 40 routes prerendered), `npm run lint` (oxlint), `npm run check-routes`, `npm run preview`. No tests.

**Default ports:** Preview 4173 (`vite.config.js`); dev uses the Vite default (verify).

**Depends on / used by:** None; the contact form posts to an external form endpoint.

**Common pitfalls**
- `npm run build` includes prerendering: a failure there means a route or page error, not a Vite problem.
- Static-hosting configs live in `deploy/`.
- Do not add private information to this public repo.


## Delivery workflow: coding → QA → PR → merge

1. Every change starts from a sprint task ID; write a short brief at `docs/ai-tasks/<TASK-CODE>.md` (template in `docs/ai-tasks/TEMPLATE.md`).
2. Work on a branch; never push directly to the default branch.
3. QA: one PR per bug or task, with a screenshot or recording and a preview/retest link; the fix counts only after the retest passes.
4. PR: a reviewer who is not the author; build green. No self-merges.
5. Merge: Team Lead reviews, PM merges. AI tools never merge.

Never put secrets or `.env` contents in code, prompts, docs or PRs.
