// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
// Seed: creates the editor logins from environment variables and, the first time only,
// fills the CMS with the mockup's current copy, faculty and photos. Safe to run on every deploy.
//   npm run seed      (uses DATABASE_URL, NINI_EMAIL, NINI_PASSWORD, LAUREN_EMAIL, LAUREN_PASSWORD, ...)
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPayload } from 'payload';
import config from '../payload.config';
import { defaults } from '../lib/defaults';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const photos = path.resolve(dirname, '../assets/photos');

const payload = await getPayload({ config });
const log = (m: string) => payload.logger.info(`[seed] ${m}`);

// 1. Logins. Created once; after that, passwords are changed in the editor (Account) and never reset here.
//    JPX is the admin (manages accounts); Nini and Lauren are editors. The JPX login is kept an admin on every
//    deploy so there is always someone who can manage accounts; other roles are left as set in the editor.
const editors = [
  { name: 'Nini Jenkins', email: process.env.NINI_EMAIL, password: process.env.NINI_PASSWORD, role: 'editor' },
  { name: 'Lauren Taylor', email: process.env.LAUREN_EMAIL, password: process.env.LAUREN_PASSWORD, role: 'editor' },
  { name: 'JPX Software Development Co.', email: process.env.JPX_EMAIL, password: process.env.JPX_PASSWORD, role: 'admin' },
] as const;
for (const e of editors) {
  if (!e.email || !e.password) {
    log(`skipping ${e.name}: email/password env vars not set`);
    continue;
  }
  const email = e.email.trim().toLowerCase();
  const found = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 });
  const user = found.docs[0];
  if (!user) {
    await payload.create({ collection: 'users', data: { name: e.name, email, password: e.password, role: e.role } });
    log(`${e.name}: login created (${e.role})`);
  } else if (e.role === 'admin' && user.role !== 'admin') {
    await payload.update({ collection: 'users', id: user.id, data: { role: 'admin' } });
    log(`${e.name}: login already exists; made admin`);
  } else {
    log(`${e.name}: login already exists (${user.role})`);
  }
}
const admins = await payload.count({ collection: 'users', where: { role: { equals: 'admin' } } });
if (!admins.totalDocs) log('WARNING: no admin login. Set JPX_EMAIL and JPX_PASSWORD so someone can manage accounts.');

// 2. Content, first run only (never overwrites edits).
const home = await payload.findGlobal({ slug: 'home-page' });
if (home?.createdAt) {
  log('content already seeded; leaving edits alone');
} else {
  const r2 = Boolean(process.env.R2_BUCKET);
  const canStore = r2 || !process.env.VERCEL; // without R2, a Vercel build can't keep uploaded files
  const upload = async (file: string, alt: string) => {
    if (!canStore) return undefined;
    try {
      const doc = await payload.create({ collection: 'media', data: { alt }, filePath: path.join(photos, file) });
      log(`photo uploaded: ${file}`);
      return doc.id;
    } catch (err) {
      // A failed photo must not fail the deploy: the site falls back to the built-in photo, and it can be uploaded in the editor.
      payload.logger.error({ err }, `[seed] photo upload failed (${file}); continuing without it`);
      return undefined;
    }
  };
  const storyPhoto = await upload('graduates.jpeg', defaults.home.storyAlt);
  const classPhoto = await upload('class-practice.jpeg', defaults.program.classAlt);

  const { storyAlt: _a, ...homeText } = defaults.home;
  const { classAlt: _b, ...programText } = defaults.program;
  await payload.updateGlobal({ slug: 'session', data: { ...defaults.session, weekOff: null } });
  await payload.updateGlobal({ slug: 'home-page', data: { ...homeText, storyPhoto } });
  await payload.updateGlobal({ slug: 'program-page', data: { ...programText, classPhoto } });
  log('dates, prices and page text seeded');

  const existing = await payload.count({ collection: 'faculty' });
  if (!existing.totalDocs) {
    for (const f of defaults.faculty) {
      await payload.create({ collection: 'faculty', data: { name: f.name, role: f.role, credit: f.credit, featured: f.featured } });
    }
    log(`${defaults.faculty.length} instructors seeded`);
  }
}
process.exit(0);
