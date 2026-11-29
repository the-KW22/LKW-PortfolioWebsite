# Moonwave handoff (slug: `moonwave`)

Source: `D:\Personal Projects Folder\Completed Projects\AI Website Creation\MusicStudio` (drafted from the repo; the running app was not checked). Demo recording: `..\Video\Moonwave-Edited.mp4` (about 15 MB).

## 1. Approach (DRAFT)
- Single-page music studio site, light editorial palette (`#f5f2ee` studio, `#faf8f5` journal) with Instrument Serif + Inter (`index.html`, `src/App.tsx` lines 5, 15).
- Full-screen looping hero video with "liquid glass" buttons: translucent background, 4px backdrop blur, gradient 1.4px border via `::before` (`src/index.css` lines 47-80).
- Techniques:
  - Lenis smooth scroll, with anchor clicks handed to Lenis (`App.tsx` 54-71).
  - IntersectionObserver adds `.in-view` to `[data-animate]` elements for scroll reveals, with `data-delay` stagger classes from 0.12s to 0.72s (`App.tsx` 83-92, `index.css` 183-222).
  - CSS `@keyframes fade-rise` for hero text.
  - A `prefers-reduced-motion` block disables transitions (`index.css` ~229).
- Asset pipeline: `scripts/compress-video.mjs` (ffmpeg) and `scripts/compress-images.mjs` (sharp) shrink the raw hero video and Unsplash JPGs into `hero.mp4` and `.webp` files.

## 2. AI tools per asset
- Evidence: `public/hf_20260416_070437_6965b04d-....mp4` is the raw source of `public/hero.mp4` (per `scripts/compress-video.mjs`). The `hf_` filename pattern suggests a Higgsfield-style export, but nothing in the repo names a tool.
- Owner confirmed: the video was made with **Higgsfield**. Nano Banana / Kling or other tools for specific assets: **NEEDS OWNER** (not in the repo).
- Stills are Unsplash photos (filenames carry photographer names).

## 3. Stack check
| Library | Used? | Proof |
|---|---|---|
| Lenis | Yes | `src/App.tsx` line 2 `import Lenis from 'lenis'` |
| GSAP | **No** | not in `package.json`, no import |
| Framer Motion / Motion | **No** | not in `package.json`, no import |

Also: React 19, Vite, Tailwind 4, TypeScript, lucide-react. The CV claim of GSAP + Framer Motion is not true for this repo.

## 4. Outcome and learning
- Outcome (DRAFT): one-page responsive site, built mid-April 2026 (single commit `aad1725`, 2026-04-17), with compressed hero video and image assets.
- What I learned (DRAFT, inferred from the repo, owner to approve or rewrite): building a video-led page means the asset pipeline matters as much as the layout. The repo has scripts to compress the Higgsfield hero video and the images, and the CSS-only scroll reveals (IntersectionObserver) plus Lenis kept the page light with no animation library.

## 5. Self-initiated, sample content
- No client names or real business data found in `src/`. Copy is placeholder (journal posts and studio stats are constants in `App.tsx`).
- Owner confirmed: self-initiated, no client work.

## 6. URLs and public-readiness
- Repo: https://github.com/the-KW22/music-studio-web-design (HTTP 200 without login, so it is public).
- Live URL: https://music-studio-web-design.vercel.app/ (HTTP 200, owner-provided).
- Fix before going public:
  - `scripts/compress-video.mjs` hardcodes a local path (`d:/AI Website Creation/Testing/public`).
  - `README.md` is the untouched Vite template.
  - Uncommitted changes: `index.html` modified, `public/favicon.svg` and `public/icons.svg` deleted.
  - Unsplash images need a photographer credit/licence check.
  - No `.env` or secrets found.
