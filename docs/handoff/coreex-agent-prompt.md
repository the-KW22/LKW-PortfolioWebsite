# Prompt for the portfolio agent: using the CoreEx material

Copy everything below the line and send it to the agent working on the portfolio site.

---

You are working on my portfolio website (ver 3.0, repo `D:\Personal Projects Folder\Personal Portfolio Website\portfolio-website-ver-2.0`, branch `redesign-v3`). The CoreEx project agent has delivered the CoreEx screenshots and facts you were waiting for. Please use them as described here. Do not edit anything in the CoreEx repo. Do not commit or push unless I tell you to.

## 1. Read first

Read `docs/handoff/coreex.md` completely before you change anything. It holds the verified numbers, the public-release check, the X-ray region boxes, the draft text and the questions still open for me. Everything in it was checked against the CoreEx repo and the running app, except lines marked `DRAFT` (a draft from the README or releases) or `NEEDS OWNER` (my opinion or decision).

## 2. Images delivered

All files are in `public/images/projects/coreex/`. All are WebP, 1600 x 900, dark theme, made from a seeded local demo account (invented content, no real user data, nothing from production). Each page's text was scanned for emails, tokens and keys before saving, so they are safe to publish as they are.

**Required slots** (seven, including the Chat mock below)

| File | Shows | Suggested alt text |
|---|---|---|
| `coreex-hero.webp` | Items grid with the Ctrl+K command palette open and the floating Chat button at the bottom right | "CoreEx's main screen: a grid of notes, applications and files, with the quick-find palette open" |
| `coreex-editor.webp` | A Note in the live-preview Markdown editor, with Tags, toolbar, autosave status ("Saved at ..."), Backlinks and a mini connections graph | "CoreEx's Markdown note editor with autosave, tags, backlinks and a mini graph of linked notes" |
| `coreex-graph.webp` | Knowledge graph of 33 items (notes as circles, applications as diamonds), with the Folder filter | "CoreEx's knowledge graph: notes joined by links, with a folder filter" |
| `coreex-search.webp` | Search where "chunks" is highlighted (word match) and other results appear with no shared words (meaning match) | "CoreEx search returning word matches with highlights and meaning-based matches" |
| `coreex-tokens.webp` | Access tokens list (name, created, last used, expires, Revoke); no token value shown | "CoreEx's access tokens screen, where AI agents are given revocable access through MCP" |
| `coreex-career.webp` | Applications board by stage (optional slot) | "CoreEx's job application board, one column per stage" |

**Extra images (optional, for a gallery or "more screens" strip, or as Atlas thumbnails if you prefer them)**

| File | Shows | Suggested alt text |
|---|---|---|
| `coreex-landing.webp` | The public marketing page: "Everything you know, connected." with Request access and Sign in | "CoreEx's public landing page" |
| `coreex-calendar.webp` | Applications calendar for November 2026 with an interview on the 27th | "CoreEx's calendar view of job applications and interviews" |
| `coreex-applications-list.webp` | Applications grouped by stage, with "Needs you" hints and bulk-select boxes | "CoreEx's list of job applications grouped by stage" |
| `coreex-resume.webp` | Resume builder: form on the left, live page preview on the right, Download and Print | "CoreEx's resume builder with a live page preview" |
| `coreex-mcp-docs.webp` | The in-app docs for the MCP server and example prompts | "CoreEx's in-app documentation for connecting AI agents over MCP" |

The Resume shot shows a sample CV for a made-up person ("Alex Morgan", example.com email). That is the app's own sample data. It is fine to publish, but I would not make it the lead image.

**Delivered as a labelled mock: `coreex-chat.webp`.** The Chat panel is the real app, but the one question and answer inside it are sample text (the local app has no model key), and the image carries a visible dashed banner: "ILLUSTRATIVE MOCK: sample answer, not a live model response". I approved this. Keep the banner visible (do not crop it out), caption it as an illustration (for example "Illustration of Chat answering from your notes"), and never describe it as a real answer. Suggested alt text: "Illustration of CoreEx's Chat panel answering a question from the user's notes, labelled as a mock". Panel box: 74, 24.4, 25, 66.7 (x, y, w, h percent).

## 3. What to change in the site

1. **Place the images** in the CoreEx case study, the Atlas thumbnail (use `coreex-hero.webp`) and wherever `docs/v3-assets-checklist.md` and `docs/v3-owner-todo.md` list them. Tick them off in those two files.
2. **Re-align the X-ray overlay.** In `src/content/projects/xray.ts`, replace the estimated CoreEx boxes with the measured ones from section 3 of `docs/handoff/coreex.md`. Values are percentages of the 1600 x 900 image as `x, y, width, height`. They were measured from the real page elements, not estimated. For the extra images, use the table in section 5 below.
3. **Numbers.** The expected figures are confirmed as true today: 49 MCP tools, 30 tagged releases (latest v0.23.1 on 2026-11-25), 14 ADRs. Keep "as of November 2026" in the label. Nothing to change unless you find a different number somewhere.
4. **Owner to-do.** In `docs/v3-owner-todo.md`, item "CoreEx Edge Function name" is **done**: the function is already `embed-8ba850b7e5aa`. Mark it as done and link to `docs/handoff/coreex.md` section 2. Do not copy the function name onto the website.
5. **Live demo and GitHub wording.** "Invite-only demo, request access" is accurate. The repo https://github.com/the-KW22/CoreEx is **public** (confirmed 2026-11-29). The live site is https://core-ex.vercel.app. Keep the demo wording honest: the Request access form is an early version (requests reach me in Admin, with no automatic reply), and the free Render API can take up to about a minute on the first request after a quiet period. If the site shows a link to the live demo, do not promise instant access.
6. **Problem / outcome text.** You may use the `DRAFT` text from sections 4 and 5 of `coreex.md`, but keep it marked as a draft in the content until I approve it. Leave every `NEEDS OWNER` item exactly as it is: do not write my motivation or what I learned. Ask me instead.

