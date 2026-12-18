# S4-DEPLOY-SEO: SEO deploys (Tue): Athena LMS #276, #278, #274, #277, #275 (after a team member written go
Owner: assigned engineer (see internal sprint plan)   Sprint: S4   Branch: feature/s4-deploy-seo
Product: 10. Website fixes + deploys   Priority: P0   Estimate: 4 h   Status in plan: Planned

## Schedule
- 15 Dec Tue (S4-DEPLOY-SEO.1): 2 h, P0 - SEO deploys (Tue): Athena LMS #276, #278, #274, #277, #275 (after a team member written go-ahead)
- 16 Dec Wed (S4-DEPLOY-SEO.2): 2 h, P0 - SEO deploys (Wed): JFKC #6; Lumen LiFi fixes; eBook /pricing nginx (SEO config requested by a team member, not an eBook fix) (after a team member written go-ahead)

## Goal
SEO deploys (Tue): Athena LMS #276, #278, #274, #277, #275 (after a team member written go-ahead)

Product context: [docs/product/features.md](../product/features.md), [docs/product/vision.md](../product/vision.md). Section match: TODO (PM to confirm which feature-list item this task closes).

## Acceptance criteria
- [ ] The work described in Goal is done exactly as written (no extra scope).
- [ ] Referenced PRs are resolved as the task says (merged by the PM, or closed with a reason).
- [ ] The bug is reproduced first, then shown fixed (steps + screenshot or log in the PR).
- [ ] Deployed only after a team member written go-ahead; deploy log linked.
- [ ] PR title starts with S4-DEPLOY-SEO, links this brief, Team Lead reviewed, PM merges (AI never merges).
- [ ] EOD line: S4-DEPLOY-SEO | <hours> | <tool> | <quota note> | <PR link>
- [ ] Detailed functional criteria: TODO (PM to confirm)

## Files touched (only these are relevant)
- TODO (Team Lead to confirm before coding; the AI agent must list files in its plan and get them confirmed)

## Decisions (do not revisit)
- Scope and hours as approved in the Sprint 4 plan (FINAL, 10 Dec 2026).
- No secrets or .env values in code, prompts or PRs.

## Current state (checked 12 Dec 2026)
Repo: Creditor-Academy/JFKC (named in task text)
Last commit on default branch: 116aa7a6 "Merge pull request #16 from Creditor-Academy/seo/jfkc-custom-vs-ots-page-one-202" (author withheld, 2026-12-10)
- Referenced PR #6 merged 2026-12-04 by a maintainer: "Serve prerendered HTML for slashless sitemap URLs"
- Referenced PR #274: not found in open PRs or PRs merged/closed since 21 Nov (older, or in a different repo; TODO verify)
- Referenced PR #275: not found in open PRs or PRs merged/closed since 21 Nov (older, or in a different repo; TODO verify)
- Referenced PR #276: not found in open PRs or PRs merged/closed since 21 Nov (older, or in a different repo; TODO verify)
- Referenced PR #277: not found in open PRs or PRs merged/closed since 21 Nov (older, or in a different repo; TODO verify)
- Referenced PR #278: not found in open PRs or PRs merged/closed since 21 Nov (older, or in a different repo; TODO verify)

## Implementation plan
1. Read this brief, docs/product/*.md and the referenced PRs above.
2. Write a short plan (files to change, approach) in the PR description; Team Lead confirms it.
3. Implement on branch feature/s4-deploy-seo from the default branch; small commits prefixed with S4-DEPLOY-SEO.
4. Run the repo lint/build/tests from docs/product/setup.md; fix failures.
5. Self-QA against the acceptance criteria; attach evidence.
6. Open the PR, request Team Lead review; PM merges.

## Dependencies and blockers
- Deploy needs a team member written go-ahead
- Sequenced after another item (see task text)

## AI suitability: Medium
AI can help draft, but the owner must confirm files and behaviour first.

## Open questions
- TODO (PM to confirm): exact functional acceptance criteria and affected screens/endpoints.
