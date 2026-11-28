# 01 · Content audit — chicagomakeupschool.com

_Audited 2026-11-27 from the live site, the 2027 catalog PDF, the Fall 2026 academic-calendar PDF and the institutional-disclosure PDFs. Nothing here was invented: where the school's own sources disagree or are silent, the item is listed under **Conflicts** or **Placeholders** and the mockup marks it "to be confirmed"._

Internal JPX document. Do not send to the client as-is (it contains candid observations about their site).

---

## 1. Page inventory

The site is a GoDaddy Website Builder site (Montserrat, black/white, 15 pages, one Instagram link). No gallery page exists, despite the client's list — only the Instagram account does.

| Live page | What it holds | Mockup treatment |
|---|---|---|
| `/` Home | Hero "Winter Enrollment: Go Pro in 12 Weeks", 4 proof chips (12 weeks · hands-on education · pro makeup kits · industry access), Open House banner (links to a Google Form), "concept" blurb, newsletter signup | **Full** — `index.html` |
| `/12-week-program` | Three modules, class lists, schedule, tuition, inclusions, benefits, catalog link | **Full** — `program.html` |
| `/enroll` | Winter 2027 admissions, day/evening options, requirements, deposit, tuition, "no financial aid", admissions contact, two application forms | **Full** — `enroll.html` |
| `/academic-calendar` | One image-only PDF, **Fall 2026** (past). Text is baked into the image — inaccessible to screen readers and search | Stub — dates rebuilt as live text on the enroll page (anchors only; rest are placeholders) |
| `/course-catalog` | A bare "Download PDF" button (2027 catalog) | Stub — `catalog.html` |
| `/about-our-school` | "From Brush to Business"; makeup-only; **not** a cosmetology/esthetics school; IBHE-approved; not accredited by a US-ED-recognized accreditor | Stub (full legal wording carried over) — `about.html` |
| `/meet-the-owner` | Nini Jenkins bio (IATSE Local 476) | Stub — in `about.html` |
| `/faculty` | 13 profiles (names/specialties below) | Stub with real names + specialties — `faculty.html` |
| `/workshops-1` | "Upcoming Workshop — More coming in 2027!" (empty) | Stub — `workshops.html` |
| `/faq` | Programs, certification, tuition, how to register, catalog location, address, transit, parking, tours | Merged into enroll + contact |
| `/requirements` | No prerequisites, 18+ (minors with consent), high-school reading level, physical demands | Merged into enroll |
| `/student-disclosures` | One PDF — **2023–24** disclosure table (stale; 2025–26 table is in the 2027 catalog) | Stub — `disclosures.html` |
| `/complaints-1` | Written complaint procedure, IBHE contact. **Lists the old address** (333 N Oakley Blvd) | Stub — in `disclosures.html` |
| `/privacy-policy` | Generic policy ("Chicago Make Up School") | Not carried over (needs the client's review) |
| `/contact-us` | Address, phone/text, email, office hours, contact form, newsletter | Stub, lightly built — `contact.html` |
| Gallery | **Does not exist.** Only Instagram `@chicago_makeup_school` | Stub with placeholder frames — `gallery.html` |

### Instructors named on the site (specialty as listed)
Nini Jenkins (owner/educator) · Lauren Taylor (Director of Education; also the admissions contact) · Jackie van Riet (color science, complexion) · Andrea Samuels (red carpet) · Mo Drennon (gender-affirming makeup) · Krista D'Agostino (stage; Lyric Opera of Chicago wig & makeup crew) · Shannon Rodriguez (fashion/runway, editorial) · Melissa Musseau (eyes, face sculpting; Local 476) · Mercedes Small (deep skin tones, basic hair) · Pia Macias (special effects) · Christopher Carmichael (contracts; attorney) · Ayeisha King (camera-ready live) · Sam Terri (taxes for freelancers).
**Unknown:** which of these teach the Winter 2027 cohort, and their photos.

---

## 2. Source-of-truth facts (what the mockup uses)

| Fact | Value | Source | Confidence |
|---|---|---|---|
| Program name | 12-Week Professional Artistry Program (home hero says "Makeup Career Program") | Catalog, program page, IBHE disclosure | High — see naming note |
| Next session | **Winter 2027, first day Tue Jan 26, 2027**, Day and Evening | `/enroll` | High |
| Term end | **Thu Apr 22, 2027** | Client brief only — _not on any school page_ | **Confirm** |
| Schedule | Tue / Wed / Thu · Day 10 am–2 pm · Evening 6–10 pm | Enroll, catalog | High |
| Length | 12 weeks, 3 days/week, **144 clock hours** (48 + 60 + 36) | Catalog | High |
| Module structure | Fundamentals 4 wks · Areas of Concentration 5 wks · Business & Marketing 2 wks · Exit week 1 wk | Catalog 2027 | High |
| Tuition | **$6,500** | Enroll, FAQ, catalog | High |
| Deposit | **$1,000**, non-refundable, applied to tuition (balance $5,500) | Enroll, catalog p.6 | Medium — see conflicts |
| Included | Makeup kit, brushes, course handouts, headshots, portfolio shoot with pro models, student discounts, mentor assignment, alumni support, Certificate of Completion | Catalog | High |
| Payment | Cashier's check or Square (processing fees); monthly plans via Partial.ly (extra fee) | FAQ, catalog | Fee: see conflicts |
| Financial aid | None offered | Enroll | High |
| Requirements | No prerequisites; 18+ (15–17 with written parental consent or high-school letter); proof of age; high-school reading level; no background check | Enroll, requirements, catalog | High |
| Attendance | Max 3 absences; a 4th without documentation may require repeating in a future term | Catalog | High |
| Address | 1770 W Berteau Ave, Suite 502, Chicago, IL 60613 | Contact, FAQ, catalog, site schema | High |
| Phone / text | 224-587-5422 (call or text) | Everywhere | High |
| Email | Info@chicagomakeupschool.com · admissions: Lauren@ChicagoMakeupSchool.com | Contact, enroll | High |
| Transit | Brown Line Montrose/Irving Park (7–10 min walk), buses 50 & 78, Metra Ravenswood (15–20 min), free street parking | FAQ | High |
| Tours | By appointment (email) | FAQ | High |
| Approval | Approved by the Division of Private Business and Vocational Schools, Illinois Board of Higher Education; **not** accredited by a US-ED-recognized accreditor; not a licensure program; no job-placement guarantee | About, catalog | High — must be shown plainly |
| Outcomes (reporting year Jul 1 2025 – Jun 30 2026) | 27 admitted · 16 completed · 11 still enrolled · 13 placed in field · average starting salary $35,000 | Catalog p.19 (institutional disclosures table) | High as published — client to confirm before the mock is shown publicly |

---

## 3. Conflicts and stale content (fix list for the client)

1. **Program page is out of date** — still advertises a *Fall Session starting September 8, 2026*, "Evening Enrollment is NOW CLOSED", tuition **$6,000 rising to $6,500 on July 10, 2026**, and an **$800** deposit. Enrollment page / FAQ / catalog say Winter 2027, $6,500.
2. **Deposit: $1,000 vs $800.** Enroll page and catalog p.6 say $1,000; FAQ, program page and the catalog's own refund policy (p.14) say $800. The mock uses $1,000 and flags it.
3. **Payment-plan fee: $220 (program page) vs $300 (catalog).** Mock shows "plan fee — to be confirmed".
4. **Address:** the Complaints page still lists **333 N Oakley Blvd, Suite 208** — a regulated disclosure page with the wrong address. Search-engine and directory listings (Illinois workNet, etc.) also still show Oakley.
5. **Footer says "© 2023"** on all 15 pages.
6. **Catalog confusion.** _Reported:_ a "2024 School Catalog" link that loops to home. _Today:_ I could not reproduce a loop — `/course-catalog` is a bare "Download PDF" (2027 catalog), but the program page still links the **2026** catalog, the FAQ tells people to find the catalog under "Education → Courses and Programs, scroll to the end" (that menu no longer exists), and the Student Disclosures page still links the **2023–24** table. Three catalogs/tables, three years.
7. **Academic calendar is Fall 2026 and image-only** (no text). No Winter 2027 calendar is published.
8. **Dates don't add up (needs an answer):** a 12-week, Tue–Thu program starting Tue Jan 26 would finish Thu Apr 15. The client's Apr 22 end implies a **non-class week** inside the term (13 calendar weeks), as Fall 2026 had at Thanksgiving. Which week is unknown.
9. **Contact page** says classes meet "Tuesdays, Wednesdays and Thursdays 6:00–10:00 pm" (omits Day); office hours differ from the catalog (catalog: Tue–Thu 9 am–10 pm, Mon/Fri 9 am–4 pm).
10. **Program naming:** "Professional Artistry Program" (catalog/IBHE), "Professional Makeup Artistry Program" (FAQ), "Makeup Career Program" (home hero), "Professional Makeup Career Program" (client brief). The mock uses the IBHE-approved name with "Makeup Career Program" as the friendly label.
11. **"The only makeup school in Chicago"** (home) — an advertising claim worth verifying (a competing makeup school appears in Illinois workNet listings). The mock uses the catalog's softer "dedicated makeup artistry school".
12. **Typos / small errors:** "Tex or Call", "Proessional", "Chicago Make Up School", "Georgia in Eastern Europe".
13. Faculty page lists Lauren Taylor as Director of Education; enroll page labels her "Admissions Department" — fine, but job titles are inconsistent.

---

## 4. Placeholders — ask the client

- Open House: date, time, how to RSVP (home banner links to a Google Form with no date shown)
- Winter 2027 **week-by-week calendar**, the **break week**, and the confirmed **last day (Apr 22?)**
- Cohort / class size, seats remaining _(the mock claims no scarcity)_
- Confirmed Winter 2027 instructors, headshots
- Student work, before/afters, graduate stories, testimonials _(none are on the site; none are invented)_
- Gallery images and permission to show them
- Payment-plan fee; whether the deposit is $1,000 or $800
- Workshop dates and prices
- Logo files, brand guidelines, photo licensing
- Whether to run the application forms through a form service or keep Google Forms

## 5. Client content in the repo
On branch `jpx-ca/clever-planck-uzwgyl` no client images are stored. On `jpx-ca/cms-bundle-revision` two classroom photos from their program page are in `src/assets/photos` (EXIF stripped), for the private preview only; ask the school before any public use. No PDFs or logo files are stored; the wordmark is typeset text.
