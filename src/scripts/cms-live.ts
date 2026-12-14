// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
//
// Editing demo: pages are built with today's values (src/data/school.ts). In the browser this script
// fetches the *published* values from Sanity and fills every [data-cms] spot, re-renders the enrollment
// calendar, and swaps the [data-cms-img] photos. It listens for changes, so pressing Publish in the
// Studio updates open pages within seconds. If Sanity can't be reached, the built values stay.
import { SANITY_PROJECT_ID, SANITY_DATASET, SANITY_API_VERSION, SETTINGS_ID } from '../../sanity.env';

type Img = { url?: string; alt?: string; hotspot?: { x: number; y: number } } | null;
type Settings = {
  sessionName?: string;
  startDate?: string;
  endDate?: string;
  tuition?: number;
  deposit?: number;
  heroPhoto?: Img;
  graduatesPhoto?: Img;
  classPhoto?: Img;
};

const enabled = /^[a-z0-9]{8}$/.test(SANITY_PROJECT_ID) && SANITY_PROJECT_ID !== 'pending0';
const API = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data`;
const img = (f: string) => `"${f}": ${f}{alt, hotspot{x, y}, "url": asset->url}`;
const QUERY = `*[_id == "${SETTINGS_ID}"][0]{sessionName, startDate, endDate, tuition, deposit, ${img('heroPhoto')}, ${img('graduatesPhoto')}, ${img('classPhoto')}}`;

// ---------- formatting (dates are calendar dates: always format in UTC) ----------
const toDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-US', { ...o, timeZone: 'UTC' });
const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const DAY = 864e5;

function values(s: Settings): Record<string, string> {
  const v: Record<string, string> = {};
  if (s.sessionName) {
    v.sessionName = s.sessionName;
    v.season = s.sessionName.split(' ')[0];
  }
  if (s.startDate) {
    const d = toDate(s.startDate);
    v.startLong = fmt(d, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    v.startMonthDay = fmt(d, { weekday: 'long', month: 'long', day: 'numeric' });
    v.startShort = fmt(d, { month: 'short', day: 'numeric' });
    v.startDay = fmt(d, { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', '');
    v.startYear = String(d.getUTCFullYear());
  }
  if (s.endDate) {
    const d = toDate(s.endDate);
    v.endLong = fmt(d, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    v.endShort = fmt(d, { month: 'short', day: 'numeric' });
    v.endDay = fmt(d, { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', '');
  }
  if (s.startDate && s.endDate) {
    const a = toDate(s.startDate);
    const b = toDate(s.endDate);
    const sameYear = a.getUTCFullYear() === b.getUTCFullYear();
    v.range = sameYear
      ? `${v.startShort} to ${v.endShort}, ${b.getUTCFullYear()}`
      : `${fmt(a, { month: 'short', day: 'numeric', year: 'numeric' })} to ${fmt(b, { month: 'short', day: 'numeric', year: 'numeric' })}`;
    const weeks = Math.floor((b.getTime() - a.getTime()) / DAY / 7) + 1;
    v.calWeeks = String(weeks);
    const off = Math.max(0, weeks - 12);
    v.weeksOff = off === 0 ? 'No weeks off' : off === 1 ? '1 week off' : `${off} weeks off`;
    v.offSentence =
      off === 0
        ? `The term covers ${weeks} calendar weeks.`
        : `The term covers ${weeks} calendar weeks for 12 weeks of class, so ${off === 1 ? 'one week has' : `${off} weeks have`} no classes. The school’s ${s.sessionName ? `${s.sessionName} ` : ''}calendar will confirm which.`;
  }
  if (typeof s.tuition === 'number') v.tuition = money(s.tuition);
  if (typeof s.deposit === 'number') v.deposit = money(s.deposit);
  if (typeof s.tuition === 'number' && typeof s.deposit === 'number') v.balance = money(s.tuition - s.deposit);
  return v;
}

// ---------- applying ----------
function renderCalendar(s: Settings, v: Record<string, string>) {
  const cal = document.querySelector<HTMLOListElement>('[data-cms-calendar]');
  if (!cal || !s.startDate || !s.endDate) return;
  const start = toDate(s.startDate);
  const weeks = Number(v.calWeeks);
  if (!(weeks > 0 && weeks < 60)) return;
  const legend = cal.querySelector('.cal__legend');
  cal.querySelectorAll('.cal__wk').forEach((li) => li.remove());
  for (let i = 0; i < weeks; i++) {
    const tue = new Date(start.getTime() + i * 7 * DAY);
    const thu = new Date(tue.getTime() + 2 * DAY);
    const last = i === weeks - 1;
    const li = document.createElement('li');
    li.className = 'cal__wk' + (i === 0 ? ' cal__wk--first' : '') + (last ? ' cal__wk--last' : '');
    // copy Astro's scoped-style attribute so the new items keep their styling
    for (const a of Array.from(cal.attributes)) if (a.name.startsWith('data-astro-cid')) li.setAttribute(a.name, '');
    const n = document.createElement('span');
    n.className = 'mono cal__n';
    n.textContent = String(i + 1).padStart(2, '0');
    const dates = document.createElement('span');
    dates.className = 'cal__dates';
    dates.textContent = `${fmt(tue, { month: 'short', day: 'numeric' })} – ${last && v.endShort ? v.endShort : fmt(thu, { month: 'short', day: 'numeric' })}`;
    li.append(n, dates);
    if (i === 0 || last) {
      const tag = document.createElement('span');
      tag.className = 'cal__tag';
      tag.textContent = i === 0 ? 'First class Tue' : `Last day ${v.endShort ?? ''}`;
      li.append(tag);
    }
    for (const el of [n, dates, li.lastElementChild!]) for (const a of Array.from(cal.attributes)) if (a.name.startsWith('data-astro-cid')) el.setAttribute(a.name, '');
    cal.insertBefore(li, legend);
  }
}

function photoUrl(url: string, w: number) {
  return `${url}?w=${w}&auto=format&q=80`;
}

function applyPhoto(key: string, p: Img | undefined) {
  if (!p?.url) return; // empty field: keep the built-in photo
  document.querySelectorAll<HTMLElement>(`[data-cms-img="${key}"]`).forEach((fig) => {
    let im = fig.querySelector('img');
    if (!im) {
      // Placeholder figure (e.g. the hero waiting for the school's photo): create the image.
      im = document.createElement('img');
      im.alt = fig.dataset.cmsAlt || '';
      im.decoding = 'async';
      for (const a of Array.from(fig.attributes)) if (a.name.startsWith('data-astro-cid')) im.setAttribute(a.name, '');
      fig.querySelectorAll<HTMLElement>('.hero__ph').forEach((ph) => (ph.style.display = 'none'));
      fig.insertBefore(im, fig.querySelector('figcaption'));
      const cap = fig.querySelector<HTMLElement>('figcaption[data-cms-caption]');
      if (cap) cap.textContent = cap.dataset.cmsCaption!;
    }
    fig.querySelectorAll('picture source').forEach((s) => s.remove());
    im.removeAttribute('sizes');
    im.srcset = [480, 720, 960, 1280, 1600].map((w) => `${photoUrl(p.url!, w)} ${w}w`).join(', ');
    im.sizes = fig.dataset.cmsSizes || '100vw';
    im.src = photoUrl(p.url!, 1280);
    if (p.alt) im.alt = p.alt;
    if (p.hotspot) im.style.objectPosition = `${(p.hotspot.x * 100).toFixed(1)}% ${(p.hotspot.y * 100).toFixed(1)}%`;
  });
}

function apply(s: Settings | null) {
  if (!s) return;
  const v = values(s);
  document.querySelectorAll<HTMLElement>('[data-cms]').forEach((el) => {
    const k = el.dataset.cms!;
    if (v[k] != null && el.textContent !== v[k]) el.textContent = v[k];
  });
  renderCalendar(s, v);
  applyPhoto('hero', s.heroPhoto);
  applyPhoto('graduates', s.graduatesPhoto);
  applyPhoto('class', s.classPhoto);
  document.dispatchEvent(new CustomEvent('cms:applied'));
}

// ---------- fetching + live updates ----------
let cache: Settings | null = null;
async function load() {
  try {
    const r = await fetch(`${API}/query/${SANITY_DATASET}?query=${encodeURIComponent(QUERY)}&perspective=published`, { cache: 'no-store' });
    if (!r.ok) return;
    const { result } = await r.json();
    cache = result ?? null;
    apply(cache);
  } catch {
    /* offline or blocked: keep built values */
  }
}

let es: EventSource | null = null;
function listen() {
  if (es || typeof EventSource === 'undefined') return;
  try {
    es = new EventSource(`${API}/listen/${SANITY_DATASET}?query=${encodeURIComponent(`*[_id == "${SETTINGS_ID}"]`)}&includeResult=false`);
    let t: number | undefined;
    es.addEventListener('mutation', () => {
      clearTimeout(t);
      t = window.setTimeout(load, 700);
    });
    es.onerror = () => {
      /* the browser retries automatically */
    };
  } catch {
    es = null;
  }
}

if (enabled) {
  // first page load, then every view-transition navigation
  document.addEventListener('astro:page-load', () => {
    if (cache) apply(cache);
    load();
    listen();
  });
  // coming back to the tab: refresh in case the listener was asleep
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') load();
  });
}
