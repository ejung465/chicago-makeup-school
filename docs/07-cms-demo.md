# 07 · Editing demo (Sanity Studio): run-sheet for the call

Branch: `jpx-ca/cms-demo` (not merged; the default branch is unchanged).
Demo site: `https://chicago-makeup-school-git-jpx-ca-cms-demo-ejung465s-projects.vercel.app`
Studio: the same address plus `/studio`

## How it works (one paragraph for the call)
Dates, prices and photos live in **Sanity**, a hosted content editor. The school logs in at `/studio`, changes a field, presses **Publish**, and the website updates within a few seconds. There's no developer and no redeploy. Until you press Publish, changes are a private draft. If Sanity is ever unreachable, the site keeps showing the last built values.

What's editable in this demo: **session name, first and last day of class, tuition, deposit** (the balance is worked out automatically), and the **three classroom photos** (with a focal point, so faces stay in frame on phones). The enrollment calendar rebuilds itself from the dates.

## Logging in (Ethan)
1. Open `…/studio` on the demo site.
2. Choose the same login you used to create the Sanity project (Google, GitHub or email).
3. Click **Dates, prices & photos**. The **Edit** tab is the form; the **Live site** tab shows the page beside it.

## Suggested 3-minute script
1. Open the Studio and the demo site side by side, or use the **Live site** tab.
2. **Dates:** change *First day of class* (for example, to the next Tuesday) and press **Publish**. On the site, the status tag, hero line, facts strip and the whole enrollment calendar update.
3. **Price:** change *Program tuition*. The home page, Program page and the tuition receipt update, and the balance recalculates.
4. **Photo:** open the *Photos* tab and drag a new photo onto *Home page: main photo*. Click the crop icon to set the focal point, then press **Publish**.
5. **Put it back:** change the values back and press Publish, or use the **⋯ → History** menu to restore an earlier version.

Talking points:
- Nothing goes live until you press **Publish**.
- Every change is kept in the document's history.
- More people (for example Lauren) can be invited with their own logins (Sanity → Manage → Members).

## Before the call (checklist)
- [ ] The Sanity project exists, and its Project ID is in `sanity.env.ts` (done by Claude once sent).
- [ ] CORS origins are added in Sanity → API (see the setup note).
- [ ] Content is loaded (`node scripts/seed-sanity.mjs`, done by Claude with the temporary token).
- [ ] The Vercel deployment for `jpx-ca/cms-demo` is **Ready**.
- [ ] **A link Nini can open:** in Vercel, open the branch deployment and use **Share** to create a shareable link (anyone with the link can view; no Vercel account needed). Make it after the last deploy, and send that link.
- [ ] Open the demo in a private window on your phone to check it loads without a login.
- [ ] Log in to `/studio` once beforehand, so the login isn't the first thing on the call.

## Afterwards
- Delete the `demo seed` API token in Sanity (API → Tokens).
- Revoke the Vercel shareable link when the review is over.
