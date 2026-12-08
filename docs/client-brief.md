# Client brief: source of truth for content checks

The content auditor checks the site against this file and against the school's live site. Update this file when the school confirms something.

## What the client asked for
From Nini Jenkins (owner), November 2026, as relayed by JPX:

- The **12-week Professional Makeup Career Program**
- **Next session: January 26 to April 22, 2027**
- **Class dates**
- **Enrollment details**
- **Works well on phones**

There is no commitment to a full site yet: this is a free design preview. The client's current site has a broken "School Catalog" link and a 2023 footer.

## Confirmed facts (and where they come from)
| Fact | Value | Source |
|---|---|---|
| Program name (as the owner uses it) | Professional Makeup Career Program | Owner's email |
| Program name (catalog / IBHE) | Professional Artistry Program | 2027 catalog, disclosures |
| First class | Tuesday, January 26, 2027 (Day and Evening) | Owner's email; site `/enroll` |
| Last class | Thursday, April 22, 2027 | Owner's email only (not on the site) |
| Schedule | Tue / Wed / Thu; Day 10 AM–2 PM; Evening 6–10 PM | Site `/enroll`; catalog |
| Length | 12 weeks, 144 clock hours (48 + 60 + 36) | Catalog |
| Tuition | $6,500 | Site `/enroll`, FAQ; catalog |
| Deposit | $1,000 non-refundable, applied to tuition | Site `/enroll`; catalog p.6 (conflict: $800 elsewhere) |
| Financial aid | None; payment plans via Partial.ly | Site `/enroll`, FAQ |
| Address | 1770 W Berteau Ave, Suite 502, Chicago, IL 60613 | Site `/contact-us`, FAQ, catalog |
| Phone / text | 224-587-5422 | Site, catalog |
| Admissions | Lauren, Lauren@ChicagoMakeupSchool.com | Site `/enroll` |
| Approval | IBHE Division of Private Business and Vocational Schools; not ED-accredited; not a licensure program | Site `/about-our-school`; catalog |

## Still to confirm with the school
- Which week of the 13 calendar weeks (Jan 26 to Apr 22) has no classes
- Deposit: $1,000 or $800
- Payment-plan fee: $300 (catalog) or $220 (program page)
- Winter 2027 instructor roster
- Open House: is one coming up, and is the Google Form linked on the current site still current? (Ask in the preview email; add the button once confirmed.)
- Permission to use classroom photos publicly; whether photos show the current Berteau studio
- Office hours
- Student portfolio images and model releases

## Rules for the site
- Never invent facts, quotes, testimonials, numbers or scarcity. Unknowns render with the "to be confirmed" tag (`tbc` in `src/data/school.ts`).
- Facts live in `src/data/school.ts`; pages read from it.
- Keep the JPX preview mark, the watermark and noindex on every page.

## Dec 7, 2026 call feedback (mockup v2, branch `mockup-v2-nini-feedback`)
From Nini's call with JPX. Done in this branch:
- Hero: old makeup-application photo removed; labeled placeholder until the school sends a new photo.
- Color-pan palette removed (it confused people); week-by-week breakdown removed from the home page because classes shift between cycles. Home links to the full curriculum instead.
- Instructors: tap a name to open a headshot and short bio (placeholders until the school sends them).
- Brushes and course handouts removed from the "included" lists.
- No licensing language anywhere. Say "approved under IBHE" and "Certificate of Completion".
- "No one can promise you a job" replaced with post-school mentorship, alumni support and industry access.
- Kept as she asked: "Go pro" headline, call sheet, full curriculum, $6,500 kit included, no financial aid + payment plans, studio address.

Still needed from the school: brand kit, updated logo, new hero photo, school and student-work photos (no stock, no AI images), instructor headshots and bios, and which IBHE wording can be adjusted.
