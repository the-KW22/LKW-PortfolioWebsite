# AsteroidUI handoff (slug: `asteroidui`)

Sources: the `component-libraries` repo (local working copy, 15 commits) and the live site https://asteroid-ui.vercel.app, checked 2026-11-29. Screenshots were captured from the live site, dark theme, 1600 x 900, WebP quality 85. No personal data or secrets are visible in any of them.

## 1. ButtonContract and ParticleContract panels

Both render the "Know the contract." section (`id="api"`) of a component page. Neither is an API reference generated from types. They are hand-written comparison boards that show each option next to a live sample.

**ButtonContract** (`src/site/catalog/button-contract.tsx`, used only on `/components/button`):
- A table of six variants: `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`. Each row has a one-line "use it for" and a live button.
- A "What happens when you press?" grid of four press responses: None, Compression Bloom, Light Through Glass, Precision Snap. Each has a one-line description and a live sample. The three animated samples replay themselves on a loop, but only while visible, only while the tab is active, and never under `prefers-reduced-motion`.
- Purpose: let a visitor choose the right variant and press feel before copying code.

**ParticleContract** (`src/site/catalog/particle-contract.tsx`, used by the other eight components):
- A per-component config object lists "settings" (for example Surface, Density, Size, Color) and, where the component has one, a "response" (for example focus wake, ink mark, bounce open, guided glide, spinner speed). Each choice has a one-line purpose and a live sample.
- Animated samples are driven by a GSAP timeline that loops only while on screen, and they are `inert` so keyboard focus is never captured.
- Purpose: same as ButtonContract, made generic so all nine "Particles" components share one layout.

## 2. X-ray regions (percent of the 1600 x 900 image)

Measured from the final screenshots. Format: x, y, width, height. Regions that run past the bottom edge are marked "bleeds".

### `asteroidui-hero.webp` (catalog, `/components`)

| Region | x | y | w | h | What it does |
|---|---|---|---|---|---|
| Top bar: logo and Home / Docs / Components links | 8.3 | 0.9 | 25.9 | 4.9 | Site navigation |
| Top bar: GitHub link and light / dark / system toggle | 81.0 | 0.9 | 10.8 | 4.9 | Opens the repo and switches theme |
| Search box | 8.3 | 12.2 | 13.4 | 4.9 | Filters the component list |
| Sidebar (Particles list, Getting Started, Asteroid, Galaxy) | 8.3 | 12.2 | 15.6 | 77.8 | Tier navigation; Asteroid and Galaxy are the future tiers |
| Heading "Particles." and tagline | 28.4 | 13.1 | 18.8 | 12.0 | Names the current tier |
| Component card grid | 28.4 | 30.0 | 63.4 | 70.0 (bleeds) | One card per component, each with a live mini preview |
| Button card (first card) | 28.4 | 30.0 | 20.2 | 30.6 | Links to the Button page |

### `asteroidui-detail.webp` (Button page, top of `/components/button`)

| Region | x | y | w | h | What it does |
|---|---|---|---|---|---|
| Breadcrumb | 8.3 | 13.0 | 13.6 | 1.9 | Components / Particles / Button |
| Title and description | 8.3 | 19.4 | 24.8 | 18.0 | Names the component and says what it is |
| "Copy for agent" button | 67.3 | 28.9 | 10.3 | 4.2 | Copies usage for pasting into an AI coding agent (menu) |
| Live preview panel | 8.3 | 38.0 | 38.5 | 62.0 (bleeds) | Renders the real component |
| Light / Dark switch (in preview header) | 36.6 | 39.1 | 8.9 | 4.1 | Previews the component in either theme |
| Customize panel (Style, Size, Animation selects) | 47.9 | 38.0 | 29.6 | 62.0 (bleeds) | Changes the preview and the generated code together |
| "On this page" index | 81.0 | 14.4 | 6.5 | 26.2 | Jumps to Preview, Customize, Contract, Usage, Installation |

### `asteroidui-registry.webp` (bottom of `/components/button`)

| Region | x | y | w | h | What it does |
|---|---|---|---|---|---|
| "Take the code." heading | 8.3 | 8.3 | 16.8 | 8.3 | Introduces the usage snippet |
| Usage code block with Copy button | 35.3 | 7.4 | 42.3 | 21.2 | Import and JSX that match the current preview settings (partly tucked under the top bar) |
| "Install it." heading and intro | 8.3 | 41.3 | 20.6 | 8.1 | Introduces the install step |
| Install command card | 8.3 | 52.2 | 69.3 | 13.9 | `npx shadcn@4.21.4 add https://asteroid-ui.vercel.app/registry/button.json` |
| Copy button (install card) | 72.8 | 53.8 | 3.6 | 3.7 | Copies that command |
| Notes under the command | 8.3 | 68.3 | 33.6 | 14.4 | Links to the Next.js and Vite guides and the shared stylesheet; lists packages (`@base-ui/react@1.9.0`, `class-variance-authority@0.7.1`, `gsap@3.15.0`) and related registry items (spinner, utils, library-styles) |
| "On this page" index | 81.0 | 12.4 | 6.5 | 26.4 | Same index, scrolled to Usage |
| Footer line | 8.3 | 95.3 | 83.5 | 1.9 | "Editable React components. Yours to build with." and "MIT licensed" |

