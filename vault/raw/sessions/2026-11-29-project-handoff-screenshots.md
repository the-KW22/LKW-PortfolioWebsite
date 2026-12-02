# Session 2026-11-29: project agents' handoff, screenshots and facts applied

Raw session record. Immutable once written. Follows `2026-11-27-issues-12-to-20-polish.md` in the same project.

## Request
The owner asked what only they could supply (screenshots, facts, approvals). The agent listed it from `docs/v3-owner-todo.md` and `npm run check:launch` (NOT READY, 139 items), then wrote a prompt (`docs/v3-agent-handoff-prompt.md`) for the agents working in the CoreEx, AsteroidUI, Moonwave, Brickly and PetCare repos. The owner had those agents gather the material into `docs/handoff/` and `public/images/projects/`, then asked the portfolio agent to use it. Later asks: commit, push, and record this session in the wiki.

## What the project agents delivered
- `docs/handoff/coreex.md` (plus `coreex-agent-prompt.md`), `asteroidui.md`, `moonwave.md`, `brickly.md`, `petcare.md`.
- 12 CoreEx WebP screenshots (1600 x 900, seeded local demo account, scanned for emails and tokens) and 3 AsteroidUI screenshots (captured from the live site).
- `coreex-chat.webp` is a labelled mock: a real Chat panel with a sample question and answer and a visible "ILLUSTRATIVE MOCK" banner, because the local app had no model key. The owner approved this on 2026-11-29.
- Measured X-ray region boxes (percent of the 1600 x 900 image) for each screenshot.

## Verified facts (from the handoff files)
- CoreEx: 49 MCP tools, 30 tagged releases (latest v0.23.1 on 2026-11-25), 14 ADRs. Repo public since 2026-11-25. The Edge Function name was already changed. Live demo https://core-ex.vercel.app is invite-only. The Request access form saves requests in Admin with no automatic reply, and the free Render API can take about a minute on first request.
- AsteroidUI: 9 components, 11 registry items; ButtonContract and ParticleContract are hand-written comparison boards (settings and responses, each beside a live sample). Status "In progress" is accurate.
- Moonwave: React, Vite, TypeScript, Tailwind, Lenis. No GSAP and no Motion, so the CV claim is wrong for it. Hero video made with Higgsfield (owner confirmed). Scroll reveals use IntersectionObserver and CSS.
- Brickly: GSAP (marquee loop), Motion (scroll-linked hero, in-view reveals, count-ups), Lenis. Hero video made with Higgsfield (owner confirmed). Started from a Google AI Studio template with unused dependencies.
- PetCare: Next.js, Tailwind, shadcn/ui, Lenis; no GSAP or Motion. The owner confirmed the design is not original (reference: a pet-grooming demo on uupm.cc). The booking form is a front-end demo that sends nothing.

## What changed in the repo
- Commit `620119b`: `src/content/projects/{coreex,asteroidui,petcare,moonwave,brickly,xray}.ts`, the screenshots, `docs/handoff/*`, `docs/v3-agent-handoff-prompt.md`, and an update block in `docs/v3-owner-todo.md`.
  - CoreEx: hero and six gallery screens (editor, graph, search, chat mock, tokens, career board) with alt text; the Chat caption says "illustration: sample answer, not a live response".
  - AsteroidUI: hero plus two gallery screens; Tailwind CSS and GSAP added to the stack list.
  - X-ray: CoreEx and AsteroidUI boxes re-aligned to the measured regions; notes moved into empty areas of each screenshot; the contract-panel `TODO(owner)` note replaced with the verified description; the CoreEx chat-button box widened and labelled "Chat" so its label was not clipped.
  - PetCare: "designed in Figma" and "static build of the Figma mockup" replaced with "reference design rebuilt in code".
  - Moonwave: stack shows Higgsfield instead of Nano Banana and Kling; approach text describes the real techniques.
  - Brickly: Higgsfield added to the stack; approach text names which library does what.
- Commit `711af03`: the vault pages and session notes from the earlier issues #12 to #20 session.
- Pushed `redesign-v3` to origin (`f4e9def..711af03`). No pull request; `main` unchanged.

## Verification
- `npx tsc --noEmit` clean; `npx eslint src/content` clean; the earlier full `npm run lint` background run finished with exit 0 and no output; `npm run build` passed.
- `npm run check:launch`: "Screenshot coming" placeholders 0 (was 10); 124 DRAFT / TODO(owner) markers remain (139 items in total before).
- Browser check at 1440 x 900 on `site-dev` (port 3200): all seven CoreEx images load; the X-ray layer was inspected for the CoreEx hero, editor and tokens, and the AsteroidUI catalog. The CoreEx search and graph, the AsteroidUI detail and registry X-ray layers, and the Moonwave, Brickly and PetCare pages were not inspected in the browser. Not tested: Safari, Firefox, phone, tablet.
- No `ponytail-review` or `code-review` was run.

## Deliberately not done
- No text was written for the owner's motivation or "what I learned" (CoreEx, AsteroidUI, Moonwave, Brickly, PetCare); they stay `TODO(owner)`. The AsteroidUI handoff offered first-person drafts "on the owner's behalf"; they were not used.
- Extra CoreEx images (landing, calendar, applications list, resume, MCP docs) were delivered but not placed.
- Public-repo cleanups listed in the handoff files were not touched (Moonwave hard-coded local path and untouched README, Brickly unused AI Studio dependencies, image licences for Unsplash and Vecteezy, PetCare README).

## Open follow-ups
- Owner: why CoreEx exists, what was learned on each project, whether Nano Banana or Kling made Moonwave's stills, approval of every DRAFT text, whether the Gmail address and real name in CoreEx's public git history are fine, whether the CoreEx README saying it is built with AI coding agents conflicts with the "only in About" rule.
- Owner: the repo cleanups above.
- Still from before: `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in Vercel, Lighthouse and Safari, Firefox and phone checks on the preview, Phase 10 launch, CV link and CoreEx numbers.
