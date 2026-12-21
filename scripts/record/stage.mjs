// Shared staging for demo recordings: a context with an on-screen cursor, no dev overlays,
// eased mouse movement, and timestamps so the page-load lead-in can be trimmed afterwards.
import { chromium } from './pw.mjs';
import { mkdirSync } from 'node:fs';
import { raw } from './mocks.mjs';

const CURSOR_SCRIPT = `
(() => {
  const css = document.createElement('style');
  css.textContent = \`
    nextjs-portal, #__next-build-watcher { display: none !important; }
    #__demo_cursor { position: fixed; left: 0; top: 0; width: 26px; height: 26px; z-index: 2147483647; pointer-events: none;
      transform: translate(-60px,-60px); filter: drop-shadow(0 1px 1.5px rgba(0,0,0,.45)); }
    .__demo_ring { position: fixed; z-index: 2147483646; pointer-events: none; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%;
      border: 2px solid rgba(20,80,230,.9); animation: __ring .55s ease-out forwards; }
    @keyframes __ring { to { transform: scale(3.2); opacity: 0; } }\`;
  const setup = () => {
    if (document.getElementById('__demo_cursor')) return;
    document.head.appendChild(css);
    const c = document.createElement('div'); c.id = '__demo_cursor';
    c.innerHTML = '<svg viewBox="0 0 26 26" width="26" height="26"><path d="M4 2.5v18l4.6-4.3 3.1 7.2 3-1.3-3.1-7.1H18z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    document.documentElement.appendChild(c);
    addEventListener('mousemove', (e) => { c.style.transform = 'translate(' + (e.clientX - 4) + 'px,' + (e.clientY - 2.5) + 'px)'; }, true);
    addEventListener('mousedown', (e) => { const r = document.createElement('div'); r.className = '__demo_ring'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; document.documentElement.appendChild(r); setTimeout(() => r.remove(), 600); }, true);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
})();`;

// `locale` ('en' | 'es') selects the app's UI language before any page loads: the Next app reads the
// NEXT_LOCALE cookie (next-intl) and the legacy translator reads localStorage 'lang'. Omit it to leave the app's default.
const BROWSER_LOCALE = { en: 'en-US', es: 'es-ES' };
// `textPatches`: [{ selector, map: { 'Name': 'Nombre' } }] rewrites exact visible strings the app hardcodes in one
// language (column headers etc.), so a localized clip has no leftovers. Only text nodes are touched.
const patchScript = (patches) => `(() => {
  const patches = ${JSON.stringify(patches)};
  const run = () => {
    for (const { selector, map } of patches) {
      for (const el of document.querySelectorAll(selector)) {
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let n = w.nextNode(); n; n = w.nextNode()) {
          const to = map[n.nodeValue.trim()];
          if (to !== undefined) n.nodeValue = to;
        }
      }
    }
  };
  const start = () => { run(); new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true, characterData: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();`;

export async function openStage({ record = false, name = 'demo', width = 1440, height = 900, locale, appOrigin = 'http://localhost:3000', textPatches = [] } = {}) {
  const browser = await chromium.launch({ channel: 'chrome', headless: false });
  const dir = raw(`video-${name}`);
  if (record) mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    ...(locale ? { locale: BROWSER_LOCALE[locale] } : {}),
    ...(record ? { recordVideo: { dir, size: { width, height } } } : {}),
  });
  if (locale) {
    await ctx.addCookies([{ name: 'NEXT_LOCALE', value: locale, url: appOrigin }]);
    await ctx.addInitScript(`try { localStorage.setItem('lang', ${JSON.stringify(locale)}); } catch {}`);
  }
  await ctx.addInitScript(CURSOR_SCRIPT);
  if (textPatches.length) await ctx.addInitScript(patchScript(textPatches));
  const t0 = Date.now(); // video clock starts when the first page is created
  return { browser, ctx, dir, t0 };
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export function mover(page) {
  const pos = { x: 700, y: 450 };
  const glide = async (x, y, ms = 650) => {
    const n = Math.max(10, Math.round(ms / 16));
    const from = { ...pos };
    for (let i = 1; i <= n; i++) {
      const t = ease(i / n);
      await page.mouse.move(from.x + (x - from.x) * t, from.y + (y - from.y) * t);
      await page.waitForTimeout(ms / n);
    }
    pos.x = x; pos.y = y;
  };
  const center = async (locator) => { const b = await locator.boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
  const clickOn = async (locator, ms = 650) => { await locator.scrollIntoViewIfNeeded(); const c = await center(locator); await glide(c.x, c.y, ms); await page.waitForTimeout(120); await page.mouse.down(); await page.waitForTimeout(70); await page.mouse.up(); await page.waitForTimeout(160); };
  const clickAt = async (x, y, ms = 650) => { await glide(x, y, ms); await page.waitForTimeout(120); await page.mouse.down(); await page.waitForTimeout(70); await page.mouse.up(); await page.waitForTimeout(160); };
  return { glide, clickOn, clickAt, pos };
}

export async function hideChatLauncher(page) {
  await page.evaluate(() => {
    let el = document.elementFromPoint(innerWidth - 48, innerHeight - 168);
    while (el && el !== document.body) { if (getComputedStyle(el).position === 'fixed') { el.style.display = 'none'; return; } el = el.parentElement; }
  });
}
