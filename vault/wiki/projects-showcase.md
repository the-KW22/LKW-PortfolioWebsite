---
type: feature
updated: 2026-11-30
sources: [raw/sessions/2026-11-25-lint-webp-cleanup.md, raw/sessions/2026-11-27-ver3-redesign-build.md, raw/sessions/2026-11-29-project-handoff-screenshots.md, raw/sessions/2026-11-30-nm-media-case-studies-and-launch.md]
---
# Projects showcase

## Ver 3.0 (five projects)
Data: `src/content/projects/*.ts` (typed, with case-study text, media, X-ray notes in `xray.ts`). Shown in the Atlas, the list view, `/projects` and `/projects/[slug]`.

| # | Project | Category | Notes |
|---|---|---|---|
| 1 | **CoreEx** (lead) | full-stack | Next.js + Spring Boot, Postgres RLS, pgvector, MCP server, Claude API. Verified stats: **49 MCP tools, 30 tagged releases (as of November 2026), 14 ADRs**, plus **1,600+ automated tests** (CV v6; stat added 2026-11-30). GitHub and invite-only demo links shown. Deep X-ray. Screenshots placed 2026-11-29: hero plus six gallery screens; the Chat screen is a labelled mock. Public repo; the demo is invite-only with a manual request form. |
| 2 | **AsteroidUI** | component library | In progress; 9 components, 11 registry items; links GitHub `the-KW22/AsteroidUI` and live `asteroid-ui.vercel.app`. Deep X-ray. Hero plus two gallery screens captured from the live site; the stack also lists Tailwind CSS and GSAP. |
| 3 | **Moonwave** | web design | Design and build exercise with sample content; GitHub repo link kept. Hero video made with Higgsfield. No GSAP or Motion. |
| 4 | **Brickly** | web design | Same. Hero video made with Higgsfield; GSAP (marquee) and Motion (scroll effects) are used. |
| 5 | **PetCare** | web design | A reference design rebuilt in code, not an original design; the booking form sends nothing. Simple X-ray. |

Rules: no years shown; the AI-agent method is stated only in About ([[ver3-owner-decisions]]). The CoreEx and AsteroidUI screenshots are in place and no "Screenshot coming" placeholder is left; owner text for motivation and lessons is still missing ([[open-follow-ups]]). Images: [[image-pipeline]].

## NM Media and final year project (2026-11-30)
Not separate pages: expandable case studies inside the Experience section (`src/content/experience.ts`, `ProjectCaseFile.tsx`). Each has a "Read the case study" toggle with a story and facts row; all figures match CV v6 ([[ver3-owner-decisions]]).
- **AI Auto-Reply Platform:** 90%+ auto-reply rate on saved real lead conversations replayed through the production model (always state that basis); WhatsApp, SMS, email and Instagram; draft, confidence score, risk check.
- **Patient Portal and Clinician Admin:** 80+ patients; 800+ tests, 72 API routes, 34 migrations, 5 reminder jobs.
- **Social Media Management Platform:** analytics table 702 MB down to about 6 MB; 527 posts across 4 accounts; 10-day silent stop fixed.
- SEO Marketing Websites and WhatsApp Scheduler: CV v6 bullets only. Final year project (carpool and social app, carpooling module) sits under the TARUMT row, with no repo link.
- Never published: client, clinic or brand names, vault folder names, report-only figures not in the CV.

## Ver 2.0 (on `/v2`; was live on `main` until 2026-11-30), and at `/v2`)
Data in `src/components/sections/projects/ProjectCarouselSection.tsx` (now `src/app/v2/_components/...`). Eight projects: **Mini Series** (Mini Expenses Tracker, Mini Dashboard, Mini Weather, Mini Subscription Manager) and **Web Design** (Moonwave, Brickly, Pet Shop Website Design, Portfolio Landing Page). Home `FeaturedProjects` showed two categories. Vercel projects not listed on that site: core-ex, asteroid-ui, real-estate-web-design, music-studio-web-design, landing-page-design01, pet-shop-web-template.

## History
- 2026-11-29: the "screenshots still to be supplied" line is out of date, and PetCare is no longer described as the owner's Figma design. See [[2026-11-29-project-handoff-screenshots]].
- 2026-11-27: ver 3.0 drops the Mini Series and the Portfolio Landing Page (they remain only in `/v2`) and adds CoreEx and AsteroidUI. The CV's CoreEx numbers (44 / 24 / 13) were replaced by repo-verified ones. See [[2026-11-27-ver3-redesign-build]], [[ver3-redesign]].
- 2026-11-30: Experience now carries expandable case studies for the NM Media projects and the final year project, and CoreEx shows 1,600+ tests. Ver 2.0 left `main` when ver 3.0 was pushed. See [[2026-11-30-nm-media-case-studies-and-launch]].