Caveat: the registry screenshot shows the Button page's install section, not a list of registry items. The registry's JSON index is plain data (`/registry/registry.json`), which does not make a good screenshot. If you want a different picture of "registry items", tell me.

## 3. Problem
DRAFT (from `README.md`, `CONTEXT.md`, `docs/planning/product-direction.md`): a free, account-free React and TypeScript component library for people who want editable source rather than a package to depend on. Visitors preview a component, tune it, copy usage, and install the source through a shadcn-compatible registry. Tiers are Particles (basics), then Asteroid (composed components), then Galaxy (screens and pages), leading toward a future visual builder.
Who it is for: React/Next.js/Vite developers who use Tailwind 4 and shadcn-style registries. The README does not name a persona, so this is inferred.
Motivation, DRAFT answered on the owner's behalf, in first person, from the stated goal in `docs/planning/product-direction.md` ("create a collection of useful, consistent components... once the library has enough, introduce a visual canvas builder"). The owner should confirm or reword it before it is published as their own words:
> I wanted a component library I fully own and understand, where every piece is editable source rather than a dependency, and where the details of interaction (how a button feels when pressed, how a field responds to focus) are designed on purpose. It is also the first step toward a visual builder that assembles these pieces into whole screens, so I started with the small, dependable parts and built the install and documentation path properly before adding more.
Not found in the repo: any personal reason beyond that stated goal (for example a specific frustration with existing libraries). I did not invent one.

## 4. Outcome
DRAFT, as of the repo today:
- Components: 9 ("Particles"): Button, Checkbox, Input, Label, Radio group, Select, Spinner, Switch, Textarea.
- Registry items: 11 in `registry.json` (the 9 components, plus `utils` and `library-styles`). Each component has its own `/registry/<slug>.json`.
- Install method: `npx shadcn@4.21.4 add https://asteroid-ui.vercel.app/registry/<slug>.json`, then import the shared stylesheet. Setup guides exist for Next.js and Vite.
- Verification: the plan records clean Next.js and Vite consumer installs passing in P6 (before the redesign). The redesign (P7) has an integrated local gate recorded; final approval and public-install checks are still open.
- Stated next step (`docs/implementation/v1-implementation-plan.md`): finish P7 (owner approval of the redesigned site), then P8: publish, verify installs through the public registry, and close V1. Asteroid and Galaxy are shown as "Coming soon".
What I learned and would change, DRAFT answered on the owner's behalf, in first person. Based on recorded evidence only (`docs/implementation/p6-verification.md`, the P7 revision records, `docs/planning/product-direction.md`). Owner to confirm or reword:
> Learned: shipping a component is more than writing it. The real test was installing it into clean Next.js and Vite projects and checking the installed files matched the source, which caught defects the catalog alone did not. I also learned that motion has to earn its place: I replaced five independent button effects with three composed presets and kept "None" as the installed default, so nothing animates unless a developer asks for it, and everything respects reduced motion.
> Would change: I redesigned the whole site after the functional baseline was accepted (P7), so next time I would settle the visual direction before building the catalog pages, to avoid redoing them. I would also move to a supported ESLint version, since ESLint 9 shows as unsupported in the verification notes.
Evidence for each point: the 2026-10-20 owner decision on three Button presets (`product-direction.md`); P6 reproduced two defects found by the installed-consumer and browser checks; P7 was added on 2026-10-17 as a full redesign; the ESLint limitation is listed under "Defects, decisions and limitations" in `p6-verification.md`.
These are inferences from the record, not things you told me. If any do not match what you actually felt, change them.

## 5. Stack (`package.json`)
- App: Next.js 16.4.0 (App Router), React 19.3.0, TypeScript 6.0.3, Tailwind CSS 4.3.3
- Components: `@base-ui/react` 1.9.0, `class-variance-authority` 0.7.1, `clsx`, `tailwind-merge`, `lucide-react` 1.56.0
- Animation and visuals: `gsap` 3.15.0, `lenis` 1.3.27 (smooth scroll), `three` 0.184.0 (the landing page's galaxy visuals)
- Theme: `next-themes` 0.4.6
- Registry tooling: `shadcn` 4.21.4 (CLI), plus the repo's own `scripts/registry.mjs` generator and validator
- Tests: `@playwright/test` 1.64.0 (catalog suite, plus separate Next.js and Vite consumer checks)
- Hosting: Vercel. License: MIT.

## 6. Links and status
- GitHub: https://github.com/the-KW22/AsteroidUI. Public (GitHub API reports `private: false`; last push 2026-10-22).
- Live: https://asteroid-ui.vercel.app. Loads without an account.
- Status wording: "In progress" is accurate. Not a finished V1 (P7 approval and P8 are open), but the site is live and installable. Suggested alternative if you want it more specific: "V1 in progress, 9 components live".

## Flags for the portfolio agent
- The local working copy's git history is private by design: `AGENTS.md` says the public repo uses a separate, independent history and excludes `docs/`. I did not audit the public repo's history. Do not link to anything under `docs/`.
- Port 3000 on this machine is currently serving a different project (CoreEx), so I did not run the local AsteroidUI dev server. All screenshots came from the live site, which matches the local source.
