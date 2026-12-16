#!/usr/bin/env node
// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
//
// Site audit used by the .claude/agents auditors (and by hand).
// Crawls every internal page from the home page and checks each one at several widths.
//
//   npm run build && npm start &   (Next.js on port 3000)
//   node scripts/audit-site.cjs [--base http://localhost:3000] [--widths 360,375,390,414,430,768,1280] [--json out.json]
//
// Exits 1 if any hard failure is found (overflow, broken link/image, missing noindex or preview mark,
// console error other than the deliberate 404 probe).

const path = require('path');
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  ({ chromium } = require(path.join(process.execPath, '..', '..', 'lib', 'node_modules', 'playwright')));
}

const arg = (k, d) => {
  const i = process.argv.indexOf(`--${k}`);
  return i > -1 ? process.argv[i + 1] : d;
};
const BASE = arg('base', 'http://localhost:3000').replace(/\/$/, '');
const WIDTHS = arg('widths', '360,375,390,414,430,768,1280').split(',').map(Number);
const JSON_OUT = arg('json', null);

const norm = (href) => {
  const u = new URL(href, BASE + '/');
  if (u.origin !== new URL(BASE).origin) return null;
  return (u.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '') || '/');
};

(async () => {
  const browser = await chromium.launch();
  const report = { base: BASE, widths: WIDTHS, pages: {}, links: { internalBroken: [], external: new Set(), contact: new Set() }, failures: [], warnings: [] };

  // 1. Crawl
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const queue = ['/'];
  const seen = new Set();
  while (queue.length) {
    const p = queue.shift();
    if (seen.has(p)) continue;
    seen.add(p);
    const res = await page.goto(BASE + p, { waitUntil: 'networkidle' });
    report.pages[p] = { status: res.status(), widths: {} };
    if (res.status() !== 200) report.links.internalBroken.push({ path: p, status: res.status() });
    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')));
    for (const h of hrefs) {
      if (/^(tel|sms|mailto):/.test(h)) { report.links.contact.add(h); continue; }
      if (/^https?:/.test(h) && !h.startsWith(BASE)) { report.links.external.add(h); continue; }
      if (h.startsWith('#')) continue;
      const n = norm(h);
      if (n && !seen.has(n)) queue.push(n);
    }
  }
  await ctx.close();

  // 2. Per page, per width
  for (const w of WIDTHS) {
    const c = await browser.newContext({ viewport: { width: w, height: 844 } });
    const pg = await c.newPage();
    const errors = [];
    pg.on('pageerror', (e) => errors.push(e.message));
    pg.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    for (const p of Object.keys(report.pages)) {
      if (report.pages[p].status !== 200) continue;
      errors.length = 0;
      await pg.goto(BASE + p, { waitUntil: 'networkidle' });
      // scroll through so lazy images load
      await pg.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
        window.scrollTo(0, 0);
      });
      await pg.waitForTimeout(300);
      const r = await pg.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const vis = (e) => { const s = getComputedStyle(e); const b = e.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && b.width > 0 && b.height > 0; };
        const wide = [...document.querySelectorAll('body *')].filter((e) => {
          if (!vis(e) || e.closest('.watermark')) return false;
          const b = e.getBoundingClientRect();
          return b.right > vw + 1 && getComputedStyle(e).position !== 'fixed';
        }).slice(0, 5).map((e) => e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : ''));
        const taps = [...document.querySelectorAll('a, button, summary, input, select, label.pick__opt')].filter((e) => {
          if (!vis(e) || e.matches('.skip, .visually-hidden')) return false;
          if (e.tagName === 'A' && getComputedStyle(e).display === 'inline' && e.closest('p, li, dd, address')) return false; // inline text links
          if (e.matches('input[type=radio], input[type=checkbox]')) return false; // wrapped by larger labels
          const b = e.getBoundingClientRect();
          return b.height < 44 && b.width < 44 ? true : b.height < 40;
        }).slice(0, 8).map((e) => `${e.tagName.toLowerCase()}("${(e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 30)}") ${Math.round(e.getBoundingClientRect().height)}px`);
        const tiny = [...document.querySelectorAll('p, li, dd, dt, span, a, label, figcaption')].filter((e) => {
          if (!vis(e) || !e.childNodes.length || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return false;
          if (e.closest('.preview-strip, .watermark, [aria-hidden="true"]')) return false;
          return parseFloat(getComputedStyle(e).fontSize) < 12;
        }).slice(0, 6).map((e) => `"${e.textContent.trim().slice(0, 30)}" ${getComputedStyle(e).fontSize}`);
        const brokenImgs = [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src);
        return {
          overflow: document.documentElement.scrollWidth > vw,
          wide,
          taps,
          tiny,
          brokenImgs,
          noindex: /noindex/.test(document.querySelector('meta[name=robots]')?.content || ''),
          mark: document.body.innerText.includes('JPX Software Development Co.'),
          h1: document.querySelectorAll('h1').length,
        };
      });
      r.errors = [...errors];
      report.pages[p].widths[w] = r;
      const tag = `${p} @${w}px`;
      if (r.overflow) report.failures.push(`${tag}: horizontal overflow (${r.wide.join(', ')})`);
      if (r.brokenImgs.length) report.failures.push(`${tag}: broken images ${r.brokenImgs.join(', ')}`);
      if (!r.noindex) report.failures.push(`${tag}: missing noindex`);
      if (!r.mark) report.failures.push(`${tag}: missing JPX preview mark`);
      if (r.h1 !== 1) report.warnings.push(`${tag}: ${r.h1} h1 elements`);
      if (r.errors.length) report.failures.push(`${tag}: console errors ${r.errors.join(' | ')}`);
      if (w <= 430 && r.taps.length) report.warnings.push(`${tag}: small tap targets ${r.taps.join('; ')}`);
      if (w <= 430 && r.tiny.length) report.warnings.push(`${tag}: text under 12px ${r.tiny.join('; ')}`);
    }
    await c.close();
  }

  // 2b. Safari-metrics stress test: remove the overflow-x safety net and widen all text,
  // so content that only just fits in Chromium (and overflows in iOS Safari) is caught.
  for (const w of [320, 360, 390, 430, 768]) {
    const sp = await browser.newPage({ viewport: { width: w, height: 844 } });
    for (const p of Object.keys(report.pages)) {
      if (report.pages[p].status !== 200) continue;
      await sp.goto(BASE + p, { waitUntil: 'networkidle' });
      await sp.addStyleTag({ content: 'html,body{overflow-x:visible!important} body *{letter-spacing:0.05em!important;word-spacing:0.08em!important}' });
      await sp.waitForTimeout(100);
      const off = await sp.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const over = [...document.querySelectorAll('body *')].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.right > vw + 0.5 && getComputedStyle(e).position !== 'fixed'; });
        return over.filter((e) => !over.some((o) => o !== e && o.contains(e))).slice(0, 4).map((e) => e.tagName.toLowerCase() + '.' + (typeof e.className === 'string' ? e.className.split(' ').filter((c) => !c.startsWith('astro'))[0] || '' : ''));
      });
      if (off.length) report.failures.push(`${p} @${w}px: overflows with Safari-width text (${off.join(', ')})`);
    }
    await sp.close();
  }

  // 3. Mobile menu must actually be visible when opened (catches containing-block bugs)
  for (const w of WIDTHS.filter((x) => x < 960)) {
    const mp = await browser.newPage({ viewport: { width: w, height: 844 } });
    await mp.goto(BASE + '/', { waitUntil: 'networkidle' });
    for (const y of [0, 1200]) {
      await mp.evaluate((yy) => window.scrollTo(0, yy), y);
      await mp.click('.hdr__toggle');
      await mp.waitForTimeout(250);
      const box = await mp.evaluate(() => {
        const m = document.getElementById('menu'); const h = document.querySelector('header.hdr');
        const r = m.getBoundingClientRect();
        return { h: r.height, top: r.top, hdrBottom: h.getBoundingClientRect().bottom, links: m.querySelectorAll('a').length };
      });
      if (box.h < 300 || box.top < box.hdrBottom - 1) report.failures.push(`mobile menu not usable @${w}px scroll ${y}: ${JSON.stringify(box)}`);
      await mp.click('.hdr__toggle');
    }
    await mp.close();
  }

  // 4. Deliberate 404 probe
  const probe = await browser.newPage();
  const pr = await probe.goto(BASE + '/__not-a-page', { waitUntil: 'networkidle' });
  report.notFoundProbe = { status: pr.status(), title: await probe.title() };
  await browser.close();

  for (const b of report.links.internalBroken) report.failures.push(`broken internal link target ${b.path} (${b.status})`);
  for (const t of report.links.contact) if (!/^(tel:\+1\d{10}|sms:\+1\d{10}|mailto:[^@\s]+@[^@\s]+)/.test(t)) report.failures.push(`malformed contact link ${t}`);
  report.links.external = [...report.links.external];
  report.links.contact = [...report.links.contact];

  console.log(`Pages: ${Object.keys(report.pages).join(' ')}`);
  console.log(`Widths: ${WIDTHS.join(', ')}`);
  console.log(`404 probe: ${report.notFoundProbe.status} "${report.notFoundProbe.title}"`);
  console.log(`External links (not fetched): ${report.links.external.length}; contact links: ${report.links.contact.join(' ')}`);
  console.log(`\nFAILURES (${report.failures.length})`); report.failures.forEach((f) => console.log('  ✗ ' + f));
  const uniqWarn = [...new Set(report.warnings)];
  console.log(`\nWARNINGS (${uniqWarn.length})`); uniqWarn.forEach((f) => console.log('  ! ' + f));
  if (JSON_OUT) require('fs').writeFileSync(JSON_OUT, JSON.stringify(report, null, 2));
  process.exit(report.failures.length ? 1 : 0);
})();
