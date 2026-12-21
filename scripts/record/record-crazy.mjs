// Screen captures of the PUBLIC marketing site https://crazyimagine.com (home page only, read-only browsing:
// no forms, no logins, no contact buttons). One run records one or more "parts" in one language:
//   LOCALE=en|es   PART=tour|services-menu|service-cards|all (default all)   RECORD=1 to write video   SHOT_DIR=<dir> to save frames
//   tour           ~25 s walk through the home page: nav hover, glass menu, header over content, service cards
//   services-menu  loop: nav underline + the glass "Services" mega menu opening and closing
//   service-cards  loop: the three service cards filling dark on hover
// The home page also lists client projects (names and logos in the "Companies that scale with us" grid). Those
// are never recorded legibly: the tour ends the scroll above the grid and cuts past it, and the loops start below it.
import { openStage, mover } from './stage.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';

const LOCALE = process.env.LOCALE === 'es' ? 'es' : 'en';
const RECORD = process.env.RECORD === '1';
const SHOT_DIR = process.env.SHOT_DIR;
const PART = process.env.PART || 'all';
const ORIGIN = 'https://crazyimagine.com';
const URL = LOCALE === 'es' ? `${ORIGIN}/es/` : `${ORIGIN}/`;
// Scroll offsets measured on the live page (identical in both languages): the client grid ends at y=2111, the
// service cards start at y=2271. 2105 keeps every client logo above the viewport, with the cards in view.
const CARDS_SCROLL = 2105;
// Scrolling to 190 shows the section title but keeps the first client card below the fold (it starts at y=1105,
// and its first legible text sits ~75 px lower).
const TITLE_SCROLL = 190;

const wait = (page, ms) => page.waitForTimeout(ms);
let shotN = 0;
const shot = async (page, tag) => { if (SHOT_DIR) { mkdirSync(SHOT_DIR, { recursive: true }); await page.screenshot({ path: `${SHOT_DIR}/crazy-${LOCALE}-${tag}-${String(++shotN).padStart(2, '0')}.png` }); } };

// Cookie/consent UI: none exists on the site today, but if one ever appears, pick the least invasive option.
async function dismissConsent(page) {
  const found = await page.evaluate(() => {
    const re = /^(reject( all)?|decline|necessary only|only necessary|rechazar( todas?)?|solo necesarias?|solo las necesarias)$/i;
    const btn = [...document.querySelectorAll('button, a, [role=button]')].find((b) => b.offsetWidth > 0 && re.test(b.innerText.trim()));
    if (btn) { btn.click(); return btn.innerText.trim(); }
    const banner = document.querySelector('[id*=cookie i], [class*=cookie i], [id*=consent i], [class*=consent i]');
    return banner && banner.offsetWidth > 0 ? 'banner-without-reject-button' : null;
  });
  if (found) console.log('consent UI:', found);
  return found;
}

// Wait until the page is really painted: fonts, hero image, header. A half-loaded first frame is a failed clip.
async function openHome(page) {
  await page.goto(URL, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => {
    const imgs = [...document.querySelectorAll('section img')].filter((i) => i.getBoundingClientRect().top < innerHeight);
    return imgs.length > 0 && imgs.every((i) => i.complete && i.naturalWidth > 0);
  }, null, { timeout: 30000 });
  await wait(page, 2500);
  await dismissConsent(page);
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await wait(page, 600);
}

const setCursor = (page, show) => page.evaluate((v) => {
  const c = document.getElementById('__demo_cursor');
  if (!c) return;
  c.style.transition = 'opacity .25s';
  c.style.opacity = v ? '1' : '0';
}, show);

// rAF-driven eased scroll: frame-accurate, unlike wheel events whose smoothing depends on the OS.
const smoothScroll = (page, to, ms) => page.evaluate(([to, ms]) => new Promise((res) => {
  const from = scrollY, t0 = performance.now();
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const step = (now) => {
    const t = Math.min(1, (now - t0) / ms);
    scrollTo({ top: from + (to - from) * ease(t), behavior: 'instant' });
    if (t < 1) requestAnimationFrame(step); else res();
  };
  requestAnimationFrame(step);
}), [to, ms]);

const jumpTo = async (page, y) => { await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y); };
const center = async (loc) => { const b = await loc.boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };

