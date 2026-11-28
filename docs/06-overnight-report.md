# 06 · Overnight report (2026-11-28)

Branch: `jpx-ca/demo-polish`, cut from the merged default branch (`f0ef596`).
Nothing was sent to the client and nothing was published publicly. The preview mark, the watermark and noindex are on every page.

## 1. Git and preview
- `jpx-ca/cms-bundle-revision` was fully committed and pushed (`5b327eb`).
- **Preview of the merged work** (from your Vercel GitHub integration, as posted on PR #1):
  https://chicago-makeup-school-git-jpx-ca-cms-e17533-ejung465s-projects.vercel.app
- **PR [ejung465/chicago-makeup-school#1](https://github.com/ejung465/chicago-makeup-school/pull/1)** opened and merged into the default branch `jpx-ca/clever-planck-uzwgyl` (merge commit `f0ef596`).
- The default branch was the "original direction" branch you'd asked to keep, so before merging I preserved it as **`jpx-ca/original-direction`** (`c018684`). A tag push was refused by the git proxy, so it's a branch instead.
- No Vercel project or setting was created or changed.

## 2. Found and fixed: "page doesn't exist" on Vercel
Astro was writing `program.html`, `enroll.html` and so on, while every link points to `/program`, `/enroll`. Vercel doesn't serve `.html` files at extensionless URLs by default, so those links hit the 404 page. The build now writes `program/index.html` etc. (`build.format: 'directory'`), which works on any static host. Verify on the new preview once your integration deploys this branch.

## 3. Stub pages: demo notice
**Research** (Shopify, IONOS, Web Designer Depot, Sitejet, Wix guidance on mockups and coming-soon pages):
- say plainly what's a preview
- keep it in the site's own design
- use meaningful, real content rather than lorem ipsum
- give a next step
- make it mobile-friendly
- protect the preview (noindex, private link)

Typical free demos cover a homepage; this preview finishes three pages and outlines the rest, which is enough to show the full information architecture without giving the whole build away.

**Implemented:**
- **Stub pages:** About, Faculty, Student Work, Workshops, Catalog, Disclosures and Visit open with an on-brand "Design preview: this page is part of the full site" card. It lists what the finished page will include and links to the three finished pages. Internal-sounding notes, such as "the current site has no gallery", were rewritten for the client.
- **404 page:** now "This page isn't in the preview yet", with links back.

## 4. Client request: rechecked
Nini's request: the 12-week **Professional Makeup Career Program**, next session **January 26 to April 22, 2027**, class dates, enrollment details, works well on phones.

| Request | On the site now |
|---|---|
| Program name | "Professional Makeup Career Program" used throughout (home hero copy, call sheet, program page, tuition receipt). The program page notes that the catalog lists it as the Professional Artistry Program. |
| Jan 26 to Apr 22, 2027 | Home hero line, call sheet, program sheet, enrollment masthead, and a 13-week class calendar (Tue–Thu dates for each week). April 22 no longer carries "to be confirmed", because it comes from the owner. |
| Class dates | Week-by-week calendar on Dates & Enrollment; Day 10 AM–2 PM, Evening 6–10 PM, Tue/Wed/Thu. |
| Enrollment details | Requirements, five enrollment steps, tuition receipt, payment methods, refund schedule, application form (preview only), Admissions contact. |
| Works on phones | Audited at 360, 375, 390, 414 and 430 px: see section 5. |

The live site was re-crawled at 04:47 UTC: **no changes** since the 2026-11-27 audit.

### Facts that conflict (raise with the school)
1. **Program name:** "Professional Makeup Career Program" (email); "12-Week Professional Artistry Program" (program page, catalog, state disclosures); "Professional Makeup Artistry Program" (FAQ); "Makeup Career Program" (home hero).
2. **End date:** April 22 appears only in the email. No Winter 2027 calendar is published (the calendar page still shows Fall 2026).
3. **Break week:** Jan 26 to Apr 22 is 13 calendar weeks for a 12-week program. Which week is off? (Still marked "to be confirmed".)
4. **Deposit:** $1,000 (enroll page; catalog p.6) vs $800 (FAQ; program page; catalog refund policy p.14).
5. **Payment-plan fee:** $300 (catalog) vs $220 (program page).
6. **Program page is stale:** still shows the Fall Sept 8, 2026 session, $6,000 rising to $6,500, and "Evening enrollment is now closed".
7. **Address:** the Complaints page still lists 333 N Oakley Blvd; everywhere else says 1770 W Berteau Ave, Suite 502.
8. **Class times:** the Contact page lists evening hours only.
9. **Office hours:** the Contact page and the catalog disagree.
10. **Catalog and disclosures:** three different years linked (2026 and 2027 catalogs; 2023–24 disclosures).
11. **Age rule:** the Requirements page says under-18s need parental consent; the enroll page says ages 15–17 with written parental consent *or* a high-school letter.
12. **Photos:** the classroom photos may show the earlier Oakley loft, not the Berteau studio. Permission is needed before public use.
13. **Claim:** "The only makeup school in Chicago" (home) is worth verifying; the preview doesn't repeat it.

## 5. Full audit results
`npm run audit` (new `scripts/audit-site.cjs`) crawls every internal page from `/` and checks each at 360, 375, 390, 414, 430, 768 and 1280 px.

- **10 pages, 7 widths: 0 failures, 0 warnings**
  - no horizontal overflow
  - no broken internal links or images
  - no console errors
  - noindex and the preview mark on every page
  - a single `h1` per page
  - tap targets of at least 44 px on phones
  - no text under 12 px on phones
- **Fixed along the way:**
  - about 30 labels raised to a 12 px floor (call-sheet keys, calendar numbers, "to be confirmed" tags, action-bar label)
  - palette lid wrapping at 360 px
  - placeholder frames orphaned on phones
- **Anchors:** `/enroll#apply`, `#tuition` and `#outcomes` all resolve.
- **Interactions:** palette, mobile menu, Day/Evening sync, and the preview-only form all work.
- **Contact links:** `tel:`/`sms:` +12245875422, and both mailto addresses, are correct.
- **External links** (Instagram, Google Maps, IBHE complaints): present, but not fetched from this sandbox.
- **Content:** every fact checked against the client brief and the live site. Text shown as the school's words is verbatim. Invented items from earlier were removed: face-chart notes, "holds your seat", "from the school's archive".

## 6. Research: what makes school and beauty sites good, and what reads as AI
**Good** (WebAward criteria: design, ease of use, copywriting, interactivity, technology, innovation, content; Web Design Awards rubric: design, experience, originality, content, technical; NN/g university-site research):
- the school is identified on every page
- program and cost are easy to find (NN/g: cost and outcomes are often missing, and 48% of visitors didn't realize their program was offered)
- faculty pages persuade prospective students
- real photography
- visible next steps

**AI tells** (925 Studios, Falia, Sailop, SCALR, Noqode, Sikora; see `docs/05-ai-tells-audit.md`):
- cream + big serif + terracotta
- eyebrow labels on every section
- italic-twist headline formula
- numbered hairline lists
- left accent bars and decorative em dashes
- line art in place of real photos
- invented quotes

**Changes made** (the overall style and the Bodoni Moda / Newsreader split are kept):
- **Photography and copy:** the three numbered "Craft / Range / Business" columns are replaced by the **graduates photo** (from the school's program page) with the school's own paragraph, verbatim.
- **Palette:** background lightened from cream (#f3eee6) to a cleaner warm white (#f7f5f1); accent text moved from terracotta to a muted oxblood.
- **Decoration removed:**
  - remaining SVG "product swipes"
  - decorative numbering on faculty, kit, menu and gallery lists
  - middle-dot separators in ordinary copy (kept only in functional data)
  - hero kicker rewritten as a sentence
- **Content and clarity:**
  - the program name and full session dates are in the hero
  - placeholder portfolio frames cut to three, with honest captions
  - US spelling throughout (license, organized)

## 7. Subagents (`.claude/agents/`)
| Agent | What it does |
|---|---|
| `mobile-layout-auditor` | Builds, previews, runs `npm run audit` at phone to desktop widths, screenshots and visually checks wrapping, sticky-bar overlap, palette, forms and menu |
| `content-accuracy-auditor` | Checks every fact against `docs/client-brief.md`, the live site and the catalog audit; flags inventions, conflicts and unmarked unknowns |
| `ai-look-auditor` | Counts AI tells with file:line evidence (eyebrows, italic formula, numbering, dashes, separators, accent bars, illustration, hype copy, palette) and reviews screenshots |
| `link-auditor` | Internal pages, anchors, 404, external links, tel/sms/mailto, routing format, noindex/robots |

They report and don't edit unless asked. Run them with, for example, "use the mobile-layout-auditor agent". `docs/client-brief.md` is their source of truth; update it when the school confirms something.

## 8. Still open
- The school's answers to the conflicts above.
- A preview link for this branch: your Vercel integration should deploy it on push. Its URL is in the Vercel dashboard (no PR was opened for this branch).
- Photo permission, portfolio images, faculty portraits, and the Open House date.
