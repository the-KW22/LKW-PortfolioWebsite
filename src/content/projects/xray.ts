import type { XrayLayer, XrayNote } from "../types";

// X-ray "bones" layers (design spec 5.3, review decision 5). Deep for CoreEx and AsteroidUI, simple
// for PetCare, none for Moonwave and Brickly.
//
// EVERY note here is DRAFT: written by the agent from the project repos, waiting for the owner's
// approval. Sources are named in the trailing comments. A note that starts with `TODO(owner)` is a
// fact that could not be verified from the repo. Do not add numbers, endpoints or component names
// that are not in the repo.
//
// Box positions for CoreEx and AsteroidUI were measured from the real page elements on the 1600 x 900
// screenshots (docs/handoff/coreex.md section 3, docs/handoff/asteroidui.md section 2). Note positions
// are placed in empty areas of each screenshot. PetCare's boxes were placed on its own screenshot.

const n = (kind: XrayNote["kind"], x: number, y: number, text: string): XrayNote => ({
  kind,
  x,
  y,
  text,
  draft: true,
});

// ---------------------------------------------------------------- CoreEx
// Sources: CoreEx README, docs/adr/0001-0014, frontend/app/(app) file names.

export const coreexHeroXray: XrayLayer = {
  title: "Main screen",
  boxes: [
    { label: "CommandPalette", x: 32, y: 32.9, w: 36, h: 34.1 },
    { label: "Items page", x: 18, y: 0, w: 82, h: 100 },
    { label: "Chat", x: 94.5, y: 90.5, w: 5, h: 8 }, // the round Open Chat button (measured 96, 92.9, 3, 5.3), widened so its label is not clipped
  ],
  notes: [
    n("flow", 2, 46, "The frontend never touches the database: it calls only the REST API, through a client generated from the OpenAPI spec."), // README, ADR 0003
    n("security", 2, 58, "Every read and write is scoped to the signed-in User. Another User's data answers 404, not 403."), // README, ADR 0001
    n("security", 2, 70, "Tables live in a dedicated coreex schema with row level security on, so Supabase's public API cannot reach them."), // README, ADR 0005
    n("data", 32, 26, "Ctrl+K switcher: exact-word search only (the palette does not use embeddings)."), // README, ADR 0008
  ],
};

export const coreexEditorXray: XrayLayer = {
  title: "Notes editor",
  boxes: [
    { label: "NoteEditor", x: 28.1, y: 5.9, w: 43.8, h: 56 },
    { label: "Save status", x: 65.6, y: 1.5, w: 6.2, h: 2.8 },
    { label: "Details panel", x: 82, y: 0, w: 18, h: 100 },
  ],
  notes: [
    n("data", 28.1, 64, "A Note is stored as Markdown, so data stays portable and exportable."), // ADR 0002
    n("flow", 28.1, 72, "Autosave with conflict detection when the same Note changes in two places."), // README, note-editor.tsx statuses
    n("data", 28.1, 80, "[[Links]] survive renames and moves, and feed backlinks and the Graph view."), // README
    n("flow", 28.1, 88, "Embedding runs in a scheduled sweep once a Note has been unchanged for about two minutes, not on save."), // ADR 0008
  ],
};

export const coreexSearchXray: XrayLayer = {
  title: "Semantic search",
  boxes: [
    { label: "Search box and filters", x: 33, y: 10.7, w: 48, h: 17.6 },
    { label: "Results list", x: 33, y: 30.9, w: 48, h: 69.1 },
  ],
  notes: [
    n("data", 1, 36, "By words: Postgres full-text search with filters and snippets."), // README
    n("data", 1, 48, "By meaning: Notes are split into chunks of about 250 words and embedded with gte-small (384 dimensions)."), // ADR 0008
    n("security", 1, 62, "Embeddings come from a Supabase Edge Function that answers only requests carrying its own secret, and only the API calls it."), // ADR 0008
    n("flow", 1, 76, "If the embedding function is unavailable, search falls back to exact-word matches."), // ADR 0008
  ],
};

export const coreexTokensXray: XrayLayer = {
  title: "MCP access tokens",
  boxes: [
    { label: "CreateToken", x: 29, y: 3.6, w: 56, h: 12.9 },
    { label: "TokensTable", x: 29, y: 19.1, w: 56, h: 12.8 },
  ],
  notes: [
    n("security", 29, 38, "A token is shown once and stored only as a SHA-256 hash, in a table with row level security."), // ADR 0007
    n("security", 29, 47, "Tokens expire (90 days by default), can be revoked, and are limited to 60 calls a minute."), // ADR 0007
    n("flow", 29, 56, "The MCP server runs inside the Spring Boot API at /mcp and calls the same services as the REST controllers."), // ADR 0007, README
    n("security", 29, 65, "Agents can move things to the Trash and restore them, never delete for good."), // ADR 0007
    n("build", 29, 74, "The server registers 49 tools, defined once and shared with Chat. A backend test fails if the in-app tool list differs from the server."), // ToolCatalogue.java, McpDocsTest, counted 2026-11-26
  ],
};