async function withStage(name, body) {
  const { browser, ctx, dir, t0 } = await openStage({ record: RECORD, name: `${name}-${LOCALE}`, locale: LOCALE, appOrigin: ORIGIN });
  const page = await ctx.newPage();
  const m = mover(page);
  const teleport = async (x, y) => { await page.mouse.move(x, y); m.pos.x = x; m.pos.y = y; };
  await openHome(page);
  const ctl = { page, ...m, teleport, markStart: null };
  let cut = 0;
  ctl.markStart = () => { cut = (Date.now() - t0) / 1000; };
  await body(ctl);
  await wait(page, 300);
  if (RECORD) {
    const v = page.video(); await ctx.close(); const path = await v.path();
    writeFileSync(`${dir}/meta.json`, JSON.stringify({ cut, path }));
    console.log(`video ${name}-${LOCALE}`, path, 'cut', cut.toFixed(2));
  }
  await browser.close();
}

// The Services mega menu: hover over a nav item draws a green underline, a click opens the glass panel.
async function menuSequence({ page, glide, clickAt }, { items, firstHover = [] }) {
  for (const label of firstHover) {
    const b = await page.locator('#sticky-header > header ul a:visible', { hasText: label }).first().boundingBox();
    await glide(b.x + b.width / 2, b.y + b.height / 2, 800);
    await wait(page, 550);
  }
  const svc = await center(page.locator('#menu-button'));
  await glide(svc.x, svc.y, 700);
  await wait(page, 500);
  await clickAt(svc.x, svc.y, 120);
  await wait(page, 1000);
  await shot(page, 'menu-open');
  for (const i of items) {
    const b = await page.locator('#sub-menu a').nth(i).boundingBox();
    await glide(b.x + 70, b.y + 18, 700);
    await wait(page, 560);
  }
  await shot(page, 'menu-hover');
  await glide(900, 745, 700);
  await clickAt(900, 745, 120);
  await wait(page, 700);
}

async function cardsSequence({ page, glide }) {
  const cards = page.locator('.service-card');
  for (let i = 0; i < 3; i++) {
    const b = await cards.nth(i).boundingBox();
    await glide(b.x + b.width / 2 - 30, b.y + b.height / 2, i === 0 ? 900 : 750);
    await wait(page, 1000);
    if (i === 1) await shot(page, 'cards-hover');
  }
}

const PARTS = {
  tour: (ctl) => withStage('crazy', async (c) => {
    const { page, teleport, glide, clickAt } = c;
    await teleport(1000, 740);
    await setCursor(page, false);
    await wait(page, 400);
    c.markStart();
    await shot(page, 'tour-start');
    await wait(page, 1300); // hero at rest
    await setCursor(page, true);
    await menuSequence(c, { items: [0, 2, 6], firstHover: LOCALE === 'es' ? ['Proyectos', 'Sobre nosotros'] : ['Projects', 'About'] });
    await glide(1395, 450, 700);
    await setCursor(page, false);
    await wait(page, 300);
    // Header turns to a translucent glass as soon as the page scrolls; the section title rises into view.
    await smoothScroll(page, TITLE_SCROLL, 1700);
    await shot(page, 'tour-title');
    await wait(page, 600);
    // Cut past the client grid (instant jump, no intermediate frames).
    await jumpTo(page, CARDS_SCROLL);
    await wait(page, 1000);
    await shot(page, 'tour-cards-rest');
    await teleport(60, 560);
    await setCursor(page, true);
    await wait(page, 300);
    await cardsSequence(c);
    await glide(1395, 560, 800);
    await setCursor(page, false);
    await wait(page, 1500);
    await shot(page, 'tour-end');
  }),
  'services-menu': () => withStage('crazy-services-menu', async (c) => {
    const { page, teleport } = c;
    await teleport(1000, 740);
    await setCursor(page, false);
    await wait(page, 400);
    c.markStart();
    await wait(page, 500);
    await setCursor(page, true);
    await menuSequence(c, { items: [0, 2, 6] });
    await c.glide(1395, 450, 600);
    await setCursor(page, false);
    await wait(page, 600);
    await shot(page, 'menu-end');
  }),
  'service-cards': () => withStage('crazy-service-cards', async (c) => {
    const { page, teleport } = c;
    await jumpTo(page, CARDS_SCROLL);
    await wait(page, 1200);
    await setCursor(page, false);
    await teleport(1395, 560);
    c.markStart();
    await wait(page, 600);
    await teleport(60, 560);
    await setCursor(page, true);
    await wait(page, 300);
    await cardsSequence(c);
    await c.glide(1395, 560, 800);
    await setCursor(page, false);
    await wait(page, 700);
    await shot(page, 'cards-end');
  }),
};

for (const part of Object.keys(PARTS)) {
  if (PART !== 'all' && PART !== part) continue;
  await PARTS[part]();
}
