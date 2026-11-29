# Brickly handoff (slug: `brickly`)

Source: `D:\Personal Projects Folder\Completed Projects\AI Website Creation\RealEstate` (drafted from the repo; app not run). Demo recording: `..\Video\Brickly-Edited.mp4` (about 42 MB).

## 1. Approach (DRAFT)
- Luxury San Francisco Bay Area real-estate landing page with a glassmorphism look (`README.md`, `CLAUDE.md`, `metadata.json`). Sections: hero, about, filterable properties, agents, blog bento grid, footer.
- Techniques, all in `src/App.tsx`:
  - **Hero:** full-screen video; scroll progress drives video scale 1 to 1.14 and overlay opacity 0.45 to 0.72 (`useScroll` + `useTransform`, lines 383-413).
  - **GSAP:** the marquee strip of neighbourhood names is a `gsap.to` infinite `xPercent: -50` loop, 32s, linear, on a duplicated list (`MarqueeStrip`, lines 281-310).
  - **Motion (`motion/react`):** `useInView` (once) for scroll-triggered reveals and count-up stats (line 331); a page scroll-progress bar via `useScroll` (line 317); `motion.*` for hero entrances and button hovers.
  - Lenis smooth scroll.

## 2. AI tools
- Hero video `public/hf_20260417_112519_ee251b70-....mp4` has the same `hf_` filename pattern as Moonwave's (likely an AI video export). No tool is named anywhere in the repo. Owner confirmed: made with **Higgsfield**.
- The project began from a Google AI Studio template: `.env.example` says "AI Studio automatically injects...", and `vite.config.ts` line 11 defines `process.env.GEMINI_API_KEY`. The site makes no Gemini calls (`@google/genai` and `express` are in `package.json`, but nothing in `src/` imports them). Whether the template was a deliberate choice: **NEEDS OWNER**.

## 3. Stack check
| Library | Used? | Proof |
|---|---|---|
| GSAP | Yes | `src/App.tsx` imports `gsap`; `gsap.context` + `gsap.to` at line 285 |
| Motion (Framer Motion) | Yes | `src/App.tsx` `from "motion/react"` |
| Lenis | Yes | `src/App.tsx` `from "lenis"` |

Also: React 19, TypeScript, Vite 6, Tailwind 4, lucide-react. The README says "Framer Motion", but the installed package is `motion`. GSAP and Motion were added in commit `d951ea6` (2026-04-18).

## 4. Outcome and learning
- Outcome (DRAFT): complete one-page site, 4 commits from 2026-04-18, rebranded as Brickly, with animations added in the last commit.
- What I learned (DRAFT, inferred from the repo, owner to approve or rewrite): adding motion in a second pass (commit `d951ea6`) showed how to split jobs between libraries: GSAP for the continuous marquee loop, Motion for scroll-linked and in-view effects. Also that an AI Studio starter brings unused dependencies that need cleaning out.

## 5. Self-initiated, sample content
- Agents, listings and blog posts are in-code sample data (for example Noe Valley, The Marina, Marin County). No client name found. Agent and person names in `App.tsx` were not individually verified. Owner confirmed: self-initiated, no client work. Names being fictional: still worth a glance.

## 6. URLs and public-readiness
- Repo: https://github.com/the-KW22/real-estate-web-design (HTTP 200 without login, so it is public). Live URL: https://real-estate-web-design-gray.vercel.app/ (HTTP 200, owner-provided).
- Fix before going public:
  - Remove unused `@google/genai`, `express`, `dotenv` and the GEMINI define in `vite.config.ts` (it would inline a key into the client bundle if one were ever set).
  - `.env.example` holds only placeholders and `.gitignore` excludes real `.env*`. No secrets found.
  - `CLAUDE.md` is committed (harmless but visible).
  - The Unsplash images (4 JPGs) need a credit/licence check.
