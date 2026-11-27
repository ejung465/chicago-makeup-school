# 02 · Design brief — Chicago Makeup School (preview)

## The job
Make a person who is *half-decided* feel safe enough to apply for the Winter 2027 cohort (starts **Tue Jan 26, 2027**). Not "sell a course" — remove the reasons not to.

## Who is looking (and on what device)
Mostly on a phone, often on an evening commute, usually already following working artists on Instagram.

| Audience | Wants | Quietly afraid of |
|---|---|---|
| **Aspiring artists** (18–28; self-taught, doing friends' makeup, posting on IG) | To be taken seriously; a portfolio; real industry contacts | "Is this legit or a vibe?" · $6,500 is a lot |
| **Career changers** (25–45; retail, hospitality, corporate, nursing) | A credible, bounded path; a schedule that fits a day job (Evening cohort) | Wasting money and a year · being the oldest in the room · "no licence, no job?" |
| **Parents / supporters** (of 15–17-year-olds, and spouses) | Clear safety, outcomes, refund terms | Fine print they find later |

## What makes them enroll (and how the design answers it)
1. **Proof the work is real** → show the *craft*: face charts, swatches, product swipes, instructor credits (Lyric Opera of Chicago, IATSE Local 476, Chicago PD, network TV). No fake testimonials; placeholders where student work will go.
2. **A path they can picture** → the 12 weeks as a literal 12-pan palette; week by week; 144 hours; exit week with portfolio shoot and headshots.
3. **Risk removed** → price, deposit, balance, payment options, refund schedule and "what this is *not*" (not a licence programme, not ED-accredited, no placement guarantee, no financial aid) stated plainly and early. Candour is the trust signal; the school must disclose it anyway. Outcome numbers are shown *as published*, with their reporting year.
4. **Identity shift** → copy and type that treat the reader as a future colleague ("All levels. All backgrounds." is already in the school's voice).
5. **One easy next step** → text or call Admissions (224-587-5422, "call or text" is the school's own invitation), or start the application. Sticky bar on phones. Tours by appointment.
6. **A real deadline without fake scarcity** → a real start date. No countdowns, no "only 3 seats left" — class size is unknown.

## What good beauty-school sites do (and the cliché to avoid)
Good: photography of real student work; schedule/cost clarity; transit and "can I visit" logistics; named instructors with credits; one obvious application path; fast on mobile.
Cliché: blush pink + gold foil + a swashy script; stock-photo smiles; rounded cards with soft shadows and a gradient CTA; a "Why choose us ✓✓✓" grid; SaaS section rhythm (hero → logos → 3 features → pricing → FAQ → CTA).

## Concept: "The call sheet"
Working makeup artists live by **call sheets, face charts, swatch cards and kit lists**. The site borrows that paper-and-pigment language instead of a template's:

- **Call-sheet strips** (mono type, hairline rules) for the facts: date, days, hours, tuition.
- **The 12-pan palette**: weeks 1–12 as pans in an eyeshadow palette, grouped by module (4 · 5 · 2 · 1); tap a pan → that week's classes.
- **Face chart**: one hand-ruled SVG face with annotations — the "hero image" without needing photography.
- **Product swipes**: SVG smears of foundation, lip and pigment (organic edges via displacement filter), used as dividers and accents.
- **Shade ladder** footer: a row of numbered foundation-style chips — a quiet inclusivity signal consistent with the school's "deep skin tones" and "all backgrounds" content.
- **Editorial scale**: very large high-contrast serif headlines with italic emphasis, small tracked mono labels, generous white space, asymmetric columns on desktop; single column, thumb-first on mobile.

## Visual system
- **Type:** *Bodoni Moda* (display, optical-size variable; roman + italic) · *Schibsted Grotesk* (text/UI) · *DM Mono* (labels, call-sheet data). All SIL OFL, self-hosted.
- **Colour:** paper `#F3EEE6` · ink `#16110F` · **umber** `#8B4A2B` (taken from the school's calendar PDF) · **oxblood** `#6E1A28` (the lip colour, used sparingly) · plus a 12-colour pigment run for the palette (earth neutrals for Fundamentals, saturated "pop" for Areas, ink/umber for Business). **No pink, no gold, no gradients on buttons.**
- **Shape:** square or very slightly rounded corners, hairline rules, no drop shadows. Buttons are flat, high-contrast, 48 px tall.
- **Motion:** only meaningful (pan press, accordion); all disabled under `prefers-reduced-motion`.
- **Photography:** none supplied → none faked. Placeholder frames are drawn as *contact-sheet* frames (numbered, crop marks) and labelled "student work — to be supplied".

## Mobile-first rules
- Design at 390 px first; 16 px minimum body text; tap targets ≥ 48 px; no horizontal scroll.
- Sticky bottom bar (Text Admissions · Apply) on phones; real `tel:` and `sms:` links.
- Native `<details>` for curriculum/FAQ (works without JavaScript); the pan palette enhances a list that already reads correctly without JS.
- Self-hosted fonts, no third-party requests, no images that aren't needed → fast on cellular.

## Not-AI / not-template guardrails
No generic gradient blobs, no emoji icons, no centred-everything hero, no three-up icon cards, no "Why choose us" checklists. Copy is the school's own words where it exists; where I wrote connective copy it is specific and plain.

## Build
Astro 5 (static output, TypeScript), scoped component CSS, two small vanilla-TS islands (palette, cohort picker). All facts live in `src/data/school.ts`.

## Scope for this preview
Fully finished: **Home · Program · Enrollment & Dates**. Stubs (real nav, real facts, "full build" notes): About, Faculty, Gallery, Workshops, Catalog, Disclosures, Contact.
