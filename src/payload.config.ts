// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
// Payload CMS: the editor Nini and Lauren use at /studio-admin.
// Content lives in Neon Postgres (DATABASE_URL); photos live in Cloudflare R2 (R2_* vars).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { s3Storage } from '@payloadcms/storage-s3';
import sharp from 'sharp';

import { Users } from './collections/Users';
import { Media } from './collections/Media';
import { Faculty } from './collections/Faculty';
import { Session } from './globals/Session';
import { HomePage } from './globals/HomePage';
import { ProgramPage } from './globals/ProgramPage';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const r2Ready = Boolean(
  process.env.R2_BUCKET && process.env.R2_ACCOUNT_ID && process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY,
);

function hideApiTab<T extends { admin?: object }>(c: T): T {
  return { ...c, admin: { ...c.admin, hideAPIURL: true } };
}

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  routes: { admin: '/studio-admin' },
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' · Chicago Makeup School editor',
      robots: 'noindex, nofollow',
    },
    importMap: { baseDir: path.resolve(dirname) },
    avatar: 'default', // no Gravatar lookups (they would send editors' email hashes to a third party)
    components: {
      graphics: { Logo: '/components/admin/Logo', Icon: '/components/admin/Icon' },
      beforeDashboard: ['/components/admin/Welcome'],
      afterNavLinks: ['/components/admin/ViewSite'],
      afterLogin: ['/components/admin/AfterLogin'],
    },
    livePreview: {
      // Side-by-side preview while editing: the page refreshes each time you press Save.
      globals: ['session', 'home-page', 'program-page'],
      collections: ['faculty'],
      url: ({ globalConfig, collectionConfig }) => {
        const slug = globalConfig?.slug ?? collectionConfig?.slug;
        if (slug === 'program-page') return '/program';
        if (slug === 'faculty') return '/faculty';
        if (slug === 'session') return '/enroll';
        return '/';
      },
      breakpoints: [
        { label: 'Phone', name: 'phone', width: 390, height: 844 },
        { label: 'Tablet', name: 'tablet', width: 834, height: 1112 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  // The API tab (raw data view) is hidden everywhere: it's for developers and only confuses editors.
  // Payload can't hide it per role; the data is still at /api for JPX.
  collections: [Faculty, Media, Users].map(hideApiTab),
  globals: [Session, HomePage, ProgramPage].map(hideApiTab),
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'dev-only-secret-change-me',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // Schema changes ship as migration files (src/migrations), applied on each deploy by scripts/build.mjs.
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  telemetry: false,
  plugins: [
    s3Storage({
      enabled: r2Ready,
      collections: { media: true },
      bucket: process.env.R2_BUCKET || '',
      // Browser uploads straight to R2, so phone photos aren't limited by Vercel's 4.5 MB request cap.
      clientUploads: true,
      config: {
        endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
        region: 'auto',
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
});
