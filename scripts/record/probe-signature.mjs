import { chromium } from './pw.mjs';
const browser = await chromium.launch({ channel: 'chrome', headless: false });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const seen = [];
page.on('request', (r) => {
  const u = r.url();
  if (/_next|\.(png|svg|woff2?|css|ico|jpg|webp)(\?|$)/.test(u) || u.startsWith('data:')) return;
  if (u.includes('localhost:3000')) return;
  seen.push(`${r.method()} ${u.slice(0, 140)}`);
});
await page.goto('http://localhost:3000/signature/doc-signature', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(18000);
console.log('URL', page.url());
console.log('TITLE', await page.title());
await page.screenshot({ path: new URL('../../raw-video/probe-step1.png', import.meta.url).pathname });
console.log([...new Set(seen)].join('\n'));
await browser.close();
