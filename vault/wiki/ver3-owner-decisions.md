---
type: decision
updated: 2026-11-30
sources: [raw/sessions/2026-11-29-project-handoff-screenshots.md, raw/sessions/2026-11-27-ver3-redesign-build.md, raw/sessions/2026-11-27-hero-scene-rebuild.md, raw/sessions/2026-11-27-issues-2-to-10.md, raw/sessions/2026-11-27-issues-5-6-7-11-redesign.md, raw/sessions/2026-11-27-issues-12-to-20-polish.md, raw/sessions/2026-11-30-nm-media-case-studies-and-launch.md]
---
# Ver 3.0 owner decisions

Decisions made by the owner while designing and reviewing [[ver3-redesign]].

## Positioning and content
- Headline "Full-Stack Developer | AI Engineer". Five projects only ([[projects-showcase]]). No CGPA or language levels, no phone number on the site, employer NM Media named with generic project names and no client names.
- **No CV download and no `/resume`** (decided 2026-11-26, repeated 2026-11-30 for CV v6): the CV contains a phone number. The owner briefly asked for a `Leow-Kai-Wen-CV-02.pdf` download and then withdrew it.
- **NM Media work and the final year project are expandable case studies inside Experience** (2026-11-30), not `/projects/[slug]` pages. Content comes from section 10 of the project reports checked against CV v6; where they disagree the CV wins, and figures not in the CV are left out.
- **No years** shown on projects. **No LinkedIn** button (none exists). **No reply-time line.**
- **AI-agent method** (directing coding agents while owning architecture, review, tests and deployment) is stated **only in About**; project pages use neutral wording such as "Product decisions, architecture, review, tests and releases".
- CoreEx is shown publicly with its GitHub and invite-only demo links. Moonwave, Brickly and PetCare are design exercises with sample content (not client work); their three public repo links stay. AsteroidUI links to its live site.
- CoreEx stats: **49 MCP tools, 30 tagged releases (dated "as of November 2026"), 14 ADRs**, verified from the repo; CV v5 (44 / 24 / 13) is stale.
- Tech stack keeps all tools but has no "used in" hover.
- The About paragraph's unlit words start at about 30 percent opacity (was 13 percent) for contrast.

## Design and performance
- Dark only; violet and lime; Atlas + kinetic warp + X-ray concept. Sound, terminal mode and Konami code cut from v1; no testimonials, blog or awards.
- Performance: effects win on desktop and laptop; speed wins on phones.
- Experimental `globalNotFound` was accepted to style the 404 with two root layouts.

## Hero (2026-11-27)
- Chosen direction: **"Dust → Blueprint → Build"** (D+A), without the "LKW" stage. Dust streams into the product blueprint, lines draw on, surfaces build, and the cursor X-ray lens reveals the wireframe with lime data packets. Scroll scatters it toward the Atlas. Other directions are kept only in the hero lab ([[2026-11-27-hero-scene-rebuild]]).
- **Preloader removed** (the first-visit 0 → 100 counter), so the dust gathering is the first thing visitors see.
- Tech chips are a row under the intro. Floating CSS chips were removed everywhere.
- No grid floor in WebGL mode. The CSS fallback hero (grid floor and glow) is kept.

## Issue defaults (2026-11-27)
Defaults the main agent picked where the issue left details open; the owner accepted them by proceeding ([[2026-11-27-issues-2-to-10]]).
- Ruler (#2): live scrub with no snapping.
- Atlas scroll cue (#4): bottom-centre, bobbing lime arrow. Hidden during the zoom-out intro, fades in after it and out at about 90% of the pin. Not shown in the phone map, list view or below 1024px. No bob with reduced motion. The owner was told it is subtle; not changed.

## Section rebuild choices (2026-11-27, later session)
Each option was proposed and the owner picked one ([[2026-11-27-issues-5-6-7-11-redesign]]).
- **#5 Experience:** pinned case-file (B), not expandable cards.
- **#6 Tech Stack:** keep the ring; add the held grid, group cards and cursor glow (ideas 1, 2, 4). Not chosen: staggered per-group landing, a closing line under the grid.
- **#7 Services:** bento grid (B), not alternating rows. Reason given: four text-only cards in one row looked too ordinary for the site. A fourth pinned section was avoided on purpose.
- **#11 Atlas background:** light, blueprint markings, grain and parallax layers. Not chosen: a cursor-following light. Zone labels need the owner's wording and are not added.
- **Drag cursor:** hollow ring instead of the solid DRAG disc, because it hid the ruler and board content.
- Services, Tech Stack and Experience copy stays marked `DRAFT` for the Phase 7 content pass.

## Contact
Form needs only two env vars ([[contact-form]]); a rate-limit service is optional.

## Polish decisions (2026-11-27, issues #12 to #20)
From the owner's review screenshots ([[2026-11-27-issues-12-to-20-polish]]).
- Remove the hero X-ray lens cursor; keep case-study X-ray.
- Highlight and title-case the role titles in About.
- Atlas drag cursor reads "‹ DRAG ›" (the owner wanted the word in the centre).
- Experience must always show the company name above the projects; the university goes on its own row in Studies.
- Tech Stack: no numbers beside card labels; labels coloured (violet or the other accent).
- Services should be an overview that fits one screen instead of scrolling.
- Process choice: fix each with a Haiku 5.5 subagent, commit per issue, no checking during the fixes; verification, push and closing came afterwards on request.

## Project facts confirmed 2026-11-29
- The CoreEx Chat screenshot is a labelled mock (sample answer, visible banner, captioned as an illustration). Retake it with a real model key later if wanted.
- PetCare's design is not the owner's: it is a reference design rebuilt in code, and the site must not claim the design.
- Moonwave's and Brickly's hero videos were made with Higgsfield. Moonwave does not use GSAP or Motion.
See [[2026-11-29-project-handoff-screenshots]].

## History
- 2026-11-27: "#5, #6 and #7 skipped for now, #11 not started" is out of date; all four were done in a later session (see above).

## Not yet decided
Placeholders do not fail the production build; they are listed by `npm run check:launch` instead (decide before launch). See [[open-follow-ups]] for the issues the owner raised on 2026-11-27.
- 2026-11-27: the hero X-ray lens cursor in "Hero (2026-11-27)" and the line "Atlas + kinetic warp + X-ray concept" are partly superseded: the lens was removed from the hero (#13). See [[2026-11-27-issues-12-to-20-polish]].
- 2026-11-30: the CV v5 CoreEx remark (44 / 24 / 13) is stale; CV v6 now agrees with 49 / 30 / 14 and adds 1,600+ tests. See [[2026-11-30-nm-media-case-studies-and-launch]].
