// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
// Loads the editable content from Payload and works out every derived date and price.
// No DATABASE_URL (e.g. before Neon is set up)? The site renders from the defaults instead.
import { cache } from 'react';
import { program } from '../data/school';
import { defaults } from './defaults';

export type Img = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  focalX?: number;
  focalY?: number;
  sizes?: Record<string, { url?: string | null; width?: number | null; height?: number | null } | undefined>;
} | null;

export type Person = { name: string; role: string; credit?: string | null; bio?: string | null; featured?: boolean | null; headshot?: Img };

const TZ = 'America/Chicago';
const DAY = 864e5;

// Calendar day in Chicago → a UTC-midnight Date, so date maths never drifts across time zones.
function chicagoDay(value: string | Date) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric' })
    .formatToParts(new Date(value));
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  return new Date(Date.UTC(get('year'), get('month') - 1, get('day')));
}
const f = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-US', { ...o, timeZone: 'UTC' });
export const money = (n: number) => `$${n.toLocaleString('en-US')}`;

function toImg(m: unknown): Img {
  if (!m || typeof m !== 'object') return null;
  const x = m as Record<string, any>;
  if (!x.url) return null;
  return {
    url: x.url,
    alt: x.alt ?? '',
    width: x.width ?? undefined,
    height: x.height ?? undefined,
    focalX: x.focalX ?? 50,
    focalY: x.focalY ?? 50,
    sizes: x.sizes ?? {},
  };
}

export function deriveSession(s: typeof defaults.session) {
  const start = chicagoDay(s.startDate);
  const end = chicagoDay(s.endDate);
  const year = f(start, { year: 'numeric' });
  const season = s.sessionName.split(' ')[0];
  const calWeeks = Math.max(1, Math.floor((end.getTime() - start.getTime()) / DAY / 7) + 1);
  const weeksOff = Math.max(0, calWeeks - program.weeks);
  const weekOff = s.weekOff && s.weekOff >= 1 && s.weekOff <= calWeeks ? s.weekOff : null;
  const weeks = Array.from({ length: calWeeks }, (_, i) => {
    const a = new Date(start.getTime() + i * 7 * DAY);
    const b = new Date(Math.min(a.getTime() + 2 * DAY, end.getTime()));
    return { i: i + 1, from: f(a, { month: 'short', day: 'numeric' }), to: f(b, { month: 'short', day: 'numeric' }), off: weekOff === i + 1 };
  });
  return {
    name: s.sessionName,
    season,
    ref: `${season.charAt(0).toUpperCase()}${year.slice(2)}`,
    year,
    start: {
      long: f(start, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
      noYear: f(start, { weekday: 'long', month: 'long', day: 'numeric' }),
      short: f(start, { month: 'short', day: 'numeric' }),
      weekday: f(start, { weekday: 'short' }),
    },
    end: {
      long: f(end, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
      short: f(end, { month: 'short', day: 'numeric' }),
      weekday: f(end, { weekday: 'short' }),
      year: f(end, { year: 'numeric' }),
    },
    weeks,
    calWeeks,
    weeksOff,
    weekOff,
    tuition: s.tuition,
    deposit: s.deposit,
    balance: s.tuition - s.deposit,
    depositConfirmed: Boolean(s.depositConfirmed),
    openHouse: s.openHouse?.trim() || '',
  };
}
export type SessionInfo = ReturnType<typeof deriveSession>;

async function load() {
  if (!process.env.DATABASE_URL) return null;
  const { getPayload } = await import('payload');
  const config = (await import('@payload-config')).default;
  const payload = await getPayload({ config });
  const [session, home, prog, fac] = await Promise.all([
    payload.findGlobal({ slug: 'session', depth: 0 }),
    payload.findGlobal({ slug: 'home-page', depth: 1 }),
    payload.findGlobal({ slug: 'program-page', depth: 1 }),
    payload.find({ collection: 'faculty', sort: '_order', limit: 200, depth: 1, pagination: false }),
  ]);
  return { session, home, prog, fac: fac.docs };
}

const pick = <T,>(v: T | null | undefined, d: T): T => (v === null || v === undefined || v === '' ? d : v);

export const getContent = cache(async () => {
  let db: Awaited<ReturnType<typeof load>> = null;
  try {
    db = await load();
  } catch (err) {
    console.error('[content] Payload unavailable, rendering defaults:', err);
  }
  const s: any = db?.session ?? {};
  const h: any = db?.home ?? {};
  const p: any = db?.prog ?? {};
  const D = defaults;

  const session = deriveSession({
    sessionName: pick(s.sessionName, D.session.sessionName),
    startDate: pick(s.startDate, D.session.startDate),
    endDate: pick(s.endDate, D.session.endDate),
    weekOff: pick(s.weekOff, D.session.weekOff),
    tuition: pick(s.tuition, D.session.tuition),
    deposit: pick(s.deposit, D.session.deposit),
    depositConfirmed: pick(s.depositConfirmed, D.session.depositConfirmed),
    openHouse: pick(s.openHouse, D.session.openHouse),
  });

  const people: Person[] = db?.fac?.length
    ? db.fac.map((x: any) => ({ name: x.name, role: x.role, credit: x.credit, bio: x.bio, featured: x.featured, headshot: toImg(x.headshot) }))
    : D.faculty.map((x) => ({ ...x, headshot: null }));

  return {
    fromDatabase: Boolean(db),
    session,
    home: {
      heroIntro: pick(h.heroIntro, D.home.heroIntro),
      heroPhoto: toImg(h.heroPhoto),
      heroCaption: pick(h.heroCaption, D.home.heroCaption),
      quote: pick(h.quote, D.home.quote),
      story: pick(h.story, D.home.story),
      tagline: pick(h.tagline, D.home.tagline),
      storyPhoto: toImg(h.storyPhoto),
      storyCaption: pick(h.storyCaption, D.home.storyCaption),
    },
    program: {
      intro: pick(p.intro, D.program.intro),
      classDay: pick(p.classDay, D.program.classDay),
      classPhoto: toImg(p.classPhoto),
      classCaption: pick(p.classCaption, D.program.classCaption),
    },
    faculty: people,
  };
});
export type Content = Awaited<ReturnType<typeof getContent>>;
