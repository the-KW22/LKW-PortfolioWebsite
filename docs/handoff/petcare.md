# PetCare handoff (slug: `petcare`)

Source: `D:\Personal Projects Folder\Completed Projects\AI Website Creation\Pet Shop Website` (drafted from the repo; app not run). No demo video exists in `..\Video\`.

## 1. Approach (DRAFT)
- Pet shop and grooming site with a warm palette, built around Services, Packages, Testimonials (chat-bubble style with pet avatars), an Achievement stats section and a booking form (`README.md`, `components/*.tsx`).
- Techniques:
  - Lenis smooth scroll through a provider component (`components/smooth-scroll-provider.tsx`).
  - Hero entrance with `tw-animate-css` utilities (`animate-in fade-in slide-in-from-left-8 / zoom-in-95`, `components/hero.tsx`).
  - Custom CSS keyframes `float`, `float-reverse`, `pulse-soft`, `border-glow` in `app/globals.css` (lines 148-180), used for floating badges on the hero image.
  - Hover micro-interactions with Tailwind transitions on cards and buttons.
  - Booking form: client-side state and a **simulated** 1.5s submit, then a Sonner toast and form reset (`components/contact.tsx` 78-100). It sends nothing to a server.
  - shadcn/ui + Radix components (button, card, select, input and others).

## 2. Figma / design ownership
- Owner confirmed: the design is **not original**. It is a reference from https://uupm.cc/demo/pet-grooming, rebuilt in code. Credit this as "inspired by / based on a reference design" and do not claim the design.
- Parts that animate: hero (entrance and floating badges), stat cards, hover states, form submit spinner and toast.

## 3. Stack check
| Library | Used? | Proof |
|---|---|---|
| Lenis | Yes | `components/smooth-scroll-provider.tsx` `from "lenis"` |
| GSAP | **No** | not in `package.json`, no import |
| Framer Motion / Motion | **No** | not in `package.json`, no import |

Also: Next.js 16.1.4 (App Router; the README wrongly says 15), React 19.2.3, Tailwind 4, shadcn/ui, Radix, Sonner, next-themes, lucide-react. The CV claim of GSAP + Framer Motion is not true for this repo.

## 4. Outcome and learning
- Outcome (DRAFT): complete landing page, 5 commits (last 2026-02-02), the last two fixing a production error. Live on Vercel (HTTP 200).
- What I learned (DRAFT, inferred from the repo, owner to approve or rewrite): rebuilding a reference design in Next.js with shadcn/ui and Tailwind, getting a multi-field booking form working with validation-style feedback (Sonner toasts), and shipping to production, where two fix commits were needed.

## 5. Self-initiated, sample content
- Services, prices and testimonials are hardcoded sample content, and the repo name `pet-shop-web-template` suggests a template exercise. No client names found. Owner confirmed: self-initiated, no client work.

## 6. URLs and public-readiness
- Repo: https://github.com/the-KW22/pet-shop-web-template (HTTP 200 without login, so it is public).
- Live URL: https://pet-shop-web-template.vercel.app/ (HTTP 200, owner-provided).
- Fix before going public:
  - README clone URL is `yourusername/pet-shop-website` and it says Next.js 15.
  - The hero photo is a Vecteezy file (`public/vecteezy_...3018949.jpeg`): check the licence allows redistribution in a public repo.
  - `public/pets/*.jpg` sources are uncredited.
  - No `.env` or secrets found; `.env*` is gitignored.
