# Chicago Makeup School — design preview (JPX)

**Private.** Design preview by JPX Software Development Co. © 2026. Not for reuse. Do not share this repository; share screenshots or a hosted preview only (see `docs/04-protection-options.md`).

## Stack
Astro 5 (static output) · TypeScript · scoped CSS · self-hosted OFL fonts (Prata for page hero headlines and the wordmark, Newsreader for other serif type and the hero italic, Schibsted Grotesk, DM Mono). No third-party requests.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run audit     # crawl + check every page at 360–1280 px (needs `npx astro preview --port 4321` running)
```

## Layout
| Path | What |
|---|---|
| `src/data/school.ts` | **Every fact** on the site (dates, tuition, curriculum, faculty). Values the school must confirm are flagged `tbc`. |
| `src/pages/` | `index`, `program`, `enroll` are complete; `about`, `faculty`, `gallery`, `workshops`, `catalog`, `disclosures`, `contact` are stubs. |
| `src/components/` | Palette (12-week pan palette), Swipe, CallSheet, ShadeLadder, Header/Footer/ActionBar, PreviewMark, Stub. |
| `src/assets/photos/` | Two classroom photos from the school's own site (preview use only; see NOTICE). |
| `scripts/audit-site.cjs` | Site audit: overflow, tap targets, text size, links, images, noindex, preview mark. |
| `.claude/agents/` | Re-runnable auditors: mobile-layout, content-accuracy, ai-look, link. |
| `docs/client-brief.md` | What the client asked for, confirmed facts, open questions: the auditors' source of truth. |
| `sanity.config.ts`, `studio/`, `sanity.env.ts` | Editing demo (branch `jpx-ca/cms-demo`): Sanity Studio served at `/studio`; `src/scripts/cms-live.ts` fills dates, prices and photos from Sanity in the browser. See `docs/07-cms-demo.md`. |
| `docs/` | 01 content audit · 02 design brief · 03 demo-scope research · 04 protection options · 05 AI-tells audit · 06 overnight report. Never deployed. |

## Deploying a preview
Deploy `dist/` only (Vercel reads `vercel.json`; Netlify reads `public/_headers`). Both send `X-Robots-Tag: noindex`. Keep the deployment on JPX's account and take it down after the pitch.
