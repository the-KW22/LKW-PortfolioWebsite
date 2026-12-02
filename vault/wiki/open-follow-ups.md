---
type: how-to
updated: 2026-11-30
sources: [raw/sessions/2026-11-25-lint-webp-cleanup.md, raw/sessions/2026-11-27-ver3-redesign-build.md, raw/sessions/2026-11-27-agent-workflow.md, raw/sessions/2026-11-27-hero-scene-rebuild.md, raw/sessions/2026-11-27-issues-2-to-10.md, raw/sessions/2026-11-27-issues-5-6-7-11-redesign.md, raw/sessions/2026-11-27-issues-12-to-20-polish.md, raw/sessions/2026-11-29-project-handoff-screenshots.md, raw/sessions/2026-11-30-nm-media-case-studies-and-launch.md]
---
# Open follow-ups

## Ver 3.0 before launch (owner)
- Screenshots are in and the X-ray boxes re-aligned (2026-11-29). `npm run check:launch` still reports 124 DRAFT / TODO(owner) markers. Owner to supply: why CoreEx exists and what was learned on each project, and whether Nano Banana or Kling made Moonwave's stills; and to approve the drafted case-study text and X-ray notes. Also decide whether the Gmail address and real name in CoreEx's public git history are fine, and whether the CoreEx README saying it is built with AI coding agents conflicts with the "only in About" rule. Details: `docs/v3-owner-todo.md`, `docs/handoff/` ([[image-pipeline]], [[projects-showcase]], [[2026-11-29-project-handoff-screenshots]]).
- Public-repo cleanups from the handoff files (not done): Moonwave hard-coded local path and untouched README, Brickly unused AI Studio dependencies, Unsplash and Vecteezy image licences, PetCare README. The CV claims GSAP and Framer Motion for all three web designs but only Brickly uses them.
- Not browser-checked after the 2026-11-29 changes: the CoreEx search and graph and the AsteroidUI detail and registry X-ray layers, and the Moonwave, Brickly and PetCare pages; no code review was run.
- Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` to Vercel (Preview and Production), then send one real test message ([[contact-form]], [[deployment-vercel]]).
- On the Vercel preview: run Lighthouse (mobile and desktop), test Safari, Firefox and a real phone.
- Launch (Phase 10): `main` was fast-forwarded to `redesign-v3` on 2026-11-30 (`d43c82d`). Still to do: confirm the production deployment and that lkw22studio.com serves ver 3.0, and add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` to the Production environment ([[ver3-build-process]]). CV v6 already uses the lkw22studio.com link and the 49 / 30 / 14 numbers.
- NM Media case studies (2026-11-30): only the auto-reply card was viewed in the browser; check the other cards, mobile, short laptop heights (the pinned card scrolls inside at 82svh), Safari and Firefox; no code review run. The report items marked `[confirm]` (patient count, whether auto-send is live, test counts) need the owner before any are used. Repo-wide `npm run lint` shows about 1,750 errors, mostly from `public/v1`; ESLint should ignore it ([[2026-11-30-nm-media-case-studies-and-launch]]).
- Check whether the ver 2.0 archive's PDF `/v2/document/LeowKaiWen-Resume.pdf` contains a phone number ([[versioning-and-archives]]).