## 4. Things to keep honest in captions and layout

- These are screenshots of a **demo account with invented content**. Do not describe them as real user data or as production.
- **Board** (`coreex-career`): the rightmost "Closed" column is cut off at the edge. That is how the real app lays out six stages (it scrolls sideways). Crop or position the image so it still looks intentional, and do not edit the pixels.
- **Search** (`coreex-search`): the app does not label which results matched by meaning. Describe it as "word matches are highlighted, meaning matches are not". One snippet near the bottom shows raw link text (`[[220aa3dc-0a26`). This is a known bug (CoreEx issue #420). If it looks wrong in your layout, crop or position the image to hide that corner, and do not edit the pixels.
- **Hero**: the command palette is covering part of the grid on purpose. The "chat dock" is the round Open Chat button in the bottom right corner, and the Chat panel is closed.
- **Editor**: the small mini-graph in the right panel has overlapping labels. That is the real UI at that size.
- **Do not touch the images**: no retouching, no AI-added content, no blurring. If something looks wrong, tell me instead.
- Do not use anything from `D:\Personal Projects Folder\Building\CoreEx\portfolio-screenshots`. Everything you need is already in the `coreex` folder above.

## 5. Region boxes for the extra images

Percent of the 1600 x 900 image, as `x, y, width, height`. The first group per image was measured from the page elements. Values marked (px) were read from the image pixels.

**`coreex-landing.webp`**
| Region | x, y, w, h | What it does |
|---|---|---|
| Top navigation | 0, 0, 100, 6.3 | Product, Agents, Career links, Sign in, Request access |
| Headline and intro | 26, 24.8, 48, 13.3 | The pitch: "Everything you know, connected." |
| "See how it works" button | 50.2, 50.1, 9.9, 4.4 | Scrolls into the product story (the Request access button sits to its left) |
| Product preview window (px) | 23.6, 55.2, 49.5, 44.8 | Animated demo of a note being typed in the editor |

**`coreex-calendar.webp`**
| Region | x, y, w, h | What it does |
|---|---|---|
| Left column (rail plus Career menu) | 0, 0, 18, 100 | Navigation and the Career sections |
| Page header with New Application | 20, 3.6, 78, 4.4 | Title and the New Application button |
| View switch (List, Board, Calendar, Insights) | 20, 11.6, 18.8, 3.8 | Change how the Applications are shown |
| Month controls (px) | 78.7, 19, 19.3, 3.6 | Previous month, Today, Next month |
| Month grid (px) | 20, 28.4, 78, 60.2 | One cell per day; interviews appear as small cards (here, the 10:00 video interview on the 27th) |

**`coreex-applications-list.webp`**
| Region | x, y, w, h | What it does |
|---|---|---|
| Left column | 0, 0, 18, 100 | Navigation and the Career sections |
| Page header with New Application | 27, 3.6, 64, 4.4 | Title and the New Application button |
| List and board switches | 37.5, 11.6, 18.7, 3.8 | List, Board, Calendar, Insights (the "All / Needs you" filter sits to the left of it) |
| Grouped list (px) | 27, 18.8, 64, 81.2 | Applications under their stage headings, each with the next thing that needs the user and a bulk-select box |

**`coreex-resume.webp`**
| Region | x, y, w, h | What it does |
|---|---|---|
| Left column | 0, 0, 18, 100 | Navigation and the Career sections |
| Title and actions (px) | 20, 3.8, 78, 8.2 | Resume title, save status, undo/redo, Lock |
| Tabs Write, Design, Check, History (px) | 20, 18.3, 78, 3.9 | Write the content, change the design, run checks, see versions |
| Form column (px) | 20, 26.8, 36.9, 73.2 | Contact details, photo, summary and the other sections to fill in |
| Live page preview (px) | 61, 26.9, 37, 73.1 | The Resume as a page, with zoom, Download (PDF, Word, Markdown) and Print |

**`coreex-mcp-docs.webp`**
| Region | x, y, w, h | What it does |
|---|---|---|
| Left rail | 0, 0, 14, 100 | Navigation |
| Docs menu (px) | 16, 3.3, 13, 41.1 | Getting started and MCP pages: Overview, Quick start, Connect a client, Tools, Security, Limits, Troubleshooting |
| Article (px) | 31.5, 3.3, 49, 96.7 | What an agent can do, and example prompts |
| "On this page" (px) | 84.7, 3.3, 14, 8 | In-page contents |

## 6. When you finish

Reply with: (a) the files you changed; (b) which images you placed, and where; (c) which images you did not use, and why; (d) the list of `NEEDS OWNER` items from `docs/handoff/coreex.md` that are still open, so I can answer them in one message; (e) anything that looks wrong or surprising, including any number or claim on the site that disagrees with `coreex.md`.
