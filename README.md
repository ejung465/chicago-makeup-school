# Chicago Makeup School — design preview (JPX)

**Private.** Design preview by JPX Software Development Co. © 2026. Not for reuse. Do not share this repository; share screenshots or a hosted preview only (see `docs/04-protection-options.md`).

## Stack (branch `jpx-ca/payload-demo`)
Next.js 16 (App Router) · Payload CMS 3 (editor at **`/studio-admin`**) · Neon Postgres (content) · Cloudflare R2 (photos) · TypeScript · self-hosted OFL fonts (Prata, Newsreader, Schibsted Grotesk, DM Mono).
The public pages are a like-for-like port of the Astro mockup (same markup, same CSS, pixel-compared). Setup for Neon/R2/Vercel: **`docs/08-payload-cms.md`**.

```bash
npm install
cp .env.example .env     # fill in; for local dev a local Postgres URL is fine
npm run migrate          # create/upgrade the database tables
npm run seed             # editor logins from env + first-run content (never overwrites edits)
npm run dev              # http://localhost:3000  ·  editor: http://localhost:3000/studio-admin
npm run build            # what Vercel runs: migrate + seed (if DATABASE_URL set) + next build
npm run audit            # crawl + check every page at 360–1280 px (needs `npm start` running)
```

## Layout
| Path | What |
|---|---|
| `src/payload.config.ts` | Payload: admin route, Neon adapter, R2 storage, live preview. |
| `src/globals/` | Editable singletons: **Dates & prices** (`Session`), **Home page**, **Program page**. |
| `src/collections/` | **Faculty** (drag to reorder), **Photos** (focal point + crops), **Editors** (logins). |
| `src/lib/content.ts` | Loads content and derives every date/price string; falls back to `src/lib/defaults.ts` when no database is configured. |
| `src/data/school.ts` | Fixed facts (address, curriculum, policies). Values the school must confirm are flagged `tbc`. |
| `src/app/(site)/` | Public pages. `/`, `/program`, `/enroll` complete; the rest are outlined stubs. |
| `src/app/(payload)/` | Payload admin + REST API routes (generated-style; don't hand-edit `importMap.js`, run `npm run generate:importmap`). |
| `src/styles/` | `global.css` + per-component and per-page CSS carried over from the Astro build (page CSS is scoped with `.pg-*`). |
| `src/migrations/` | Database migrations, applied on every deploy. After changing fields: `npx payload migrate:create <name>`. |
| `src/seed/` | Seed script (logins from env vars; first-run content). |
| `scripts/` | `build.mjs` (Vercel build), `audit-site.cjs` (site audit). |
| `.claude/agents/` | Re-runnable auditors: mobile-layout, content-accuracy, ai-look, link. |
| `docs/` | Briefs, audits and setup notes. Never deployed. |

## Protection
Preview strip + watermark on every page; `noindex` meta, `X-Robots-Tag` header (next.config.ts) and `robots.txt` disallow. The editor is login-only; nobody can sign up.
