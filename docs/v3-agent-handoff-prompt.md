# Prompt to send to the project agents (copy everything below the line)

---

You are helping me finish my portfolio website (ver 3.0, repo at `D:\Personal Projects Folder\Personal Portfolio Website\portfolio-website-ver-2.0`, branch `redesign-v3`). The portfolio agent is waiting on material that only exists in this project's repo and running app. Please gather it and hand it over in the format below. Do not edit or commit anything in the portfolio repo except the files named under "Deliver to". Do not commit or push in this project either.

## Rules (apply to everything)

1. **No secrets or personal data.** Before saving any screenshot or text, check it for: tokens, API keys, passwords, emails, phone numbers, real names of other people, client names, personal notes, private URLs. Hide or crop them (token values must show as dots or be blurred). If a screen cannot be made safe, skip it and say why.
2. **Facts only from the repo and the running app.** Read README, docs, ADRs, git log and the code. If something cannot be found or is a matter of my opinion (why I built it, what I learned), write `NEEDS OWNER` instead of inventing it. You may offer a draft marked `DRAFT`, based on evidence, and cite the file it came from.
3. **Screenshots:** WebP, 1600 x 900 (16:9), dark theme if the app has one, realistic but harmless sample data, no browser chrome, no cursor, no dev overlays or error toasts. Convert PNG to WebP with quality about 85. Use the exact filenames listed.
4. **Report plainly.** If a screenshot could not be taken, a fact could not be found, or you were unsure, say so. Do not claim something is done unless the file exists.

## Deliver to

- Images: `D:\Personal Projects Folder\Personal Portfolio Website\portfolio-website-ver-2.0\public\images\projects\<slug>\<filename>.webp`
- Facts: `D:\Personal Projects Folder\Personal Portfolio Website\portfolio-website-ver-2.0\docs\handoff\<slug>.md` (create the folder if missing)

Use the section below that matches the project you are working in. Ignore the others.

---

## If you are the CoreEx agent (slug: `coreex`)

**Screenshots** (`public/images/projects/coreex/`):

| Filename | Shows |
|---|---|
| `coreex-hero.webp` | Main items page with the command palette open and the chat dock visible. Best-looking screen; used as the hero and the Atlas thumbnail |
| `coreex-editor.webp` | Notes editor with the save status visible |
| `coreex-graph.webp` | Knowledge graph with enough nodes to look alive |
| `coreex-search.webp` | Search showing both word match and meaning (semantic) results |
| `coreex-chat.webp` | Chat answering from notes, with sources shown |
| `coreex-tokens.webp` | MCP access tokens screen. **Token value must be hidden** |
| `coreex-career.webp` | Applications board (optional) |

Do not use anything from the `portfolio-screenshots` folder unless it passes rule 1. Use seed or demo data.

**Facts** (`docs/handoff/coreex.md`), one short section each:

1. Current numbers, verified from the repo today: MCP tool count (expected 49), tagged releases with the date of the latest (expected 30), ADR count (expected 14). Say if any differ and show how you counted.
2. **Public-release check:** confirm the Supabase Edge Function name (or any other internal name noted in the career wiki as needing a change before the repo goes public) has been changed. List any remaining secrets, private URLs, or personal data in the repo or git history that would be a problem if the repo is public.
3. For each of these screens, the on-screen position (x, y, width, height as percentages of the 1600 x 900 image) of its main UI regions (for example sidebar, editor, command palette, chat dock, graph canvas, token list), and one sentence on what each region does. This is so the portfolio's X-ray overlay can be aligned to the real screenshots.
4. Problem: why this project exists. Draft from the README, mark `DRAFT`, and add `NEEDS OWNER` for the real motivation.
5. Outcome: what shipped and what is not done yet. Draft from the changelog and releases, mark `DRAFT`. "What I learned and would change" is `NEEDS OWNER`.
6. Live demo: the URL, and whether it is invite-only. Confirm "Invite-only demo, request access" is accurate.
7. The GitHub URL and whether the repo is currently public or private.

---

## If you are the AsteroidUI agent (slug: `asteroidui`)

**Screenshots** (`public/images/projects/asteroidui/`):

| Filename | Shows |
|---|---|
| `asteroidui-hero.webp` | Component catalog page |
| `asteroidui-detail.webp` | One component page with live examples |
| `asteroidui-registry.webp` | Install command and registry items |

The live site is https://asteroid-ui.vercel.app. Capture from the local app or the live site, whichever looks right.

**Facts** (`docs/handoff/asteroidui.md`):

1. What the ButtonContract and ParticleContract panels show, as seen in the app and the code (what they list, what they are for).
2. Position (percent of the 1600 x 900 image) of the main UI regions on each screenshot, with one sentence each, for X-ray alignment.
3. Problem: who it is for and why it is being built. Draft from the README, mark `DRAFT`, add `NEEDS OWNER` for motivation.
4. Outcome: what exists today (component count, registry items, install method) and the stated next step in one sentence (from the roadmap or TODOs). Mark `DRAFT`.
5. Stack as shown in `package.json` (frameworks, animation libraries, registry tooling).
6. GitHub URL, live URL, and status wording ("In progress" is the current label; say if it should change).

---

## If you are the Moonwave, Brickly or PetCare agent (slug: `moonwave`, `brickly` or `petcare`)

No new screenshots needed. **Facts** (`docs/handoff/<slug>.md`):

1. Approach: why this layout, what the main animation does, and how it works (name the techniques).
2. Moonwave only: which AI tools (Nano Banana, Kling, others) produced which assets. Find evidence in the repo, prompts, asset folders, or commit messages. Otherwise `NEEDS OWNER`.
3. Brickly only: whether AI image or video tools were used for the hero. Evidence or `NEEDS OWNER`.
4. PetCare only: whether the Figma design was my own (look for Figma links, file names, credits) and which parts animate. Evidence or `NEEDS OWNER`.
5. Stack check from `package.json` and imports. My CV lists GSAP and Framer Motion for all three sites, but the portfolio agent only found GSAP and Motion in Brickly. Report exactly which animation libraries each repo uses, with the file that proves it.
6. Outcome and what I learned: draft one sentence each from the repo, mark `DRAFT`, then `NEEDS OWNER`.
7. Confirm the project is a self-initiated design and build exercise with sample content (no client work or real client names anywhere in the repo or assets).
8. Repo URL, live URL, and anything in the repo that should not be public.

---

## When you finish

Reply with: (a) the list of files you created, with their sizes; (b) every screenshot you skipped and why; (c) every `NEEDS OWNER` item, as a short list I can answer in one message; (d) anything surprising you found (leaked secrets, private data, wrong numbers).
