# Chicago Makeup School — design preview (JPX)

**Private.** Design preview by JPX Software Development Co. © 2026. Not for reuse. Do not share this repository; share screenshots or a hosted preview only (see `docs/04-protection-options.md`).

## Stack
Astro 5 (static output) · TypeScript · scoped CSS · self-hosted OFL fonts (Bodoni Moda, Schibsted Grotesk, DM Mono). No third-party requests.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
```

## Layout
| Path | What |
|---|---|
| `src/data/school.ts` | **Every fact** on the site (dates, tuition, curriculum, faculty). Values the school must confirm are flagged `tbc`. |
| `src/pages/` | `index`, `program`, `enroll` are complete; `about`, `faculty`, `gallery`, `workshops`, `catalog`, `disclosures`, `contact` are stubs. |
| `src/components/` | Palette (12-week pan palette), FaceChart, Swipe, CallSheet, ShadeLadder, Header/Footer/ActionBar, PreviewMark, Stub. |
| `docs/` | 01 content audit · 02 design brief · 03 demo-scope research · 04 protection options. Never deployed. |

## Deploying a preview
Deploy `dist/` only (Vercel reads `vercel.json`; Netlify reads `public/_headers`). Both send `X-Robots-Tag: noindex`. Keep the deployment on JPX's account and take it down after the pitch.
