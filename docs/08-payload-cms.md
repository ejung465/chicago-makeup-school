# 08 · Site editor: Payload CMS + Neon + Cloudflare R2

Branch: `jpx-ca/payload-demo` (off `mockup-v2-nini-feedback`; not merged to main).
Demo target: Nini's editor call, **Friday Dec 18, 6 PM Chicago**.

Nini and Lauren never sign up for anything. They open **`<preview URL>/studio-admin`**, type the email and password you give them, and edit. Everything below is a one-time setup for **you** (about 20 minutes).

## What they can edit

| In the editor | What changes on the site |
|---|---|
| **Dates & prices** | Session name, first/last class, break week, tuition, deposit (+ "confirmed" tick), Open House dates. Every date, the 13-week calendar, the balance, "Apply for Winter", the call sheets and the menu update from these fields. |
| **Home page** | Intro paragraph, main (hero) photo + caption, centered quote, story paragraph, tagline, story photo + caption. |
| **Program page** | Intro, "A class day" paragraph, class photo + caption. |
| **Faculty** | Name, what they teach, credit line, bio, headshot, "show on home page". Drag rows to reorder. |
| **Photos** | Upload; drag the **focal point** onto the face/subject and every crop keeps it in frame. Alt text is required. |

The **eye icon** next to Save opens the page side by side (phone / tablet / desktop) and refreshes on every save. Saves show on the public site immediately.

Guard rails: the first class must be a Tuesday, the last class must be after the first, the deposit can't exceed tuition, required text can't be emptied, and nobody can create accounts without being logged in.

## Costs

- **Neon free plan:** $0. Plenty for this (0.5 GB). The database sleeps when idle; the first page load after a quiet spell takes about half a second longer.
- **Cloudflare R2 free tier:** $0 up to 10 GB stored and millions of reads and writes a month, with no bandwidth fees. **Cloudflare asks for a card on file before it switches R2 on**, even on the free tier. No charge unless usage passes the free limits; this site will be nowhere near them.
- **Payload:** open source, free, runs inside the site. Nothing to subscribe to.

## 1 · Neon (database), ~5 min

1. Go to **neon.tech** and sign up (GitHub or Google is fine). Choose the **Free** plan.
2. **Create project.** Name it `chicago-makeup-school`, Postgres 17 (default), region **AWS US East 1 (N. Virginia)** (closest to Vercel's default region).
3. On the project dashboard click **Connect**. Turn **Connection pooling ON**, then copy the connection string. It looks like `postgresql://neondb_owner:…@ep-…-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require`.
   → This is **`DATABASE_URL`**.

## 2 · Cloudflare R2 (photos), ~10 min

1. Go to **dash.cloudflare.com** and sign up / log in. In the left menu choose **R2 Object Storage**, then activate it (this is where it asks for a card).
2. **Create bucket.** Name `cms-photos`, location **Automatic**, storage class **Standard**. Leave public access **off**: photos are served through the site.
   → **`R2_BUCKET`** = `cms-photos`.
3. Still on the R2 overview page, copy the **Account ID** (right-hand side).
   → **`R2_ACCOUNT_ID`**.
4. Click **Manage API tokens** (R2 overview, right-hand side), then **Create API token**:
   - Permissions: **Object Read & Write**
   - Specify bucket: **Apply to specific buckets only → `cms-photos`**
   - TTL: Forever
   - Click **Create**. Copy **Access Key ID** and **Secret Access Key** now; the secret is shown only once.
   → **`R2_ACCESS_KEY_ID`**, **`R2_SECRET_ACCESS_KEY`**.
5. Open the bucket, then **Settings → CORS policy → Add CORS policy**, and paste the rule below. It lets the editor upload phone photos straight to R2, which avoids Vercel's 4.5 MB upload cap.
   ```json
   [
     {
       "AllowedOrigins": ["*"],
       "AllowedMethods": ["PUT", "GET", "HEAD"],
       "AllowedHeaders": ["*"],
       "ExposeHeaders": ["ETag"],
       "MaxAgeSeconds": 3600
     }
   ]
   ```
   (`*` is fine here: uploads still need a one-time signed URL that only a logged-in editor can get. When the site has its real domain, you can narrow it to that domain.)

## 3 · Vercel environment variables, ~5 min

In Vercel: **Project → Settings → Environment Variables**. Add each of these with Environment **Preview** ticked. You can limit them to the branch `jpx-ca/payload-demo`. Tick Production too if the site will ever go live from main.

| Name | Value |
|---|---|
| `DATABASE_URL` | Neon pooled connection string (step 1.3) |
| `PAYLOAD_SECRET` | Any long random string, 32+ characters (e.g. from a password generator). Mark it **Sensitive**. Don't change it later, or everyone is logged out. |
| `R2_ACCOUNT_ID` | step 2.3 |
| `R2_BUCKET` | `cms-photos` |
| `R2_ACCESS_KEY_ID` | step 2.4 |
| `R2_SECRET_ACCESS_KEY` | step 2.4 (Sensitive) |
| `NINI_EMAIL` | the email Nini will log in with |
| `NINI_PASSWORD` | a temporary password you'll give her (12+ characters; she can change it under **Account**) |
| `LAUREN_EMAIL` | Lauren's login email |
| `LAUREN_PASSWORD` | her temporary password |
| `JPX_EMAIL` / `JPX_PASSWORD` | optional: your own login |

Then redeploy the branch: push any commit, or **Deployments → (latest `jpx-ca/payload-demo`) → ⋯ → Redeploy**.

Each deploy runs `scripts/build.mjs`:
1. `payload migrate` creates or upgrades the tables in Neon.
2. The seed creates any missing logins. **The first time only**, it also fills in the current mockup copy, dates, prices, 13 instructors and the two classroom photos (uploaded to R2). Later deploys never overwrite edits.
3. `next build` builds the site.

The build log shows `[seed] Nini Jenkins: login created` etc. If `DATABASE_URL` is missing, the build still succeeds and the site shows the built-in content. The editor won't work until the database is connected.

## 4 · Check it before the call

1. Open `<preview URL>/studio-admin`, log in, and open **Dates & prices**. Change tuition to `6800`, Save, then open the site: Home, Program and Enroll show $6,800 and the balance $5,800. Change it back.
2. **Upload a phone photo** under Home page → Main photo. This is the one path I couldn't run end to end here, because this sandbox can't reach R2. If the upload fails, the CORS rule (step 2.5) is the first suspect.
3. Make sure Nini can get past Vercel's login wall. Preview deployments are behind Vercel Authentication, so create a **Shareable Link** for the deployment (deployment page → **Share**), or turn protection off for previews. This is the "request access" screen she hit on Dec 13.

## Notes

- **Passwords:** no email service is connected, so there's no self-service "forgot password". The login page tells them to ask JPX. You can reset anyone's password in **Editors**.
- **Local development:** use a local Postgres or a separate Neon **branch**, not the live database. Migrations are files (`src/migrations`); after changing fields run `npx payload migrate:create <name>` and commit it.
- **Undo:** each global keeps the last saved value only. Want a history with "restore" buttons? Payload's versions/drafts can be switched on later.
