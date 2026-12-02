# Session 2026-11-30: NM Media and final year project case studies, then ver 3.0 pushed to main

Raw session record. Immutable once written. Follows `2026-11-29-project-handoff-screenshots.md` in the same project.

## Request
The owner asked to update the portfolio with their projects from `D:\Asus\Documents\Resume-CoverLetter-JobApplicationTracker\project-reports\` (read `README.md` first and follow its rules) and the CV `cv\master\2026-11-30-v6\content.json`: a case study per project from section 10 of each report, key numbers and stack tags, all figures identical to the CV, no client, clinic, brand or `*-VAULT` folder names, and a download link for `Leow-Kai-Wen-CV-02.pdf`. The first turn was plan-only ("do not make any changes first").

The agent reported what it knew and a plan. The owner's reply contradicted itself ("add them as case-study pages, include the CV download" and then "richer expandable case studies inside Experience, and do not have the CV download feature"). The agent followed the later instruction: **expandable case studies inside Experience, no CV download.** Later asks: commit and push to `redesign-v3`; push everything live to `main`; record this session in the wiki.

## What the agent found
- Reports: README rules (no client, clinic, doctor, brand or Instagram account names; `[confirm]` figures need the owner; facts win over reports; portfolio paragraphs are drafts to check against CV wording; do not publish the FYP repo because of hard-coded keys and a login bypass).
- CV v6 differs from CV v5 on the site: auto-reply channels are WhatsApp, SMS, email and Instagram (v5 had Facebook instead of SMS); patient portal bullets add 800+ tests, 72 API routes, 34 migrations and five reminder jobs; the social platform gains the 702 MB to about 6 MB retention fix, the 10-day silent stop and 527 posts across 4 accounts; CoreEx adds 1,600+ automated tests and row-level security on all 44 tables. The CV's CoreEx counts (49 MCP tools, 30 releases) now agree with the site.
- Conflicts flagged to the owner: the owner's earlier decision "no CV download because it contains a phone number" (CV v6 still has one); the auto-reply report says the system was in observe mode (drafts held, not sent) while the CV says "above 90% on replayed real conversations"; report-only figures not in the CV (58,500 lines, 137 test files, 71 active patients vs 80+, 110 commits, 63 migrations, 28 tables, 1,005 plus 430 CoreEx tests vs the CV's 1,600+); report 10 for the social platform says "moved to a new project" where the CV says retention was redesigned to stay on the free tier.
- Site structure: case studies in `src/content/projects/*.ts` (`Project` type, `category` only full-stack, component-library, web-design); NM Media work lives in `src/content/experience.ts` and renders through `ProjectCaseFile.tsx` (a pinned case-file on desktop).

## What changed (commit `d43c82d`, files only)
- `src/content/types.ts`: `ExperienceProject.story?: { lead, paragraphs, facts? }`.
- `src/content/experience.ts`: rewritten from CV v6. AI Auto-Reply, Patient Portal and Social Media Platform each got a `story` (lead, paragraphs, facts such as 800+ tests, 72 API routes, 34 migrations, 5 reminder jobs, 702 to 6 MB, 527 posts, 4 accounts, 200 calls per hour, about 1 in 10). The other NM Media entries and Elite Expo got the v6 bullets only. The TARUMT education entry gained the final year project (campus carpool and social app, carpooling module only, no repo link, says it is a prototype with no automated tests).
- `src/components/sections/home/ProjectCaseFile.tsx`: a "Read the case study" / "Back to summary" toggle (swaps the bullets for the story and facts, `aria-expanded`, refreshes ScrollTrigger); the case-file does not pin when a section has one project; the pinned card has `max-h-[82svh]` with inner scroll and `data-lenis-prevent`.
- `src/content/projects/coreex.ts`: added the "1,600+ automated tests" stat and the "44 tables with row-level security, enforced by a schema test" line in the outcome text.
- Left out on purpose: report-only figures, any AI-agent method wording (stays in About only), client, clinic and brand names, any CV download link.

## Verification
- `npm run build` passed. `npx eslint` on the changed files and `npx tsc --noEmit` were clean. The repo-wide `npm run lint` reports about 1,750 errors, almost all in the minified `public/v1` bundle (not investigated; the vault notes say ESLint should ignore `public/**`).
- Leak grep on `experience.ts` and `coreex.ts` for `vault`, `nm-social`, `nmsm`, `asar`, `clinic` and `doctor`: only the word "clinic" in a code comment.
- Browser check on `site-dev` (port 3200): four "Read the case study" buttons; the auto-reply story opened with no console errors; the open card is about 750 px tall, which fits at 1440 x 900. The later `max-h` / inner-scroll change was only lint and type-checked. Not viewed: the other cards, mobile, short laptop heights, Safari, Firefox.
- No `ponytail-review` or `code-review` was run; no subagent was used.

## Git
- Commit `d43c82d` pushed to `origin/redesign-v3` (`711af03..d43c82d`) with only the four source files. The uncommitted `vault/wiki` edits and new vault files from the 2026-11-29 session were left out.
- The owner then asked to make everything live. `main` was a strict ancestor of `redesign-v3` (0 behind, 63 ahead), so the agent pushed `redesign-v3:main` as a fast-forward (`a47da3a..d43c82d`) and moved the local `main` ref with `git branch -f`. `git switch main` had been refused because of the uncommitted vault edits. Local `main`, `origin/main` and `redesign-v3` all show `d43c82d`. This published the whole ver 3.0 redesign, not only this session's changes. No pull request.
- Not confirmed: that Vercel built the production deployment or that lkw22studio.com serves ver 3.0.

## Deliberately not done
- No CV download and no `Leow-Kai-Wen-CV-02.pdf` copied into `public/` (owner decision, see above). The old `public/document/LeowKaiWen-Resume.pdf` was not touched.
- No separate `/projects/[slug]` pages for the NM Media work; the `Project.category` type was not extended.
- No images for the new case studies (the reports contain none).

## Open follow-ups
- Check the production deployment and the contact form env vars (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`) now that ver 3.0 is on `main`; send one real test message.
- Owner will fix remaining issues later; the draft markers (`DRAFT`, `TODO(owner)`) from `npm run check:launch` are still in the content.
- Owner to confirm the report items marked `[confirm]` before any of them are used (patient count, whether auto-send is live, test counts).
- Update the CV link to `https://lkw22studio.com`. The CV v6 website field already uses it.
