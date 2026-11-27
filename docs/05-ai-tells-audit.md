# 05 · AI-tells audit and suggested fixes

_2026-11-27. Nothing in the site has been changed. This is a menu for Ethan to choose from._

## 1. What reads as "AI-made" in 2025–26 web design

Sources are practitioner blogs and design-tool guidance, not controlled research. Every list stresses that **no single tell is conclusive; the signal is several landing on the same page.**

| Tell | Where it's described |
|---|---|
| Inter (or any framework default font), few weights, no contrast | [925 Studios](https://www.925studios.co/blog/ai-slop-web-design-guide), [Hallmark skill](https://skillselion.com/skills/nutlope/hallmark), [Sikora](https://sikora.software/blog/ai-website-design) |
| Purple-to-blue gradients, glows | [925 Studios](https://www.925studios.co/blog/ai-slop-web-design-guide), [Noqode](https://www.noqode.fr/en/blog/design-ia-generique), [SCALR](https://scalr.sg/blog/20-signs-a-website-was-made-by-ai/) |
| **The newer cluster: cream/off-white ground + large serif headline + terracotta accent** | [Falia](https://falia.co/en/insights/web-design/spot-ai-built-website/), [Sailop](https://sailop.com/blog/detect-ai-generated-site-30-seconds-21-signs-2026); also called out in Anthropic's own front-end design guidance |
| **Small all-caps labels ("eyebrows") above every heading** | [Sailop](https://sailop.com/blog/detect-ai-generated-site-30-seconds-21-signs-2026), [Falia](https://falia.co/en/insights/web-design/spot-ai-built-website/) |
| **Italic serif emphasis word in the headline; em-dash rules; numbered sections (01, 02… / §01)** | Template galleries built by AI tools show it as a house style ([Kombai examples](https://kombai.com/examples/templates/folio), [codex-marginalia](https://kombai.com/examples/templates/codex-marginalia)) |
| Three evenly spaced feature cards (icon + bold heading + two sentences) | [925 Studios](https://www.925studios.co/blog/ai-slop-web-design-guide), [Coaching Sites That Work](https://coachingsitesthatwork.com/signs-ai-designed-website/) |
| **A thin coloured accent bar down the left edge of a card** | [SCALR](https://scalr.sg/blog/20-signs-a-website-was-made-by-ai/) |
| Rounded corners on everything; sparkle-emoji pill badges | [Maxiality](https://maxiality.com/how-to-spot-an-ai-generated-website/), [Noqode](https://www.noqode.fr/en/blog/design-ia-generique) |
| Generic or invented copy: em dashes everywhere, punchy parallel two-liners, unattributed "quotes", fake testimonials and stats | [925 Studios](https://www.925studios.co/blog/ai-slop-web-design-guide), [Sikora](https://sikora.software/blog/ai-website-design) |
| No real photography: illustration or line art standing in for the actual business | Most of the lists above |

## 2. This mockup against the list (candid)

**Avoided:** Inter, purple gradients, icon cards, rounded-everything, emoji badges, stock photos, invented testimonials and stats.

**Present, and these are the problem:**

| # | Tell in the mockup | Where | Severity |
|---|---|---|---|
| A | **Cream ground + big Bodoni headlines + umber/terracotta accent**: exactly the flagged cluster | Whole site (`--paper #f3eee6`, `--umber #8b4a2b`) | High |
| B | **Line-art illustration instead of the real school**: the face chart, plus SVG "product swipes" | Home hero, program and enroll accents | High (Ethan flagged it) |
| C | **Mono all-caps eyebrow with a leading rule above every section heading** ("—— THE PROGRAM, WEEK BY WEEK") | Every section, every page | High |
| D | **Headline formula repeated**: "Statement. *Italic twist.*" ("Twelve weeks. *One palette.*", "Watch it. *Then do it.*", "One price. *All of it.*", "Before *you decide.*") | ~20 headlines | High |
| E | **Numbered hairline lists everywhere** (01–07 faculty, 01–09 kit, 01–03 manifesto, 01–05 steps, numbered callouts on the face chart) | Home, program, enroll, stubs | Medium |
| F | **Dot-separated mono metadata** ("Winter 2027 · admissions open", "Tue · Wed · Thu", "wk 02 · arch…") | Kickers, call sheet, captions | Medium |
| G | **Three-column "01 Craft / 02 Range / 03 Business" block**: the three-feature-card pattern minus the icons | Home | Medium |
| H | **Left accent bar on the week card** | Palette card (`.card::before`) | Low (but specifically named) |
| I | **Em dashes as decoration** (kicker rules, "— face chart, wk 01", list bullets) | Throughout | Low |
| J | Pull-quote styling around text that isn't a quote from a person | Home ("We built this school…") | Low, but a credibility issue |

**Not tells (keep):** the call-sheet fact strip, the 12-pan week palette (domain-specific and functional), the tuition receipt, the refund strip, the real facts and honest disclosures. These are what make it feel made *for this school*.

## 3. The specific items Ethan flagged

### Face chart: confirmed as invented content
- The drawing is original SVG. The **technique notes are mine and don't appear anywhere on the school's site or catalog**: "arch at the outer iris", "espresso into the crease", "match at jaw", "bridal longevity".
- The **week numbers** loosely map to the 2027 catalog (week 1 Skin & Complexion; week 2 Brow and Lips and Eye Fundamentals; week 3 Advanced Eye; week 5 Bridal), but pairing "Lip" with week 5 is my inference (lips are taught in week 2).
- → If the chart stays even briefly, these notes must be marked as placeholders.

### "We built this school to close the gaps…": real copy, wrongly styled
- The words are on their current home page, verbatim: "We built this school to close the gaps in Chicago's makeup education and give artists exactly what they need to succeed." I added a comma and quotation marks.
- It is **site copy, not a quote from a person**. Presenting it as an unattributed pull-quote is itself a tell. Fix: attribute it (e.g. to Nini Jenkins, *if she confirms she wrote it*) or set it as plain statement copy without quote marks.

### Real imagery available on their current site
The program page has **five real classroom photos**, and the home page has one:
- graduates holding certificates
- an instructor demonstrating at the mirrors
- students working on each other
- a lecture in the studio
- the empty studio with kits laid out

The faculty page also has **instructor portraits**. **There are no before/afters and no student portfolio images** on the site.
- Caveats: the photos belong to the school (fine to show back to them in a private preview, but ask before any public use); they're phone shots of mixed quality; and the brick-and-timber loft may be the **old Oakley location**, not Berteau. Ask.

## 4. Headline font: options (not switched)

See `docs/screenshots/font-options.png` (desktop size and phone size side by side).

| Option | What | Effect | Notes |
|---|---|---|---|
| Now | Bodoni Moda, optical size 96, weight 400 | Hairlines vanish at phone size | — |
| **1** | Bodoni Moda, **optical size 11**, weight 400 | Clearly sturdier hairlines and serifs, slightly wider | Same file, one CSS line. Most legible. |
| **2** | Bodoni Moda, **optical size 28, weight 500** | Thicker strokes, keeps more of the fashion "sparkle" | Same file, one CSS line. **My recommendation.** |
| 3 | **Libre Bodoni** (sibling text Bodoni) | Lowest contrast, calmer, bookish | New font file (~50 KB); descenders collide at the current tight line height, so needs line-height retuning. |

## 5. Prioritised suggestions

| Pri. | What | Why | Size |
|---|---|---|---|
| **1** | **Swap the hero face chart for a real classroom photo** (instructor demonstrating at the mirrors), art-directed: tight crop, one strong image. Use the other photos in "A class day" and "Student work". | Fixes B. Real people in their real studio is the single strongest trust and anti-AI signal. | **M** (layout stays; images need the school's OK) |
| 2 | **Alternatively, a real scanned face chart.** Week 1 teaches "Color Science + Face Charts"; ask an instructor or student for one actual chart to scan. | Keeps the concept but makes it authentic and hand-made. | S to build, depends on the school |
| 3 | **Apply headline font option 2** (or 1) | Ethan's legibility note | **S** |
| 4 | **Re-colour the ground**: move from cream to a cooler near-white (or let photography carry the warmth); keep ink + oxblood, drop umber as the main accent | Breaks the cream/serif/terracotta cluster (A) without losing the brand feel | **M** (tokens only; everything follows) |
| 5 | **Cut eyebrow labels** from most sections; keep mono only where it's functional data (call sheet, palette, receipt) | Fixes C and most of F | **S–M** |
| 6 | **Rewrite headlines out of the formula**: plainer, varied, mostly the school's own phrases; keep italics for 2–3 moments site-wide | Fixes D | **S** (copy) |
| 7 | **Drop numbering where order doesn't matter** (faculty, kit, manifesto); keep it for steps and weeks | Fixes E | **S** |
| 8 | **Replace the three-column manifesto** with one photo plus the school's paragraph ("more than a school, it's a concept…") | Fixes G | **S–M** |
| 9 | **Quote: un-quote it or attribute it** after confirming with the school | Fixes J | **S** |
| 10 | **Remove the left accent bar and the decorative em dashes**; use plain bullets or none | Fixes H and I | **S** |
| 11 | **Retire the SVG swipes**, or replace them with one real photographed swatch strip (the school could supply one in minutes) | Part of B | **S** |
| 12 | Faculty stub: use the **real instructor portraits** from their faculty page instead of initials | More real people, same layout | **S** (with permission) |

**Suggested bundle if Ethan wants one move:** 1 + 3 + 5 + 6 + 9 + 10. That's real photos, the sturdier headline face, fewer labels, plainer headlines and honest quoting. It keeps the layout and palette concept he likes, and removes most of the cumulative "AI look".
