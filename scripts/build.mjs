// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
// Vercel build: apply database migrations, seed logins/content (idempotent), then build Next.js.
// Without DATABASE_URL the site still builds and renders the built-in content; the editor needs the database.
import { spawnSync } from 'node:child_process';

const env = { ...process.env, NODE_OPTIONS: [process.env.NODE_OPTIONS, '--no-deprecation'].filter(Boolean).join(' ') };
const run = (cmd, args) => {
  console.log(`\n> ${cmd} ${args.join(' ')}`);
  const r = spawnSync(cmd, args, { stdio: 'inherit', env });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

if (process.env.DATABASE_URL) {
  if (!process.env.PAYLOAD_SECRET) {
    console.error('PAYLOAD_SECRET is not set. Add it in Vercel (Settings → Environment Variables) and redeploy.');
    process.exit(1);
  }
  run('npx', ['payload', 'migrate']);
  run('npx', ['payload', 'run', 'src/seed/index.ts']);
} else {
  console.warn('\n[build] DATABASE_URL not set: skipping migrations and seed. The site renders built-in content; /studio-admin will not work until Neon is connected.\n');
}
run('npx', ['next', 'build']);
