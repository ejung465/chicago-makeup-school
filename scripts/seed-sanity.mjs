#!/usr/bin/env node
// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
//
// Loads today's values and the three classroom photos into the demo's Sanity dataset, so the
// Studio opens already filled in. Safe to run again: it replaces the one settings document.
//
//   SANITY_TOKEN=<editor token> node scripts/seed-sanity.mjs
// (In the cloud session the token is injected by the network proxy, so SANITY_TOKEN can be any value.)
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const env = await readFile(path.join(root, 'sanity.env.ts'), 'utf8');
const pick = (k) => env.match(new RegExp(`${k}\\s*=\\s*'([^']+)'`))?.[1];
const projectId = pick('SANITY_PROJECT_ID');
const dataset = pick('SANITY_DATASET');
const apiVersion = pick('SANITY_API_VERSION');
const id = pick('SETTINGS_ID');
if (!projectId || projectId === 'pending0') throw new Error('Set the real project ID in sanity.env.ts first.');
const token = process.env.SANITY_TOKEN;
if (!token) throw new Error('SANITY_TOKEN is not set.');
const base = `https://${projectId}.api.sanity.io/v${apiVersion}`;
const auth = { Authorization: `Bearer ${token}` };

async function upload(file, alt) {
  const body = await readFile(path.join(root, 'src/assets/photos', file));
  const r = await fetch(`${base}/assets/images/${dataset}?filename=${encodeURIComponent(file)}`, {
    method: 'POST',
    headers: { ...auth, 'Content-Type': 'image/jpeg' },
    body,
  });
  if (!r.ok) throw new Error(`Upload ${file} failed: ${r.status} ${await r.text()}`);
  const { document } = await r.json();
  console.log(`uploaded ${file} -> ${document._id}`);
  return { _type: 'image', asset: { _type: 'reference', _ref: document._id }, alt };
}

const doc = {
  _id: id,
  _type: 'programSettings',
  sessionName: 'Winter 2027',
  startDate: '2027-01-26',
  endDate: '2027-04-22',
  tuition: 6500,
  deposit: 1000,
  // heroPhoto left empty on purpose: Nini asked for the school's own new hero photo (Dec 7 feedback).
  // Uploading it in the Studio is the live moment of the demo.
  graduatesPhoto: await upload('graduates.jpeg', 'A graduating class sits together in the studio lounge, each holding a framed certificate.'),
  classPhoto: await upload('class-practice.jpeg', 'A student in gloves works on a classmate at the lit mirrors in the studio.'),
};

const r = await fetch(`${base}/data/mutate/${dataset}?returnIds=true`, {
  method: 'POST',
  headers: { ...auth, 'Content-Type': 'application/json' },
  body: JSON.stringify({ mutations: [{ createOrReplace: doc }, { delete: { id: `drafts.${id}` } }] }),
});
if (!r.ok) throw new Error(`Mutation failed: ${r.status} ${await r.text()}`);
console.log('published', id, JSON.stringify((await r.json()).results));
