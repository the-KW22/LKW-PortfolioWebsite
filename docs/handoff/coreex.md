# CoreEx handoff (slug: `coreex`)

Prepared 2026-11-29 by the CoreEx project agent, from the CoreEx repo (`staging`, v0.23.1) and the running local app. Everything is checked against the repo or the app unless marked `DRAFT` or `NEEDS OWNER`.

## Screenshots

All seven required images (the Chat one is a labelled mock), plus five extras, are in `public/images/projects/coreex/`. All are WebP, 1600 x 900, quality 85, dark theme, taken from a freshly seeded **local demo account** (invented Notes, Folders, Tags, Applications and Access tokens). None come from production, none come from the old `portfolio-screenshots` folder, no browser chrome, no cursor, no dev overlay. Before saving, each page's text was scanned for emails, `cx_pat_` tokens, JWTs and API-key patterns, and the scan found nothing.

| File | Status | What it shows |
|---|---|---|
| `coreex-hero.webp` | done | All Items grid, command palette open (typed "arch"), floating Chat button bottom right |
| `coreex-editor.webp` | done | A Note with Tags, formatting toolbar, live-preview text, Backlinks and Connections mini-graph, and a fresh "Saved at HH:MM:SS" status (24-hour time) |
| `coreex-graph.webp` | done | Graph of 33 Items (Notes as circles, Applications as diamonds, an Asset as a square) with the Folder filter |
| `coreex-search.webp` | done | Search for `protecting private information between accounts or chunks`: "chunks" is highlighted (word match), and "Row level security" and "Designing Data-Intensive Applications" appear with no shared words (meaning match) |
| `coreex-tokens.webp` | done | Access tokens list (two demo tokens, names, dates, Revoke). No token value is shown anywhere: the real app shows a value only once, at creation |
| `coreex-career.webp` | done (optional one) | Applications board across the stages |
| `coreex-chat.webp` | done, **labelled mock** | Chat panel open over the Items grid. The question and answer are sample text, and the image carries a visible "ILLUSTRATIVE MOCK: sample answer, not a live model response" banner. See "Chat screenshot" below |
| `coreex-landing.webp`, `coreex-calendar.webp`, `coreex-applications-list.webp`, `coreex-resume.webp`, `coreex-mcp-docs.webp` | extras, done | Optional gallery images (landing page, calendar, list, Resume builder, MCP docs), same rules. Captions and region boxes are in `docs/handoff/coreex-agent-prompt.md` |

Things to know when placing them:

- **"Chat dock" in the hero:** in the app this is the round floating **Open Chat** button at the bottom right (every screen has it). The Chat panel is closed in the hero. The Chat panel is shown in the separate Chat image, as a labelled mock (see below).
- **The Closed column on the board is cut off at the right edge.** That is how the real app lays out six stages in the 1280 px content area (it scrolls sideways). I did not fake a wider layout.
- **Search results show no "meaning" label.** The app does not mark which results matched by meaning. When the meaning search is down the page says "Showing exact-word matches only", and that line is absent in this shot, which is how you can tell it ran. The first two results are meaning matches (they contain none of the query words).
- **Known bug visible in a corner of the search shot:** a snippet of "Chunking strategy" ends with raw link text (`[[220aa3dc-0a26`). I raised it as [issue #420](https://github.com/the-KW22/CoreEx/issues/420) and I chose the query to keep most of it out of frame. Crop the bottom of the search image if you want it fully clean.
- **The graph and editor labels** are the app's real, small labels, and the editor's Connections mini-graph has overlapping node labels at that size. They are real and unretouched.

### Chat screenshot: a labelled mock (owner approved 2026-11-29)

A real Chat answer needs a model key (`ANTHROPIC_API_KEY`) on the API, and this machine has none set up for the local app. The owner chose a labelled mock. The panel, header, buttons, checkboxes and privacy note are the real app (demo account, local). Only the conversation inside the panel is replaced with one sample question and one sample answer, and a dashed amber banner in the panel says "ILLUSTRATIVE MOCK: sample answer, not a live model response". The "Sources" line is plain sample text, not a real source link. The panel sits at 74, 24.4, 25, 66.7 (x, y, width, height, percent).

**Keep the banner visible.** Do not crop it out, and caption the image as an illustration. If the owner later runs the API with a real key, retake it and drop the label.

## 1. Current numbers (verified today)

| Number | Expected | Found | How I counted |
|---|---|---|---|
| MCP tools | 49 | **49** | `grep -rE "@Tool\(\|@McpTool\(" backend/src/main/java` gives 49: ReadTools 9, WriteTools 17, ApplicationTools 6, CareerTools 9, ResumeTools 4, CoverLetterTools 4 (all in `backend/src/main/java/com/coreex/mcp/`) |
| Tagged releases | 30 | **30** | `git tag \| wc -l` = 30 (v0.1.0 on 2026-10-28 up to v0.23.1). `gh release list` agrees, v0.23.1 is "Latest" |
| Date of latest release | | **2026-11-25** | `git for-each-ref refs/tags` and `gh release list`: v0.23.1, published 2026-11-25 05:45 UTC |
| ADRs | 14 | **14** | `ls docs/adr` has `0001` to `0014`, 14 files |

All three match. Context: 176 commits on `staging`, 202 across all refs.

## 2. Public-release check

**Repo visibility:** public now (`gh repo view`: `PUBLIC`). It was made public on 2026-11-25.

**Edge Function name: done.** The embedding function is `embed-8ba850b7e5aa` (folder `supabase/functions/embed-8ba850b7e5aa/`, registered in `supabase/config.toml`, described in ADR 0008). It replaced the plain name `embed` because the Supabase project ref is public and a plain name could be guessed. One thing to be aware of: because the repo is public, the random suffix is no longer secret. It does not need to be: the function refuses every call without the `X-Embed-Secret` header (`handler.ts`, checked in constant time before the body is read), and the secret itself is not in the repo. The only exposure is someone spending invocations by sending refused calls, which is the same as any public URL. The old plain `embed` name appears only in early git history.

**Secrets scan (all history):**
- `gitleaks 8.30.1` over the repo: 3 findings, all false positives: two test-only strings (`coreex.ai.key-secret=test-secret-for-the-vault-...` in `AiKeysApiTest.java` and `ChatWebApiTest.java`) and one `curl` example in `docs/MCP.md` with a placeholder `Bearer` value at commit `6243a8d3`, which is no longer in the current file.
- My own regex scan over all 202 commits on every ref (JWTs, `sb_secret_`, `sk-ant-`, AWS and GitHub token shapes, private-key blocks, database URLs with a password, `*.supabase.co` project URLs): **no matches**. The only `sk-ant-test-1111` strings are test fixtures.
- No `.env` file is tracked, only `backend/.env.example` and `frontend/.env.example` (local `supabase start` defaults and empty values).
- No local file paths (`C:\Users`, `D:\Personal`) in tracked files.

**What is public that you may not want to be:**
1. **Your Gmail address is in git history:** the author email on 199 commits (`the-KW22`) and on 1 commit by "Leow Kai Wen" (your real name). Two commits are co-authored by Claude. The wiki records that this was seen and accepted when the repo went public, with no history rewrite. It cannot be undone now without rewriting history. NEEDS OWNER only if you have changed your mind.
2. The production API URL `https://coreex-api-prod.onrender.com/mcp` is written in `docs/MCP.md`, and the live site URL is in the README. Both are public by design.
3. `docs/DEPLOY.md` line 32 uses `https://coreex.vercel.app` as an example frontend URL, while the real site is `https://core-ex.vercel.app` (with a hyphen). That is an inconsistency in the docs, not a leak.
4. The repo ships `AGENTS.md`, `.agents/skills/` and `skills-lock.json` on purpose (the README explains the AI-agent setup). If the portfolio's "AI coding agents wording only in About" decision also applies to the repo, note that the repo README itself says the project is built with AI coding agents.

Nothing else sensitive found. `wiki-vault/` is gitignored and not in any commit.

## 3. Screen regions for the X-ray overlay

All values are `x, y, width, height` as **percent of the 1600 x 900 image**, measured from the real page layout (bounding boxes of the actual elements) at 1600 x 900, not estimated by eye. "Left rail" is the main navigation (Home, Knowledge Base, Assets, Graph, Career, Chat, Quick find, Search, Docs, Trash, Theme, Account).

### `coreex-hero.webp`
| Region | x, y, w, h | What it does |
|---|---|---|
| Left column (rail plus Knowledge Base panel) | 0, 0, 18, 100 | Navigation, and a panel with the Folder tree, Notes list and Tags |
| Page header with view and New Note buttons | 27, 3.6, 64, 4.4 | Switch between grid, list and graph views; New Note, Upload, Import |
| Items grid | 18, 0, 82, 100 | Cards for every Note, Asset and Application, with a text preview |
| Command palette | 32, 32.9, 36, 34.1 | Ctrl+K quick find: jump to an Item by title (typo tolerant), show it in the Graph, or run a full search |
| Chat dock (Open Chat button) | 96, 92.9, 3, 5.3 | Opens the Chat panel, which knows the open page and answers from your Notes |

### `coreex-editor.webp`
| Region | x, y, w, h | What it does |
|---|---|---|
| Left column (rail plus Notes list) | 0, 0, 18, 100 | Navigation and the list of Notes |
| Breadcrumb, save status and actions | 18, 0, 64, 5.9 | Where the Note lives, plus Chat, Trash and panel toggles |
| Save status ("Saved at HH:MM:SS") | 65.6, 2, 6.2, 1.8 | Autosave: shows when the Note was last saved |
| Title and Tags | 28.1, 5.9, 43.8, 15.1 | Edit the title; add or remove Tags |
| Formatting toolbar | 28.1, 21, 43.8, 4.7 | Markdown formatting: headings, bold, lists, code, links, tables |
| Note text (live-preview editor) | 28.1, 27.9, 43.8, 34 | Markdown that renders as you type; `[[Links]]` become links |
| Details panel | 82, 0, 18, 100 | Folder, Backlinks, unlinked mentions, Connections, version history, info |
| Connections mini-graph | 83.4, 40.3, 15.3, 24.7 | A small graph of this Note and its neighbours |

### `coreex-graph.webp`
| Region | x, y, w, h | What it does |
|---|---|---|
| Left rail | 0, 0, 14, 100 | Navigation (narrower than on the Items pages, because there is no panel beside it) |
| Header: search, Folders, Links/Tree, Filters | 21, 3.6, 72, 4 | Find an Item, choose the layout (Links or Tree), filter by type |
| Folder filter panel | 21, 8.9, 16, 87.6 | Pick a Folder to show only its Items |
| Graph canvas | 38.1, 9, 54.9, 87.3 | The interactive Graph: nodes are Items, lines are Links; zoom, fit and Reset layout at its bottom right |

### `coreex-search.webp`
| Region | x, y, w, h | What it does |
|---|---|---|
| Left rail | 0, 0, 14, 100 | Navigation |
| Search box and filters | 33, 10.7, 48, 17.6 | Query, with Type, Folder and Tag filters, and a hint on `"quotes"`, `or` and `-word` |
| Results list | 33, 30.9, 48, 69.1 | Ranked results with highlighted snippets; word matches are highlighted, meaning matches are not |

### `coreex-tokens.webp`
| Region | x, y, w, h | What it does |
|---|---|---|
| Left rail | 0, 0, 14, 100 | Navigation |
| Title, description and New Access token button | 29, 3.6, 56, 12.9 | Explains tokens; creates one (its value is shown once) |
| Token list | 29, 19.1, 56, 12.8 | Name, created, last used, expires, and a Revoke button for each token |

### `coreex-career.webp`
| Region | x, y, w, h | What it does |
|---|---|---|
| Left column (rail plus Career menu) | 0, 12, 17.9, 86.7 | Career sections: Applications, CV, Resumes, Cover Letters, Knowledge |
| Page header with New Application | 20, 3.6, 78, 4.4 | Title and the New Application button |
| Show filter (All, Needs you) | 20, 11.6, 9, 3.8 | Show everything or only what needs the user |
| View switch (List, Board, Calendar, Insights) | 30.5, 11.6, 18.8, 3.8 | Change how the Applications are shown |
| Stage board | 20, 18.9, 78, 30.4 | One column per stage (Saved to Closed); each card shows what needs the user next and a "Move to..." menu |

## 4. Problem: why this project exists

`DRAFT`, from README.md line 9: "I built CoreEx to learn how production software is made end to end: a typed REST API, a separate frontend, per-user data isolation, migrations, CI, staged releases, and an operated deployment." `AGENTS.md` calls it "a personal knowledge base, built as a learning project that may later become a public SaaS". The README pitch: one place to write Markdown Notes, keep images and PDFs, link them, find them by words or meaning, and let an AI agent (Claude Code) use them through a built-in MCP server; a job-search tracker sits on top of the same data.

`NEEDS OWNER`: the real motivation. Why a knowledge base, why a job tracker inside it, and what frustrated you about existing tools.

## 5. Outcome

`DRAFT`, from the README, releases and the open issue list.

**What shipped (v0.23.1, 2026-11-25, live):**
- Markdown Notes with live-preview editor, autosave and conflict detection; Assets (images and PDFs) with checked uploads and signed links; Folders, Tags, `[[Links]]`, Backlinks and a Graph.
- Search by words (Postgres full-text, typo-tolerant quick switcher) and by meaning (vector embeddings via an Edge Function).
- Trash with restore and a 30-day purge; storage quotas per user.
- Career: Applications on a list, board and calendar; Resumes and Cover Letters that export to PDF, Word and Markdown; "Fill with AI" from a pasted job posting.
- An MCP server (49 tools) with revocable, rate-limited Access tokens; an agent can never delete anything for good.
- In-app Chat with a daily AI budget per user; an Admin area (invite-only sign-up, users, quotas) that cannot read user content; a marketing page with a Request access form.
- Engineering around it: 14 ADRs, CI with OpenAPI and generated-client drift checks, Testcontainers API tests, Playwright end-to-end tests, 30 semantic-versioned releases between 2026-10-28 and 2026-11-25.

**Not done yet (from open issues and the wiki):** embedding text from Assets (#195), a Text Extractor (#139), the search-snippet bug (#420, raised today), and the post-public settings the wiki lists as still open (Dependabot, CodeQL, repo topics). Only 3 issues are open.

`NEEDS OWNER`: "What I learned and would change". Left blank on purpose; it is your opinion.

## 6. Live demo

- URL: **https://core-ex.vercel.app** (returned HTTP 200 for `/welcome` and `/login` today).
- It is **invite-only.** The sign-in page says "CoreEx is invite-only. Create an account with the email you were invited with." The README says to contact you through your GitHub profile for a demo account.
- "Invite-only demo, request access" is **accurate.** The marketing page has a Request access form (shipped in the v0.23 releases). One caution: the form is an early version. The site says "invite-only for now" and shows an "Early access" badge, and the requests are saved for you to review in Admin. Nothing is sent automatically, so a visitor gets no reply unless you answer by hand.
- The API runs on a free Render instance, so the first request after a quiet period can take up to about a minute (stated in the README). Worth knowing if a recruiter clicks through.

## 7. GitHub

- URL: **https://github.com/the-KW22/CoreEx**
- Visibility: **public** (confirmed with `gh repo view` today; made public 2026-11-25). Licence: all rights reserved (no open-source licence), per the wiki and `LICENSE`.

## NEEDS OWNER (answer in one message)

1. Real motivation for building CoreEx (section 4).
2. "What I learned and would change" (section 5).
3. **Chat screenshot:** DECIDED, labelled mock (done). Optional later: retake with a real key and remove the label.
4. Your Gmail address and real name are in public git history (section 2). Fine as is, or do you want it addressed?
5. OK with the repo's own README saying it is built with AI coding agents, given your portfolio rule that it should appear only in About?