## GitHub issues (the-KW22/LKW-PortfolioWebsite)
- #1 hero R3F scene: closed 2026-11-27. Still to check: real GPU or laptop, Safari, Firefox, a real touch device; Lighthouse on the Vercel preview. Open from the hero review: the CSS cursor ring lags 0.45 s behind the shader lens, so they can drift on fast moves (item 4, not fixed); device thresholds in `heroCapability.ts` are unchanged ([[ver3-owner-decisions]]).
- `npm run lint` fails on stale `.claude/worktrees/*/.next` output (pre-existing). It should ignore `.claude/worktrees`.
- Closed 2026-11-27, each with a GitHub comment: #2 draggable ruler (`0697674`), #3 Atlas intro fit (`5c8dd37`), #4 Atlas scroll cue (`fb34355`), #8 menu fits one screen (`2ea4981`), #9 menu links land on the section (`0aa3fd4`), #10 Screens gallery scroll (`bc610d9`). Details: [[2026-11-27-issues-2-to-10]].
- Closed later the same day, each with a GitHub comment: #5 Experience pinned case-file (`347c3bd`), #6 Tech Stack settled grid (`913aeff`), #7 Services bento (`448fdbe`), #11 Atlas background (`220cdc1`). Also fixed without an issue: hollow ring drag cursor (`8156816`). **No GitHub issues are open.** Details: [[2026-11-27-issues-5-6-7-11-redesign]].
- New from that session: Atlas frame times unmeasured (check on a real desktop while dragging; if it stutters remove `.atlas-far-dust`, then `.atlas-far-light`); not tested: real reduced-motion, tablet, touch, Safari, Firefox; no code review run on the new work; the home page is wider than the viewport because of the hero `.hero-floor` (`-right-1/2`, pre-existing, not fixed).
- Not tested on real hardware: Safari, Firefox, a real trackpad, a touch tablet, the owner's laptop. The #4 cue may need to be bolder (owner's call).
- `redesign-v3` and `main` both point at `d43c82d` (pushed 2026-11-30). No pull request was used.

## Ver 2.0 items (live site and `/v2`)
- Browser check: Home, Projects, Contact, 404; project screenshots; refactored animations ([[code-quality]]).
- Delete the unreferenced `images/promote-images/*`.
- `next.config.ts` had no image config; `shadcn` and duplicate `lucide` were cleaned up in ver 3.0 Phase 0 (not on `main`).

## Agent workflow (2026-11-27)
- [[agent-workflow]] was used for issues #2 to #10 (Haiku fixes, each re-verified by the main agent); tune the Haiku/Sonnet thresholds after more tasks. Review is not mandatory for trivial and simple tiers. The later rebuilds (#5, #6, #7, #11) were done by the main agent directly, without review; see [[agent-workflow]].

- Closed 2026-11-27 (third session), each with a GitHub comment: #12 hero header clearance (`87b20d1`, `f4e9def`), #13 hero x-ray removed (`a8d8393`), #14 About titles (`3e80ae2`), #15 Atlas "‹ DRAG ›" cursor (`ef8174d`, `5bce31a`), #16 Experience company name while pinned (`cbfe836`), #17 Studies university row (`a14f03c`), #18 Tech Stack labels (`a995499`), #19 Services one screen (`745cd15`), #20 Contact "g" (`345fc3a`, `05bc10f`). Pushed up to `f4e9def`; the owner confirmed all nine on the Vercel preview. **No GitHub issues are open.** Details: [[2026-11-27-issues-12-to-20-polish]].
- New from that session: #14 highlights every "AI" in the About paragraph (needs phrase matching in `SplitText.tsx`); #18 labels are a dim lime (owner may want stronger or violet); Contact entrance animation not checked with the larger mask padding; Services not checked at other short laptop heights, tablet or touch; no code review run.

## History
- 2026-11-29: "Supply CoreEx and AsteroidUI screenshots" is done; the push state is now `711af03`. See [[2026-11-29-project-handoff-screenshots]].
- 2026-11-27: replaced "Commit `2896cdc` is not pushed" (it is in the history pushed with `redesign-v3`); removed the item about listing extra Vercel projects (ver 3.0 features CoreEx, AsteroidUI, Moonwave, Brickly and PetCare; the Portfolio Landing Page, `landing-page-design01`, was deliberately dropped). See [[2026-11-27-ver3-redesign-build]].
- 2026-11-27: "#1 not committed and not closed" is out of date. #1 is closed and `redesign-v3` is pushed (50264b9..bc610d9). See [[2026-11-27-issues-2-to-10]].
- 2026-11-27: "Still open: #5, #6, #7, #11" is out of date; all four are closed. See [[2026-11-27-issues-5-6-7-11-redesign]].
- 2026-11-27: "`redesign-v3` pushed ... (`bc610d9..8156816`)" is out of date; it is now pushed up to `f4e9def` (still no pull request). See [[2026-11-27-issues-12-to-20-polish]].
- 2026-11-30: "the merge into `main` (Phase 10) is still to do" and the push state `711af03` are out of date; `main` now equals `redesign-v3` at `d43c82d`. See [[2026-11-30-nm-media-case-studies-and-launch]].