// ------------------------------------------------------------- AsteroidUI
// Sources: AsteroidUI README, registry.json, src/site/catalog file names.

export const asteroidHeroXray: XrayLayer = {
  title: "Component catalog",
  boxes: [
    { label: "SiteHeader", x: 8.3, y: 0.9, w: 83.5, h: 4.9 },
    { label: "ThemeSelect", x: 81, y: 0.9, w: 10.8, h: 4.9 },
    { label: "ComponentDirectory", x: 28.4, y: 30, w: 63.4, h: 70 },
  ],
  notes: [
    n("build", 40, 9, "Nine components have detail pages, live examples and a shadcn-compatible registry."), // README
    n("build", 8.3, 91, "Catalog pages live in src/site/catalog; the component source delivered through the registry lives in src/components/ui."), // README
    n("build", 55, 91, "registry.json is maintained by hand; public/registry/ is generated output."), // README
  ],
};

export const asteroidDetailXray: XrayLayer = {
  title: "Component page",
  boxes: [
    { label: "Live preview", x: 8.3, y: 38, w: 38.5, h: 62 },
    { label: "Customize panel", x: 47.9, y: 38, w: 29.6, h: 62 },
    { label: "AgentCopyMenu", x: 67.3, y: 28.9, w: 10.3, h: 4.2 },
  ],
  notes: [
    n("build", 40, 13, "Each page has a live preview, examples, copyable usage and install instructions, and the maintained source."), // README
    n("flow", 40, 21, "AgentCopyMenu copies the page as plain text or as Markdown."), // agent-copy-menu.tsx props
    n("build", 8.3, 52, "Further down, the Contract section is a hand-written board: ButtonContract lists six variants and four press responses, each beside a live sample. The other eight components share ParticleContract."), // docs/handoff/asteroidui.md section 1 (button-contract.tsx, particle-contract.tsx)
  ],
};

export const asteroidRegistryXray: XrayLayer = {
  title: "Registry install",
  boxes: [
    { label: "CodeBlock: usage", x: 35.3, y: 7.4, w: 42.3, h: 21.2 },
    { label: "CodeBlock: install command", x: 8.3, y: 52.2, w: 69.3, h: 13.9 },
    { label: "Registry items", x: 8.3, y: 68.3, w: 33.6, h: 14.4 },
  ],
  notes: [
    n("flow", 8.3, 33, "Install with shadcn: npx shadcn add <origin>/registry/<name>.json."), // README
    n("build", 44, 68, "Each component is its own /registry/<name>.json item; utils and library-styles are shared dependencies."), // README, public/registry
    n("build", 44, 77, "Button, for example, depends on @base-ui/react, class-variance-authority and gsap, plus the Spinner, utils and library-styles items."), // registry.json
    n("build", 44, 86, "Verified against independent Next.js and Vite consumer apps."), // README
  ],
};

// ---------------------------------------------------------------- PetCare
// Simple version: section annotations on one hero screenshot (spec review decision 5). Boxes are
// placed on the real hero screenshot (petcare-1.webp). Sources: the screenshot, the project's stack list.

export const petcareHeroXray: XrayLayer = {
  title: "Landing page hero",
  boxes: [
    { label: "Header: Home, Services, Packages, Testimonials, Contact", x: 0, y: 0, w: 100, h: 8.5 },
    { label: "Headline and intro", x: 9.5, y: 20, w: 32, h: 60 },
    { label: "Call-to-action buttons", x: 9.5, y: 89, w: 26, h: 8 },
    { label: "Hero image with floating icon badges", x: 44, y: 23, w: 47, h: 66 },
  ],
  notes: [
    n("build", 3, 12, "Rebuilt in code from a reference design (the owner confirmed the design is not original). The booking form is a front-end demo: it shows a toast and sends nothing."), // docs/handoff/petcare.md sections 1 and 2
    n("build", 3, 86, "Stack: Next.js, Tailwind CSS, shadcn/ui and Lenis (smooth scrolling)."), // petcare.ts stack
    n("build", 46, 92, "Hero entrance uses tw-animate-css utilities; the floating badges use custom CSS keyframes."), // docs/handoff/petcare.md section 1
  ],
};
