import { chromium } from './pw.mjs';
import { shape } from './shape.mjs';
const BLOCK = /googletagmanager|facebook|tiktok|linkedin|cookieyes|vercel-scripts|maps\.googleapis|ringover|pusher|unlayer|accounts\.google|licdn|doubleclick|google-analytics/;
const browser = await chromium.launch({ channel: 'chrome', headless: false });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const log = [];
page.on('response', async (res) => {
  const u = res.url();
  if (!u.includes('staging-api.clientify.com')) return;
  const req = res.request();
  if (req.method() === 'GET' && !/me\/|usersettings|customtitles|social\/profiles|intercom|permissions-profiles|inbox\/api\/settings|voip/.test(u)) {
    let s = '';
    try { s = JSON.stringify(shape(await res.json())).slice(0, 700); } catch { s = '(non-json)'; }
    log.push(`${req.method()} ${res.status()} ${u.replace('https://staging-api.clientify.com', '').slice(0, 150)}\n   ${s}`);
  } else if (req.method() !== 'GET') {
    log.push(`${req.method()} ${res.status()} ${u.replace('https://staging-api.clientify.com', '').slice(0, 150)}`);
  }
});
await page.goto('http://localhost:3000/signature/doc-signature', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(14000);
await page.setInputFiles('input[type=file]', new URL('../../raw-video/services-agreement.pdf', import.meta.url).pathname);
await page.waitForTimeout(2000);
await page.getByRole('button', { name: /Agregar/ }).first().click();
await page.waitForTimeout(1500);
log.push('--- typing in internal users');
const boxes = page.locator('input[type=text], input:not([type])');
const n = await boxes.count();
log.push(`inputs visible: ${n}`);
await page.getByText('USUARIOS INTERNOS').locator('xpath=following::input[1]').click();
await page.keyboard.type('a', { delay: 120 });
await page.waitForTimeout(2500);
await page.screenshot({ path: new URL('../../raw-video/ex-internal.png', import.meta.url).pathname });
await page.keyboard.press('Escape');
log.push('--- typing in external contacts');
await page.getByText('CONTACTOS EXTERNOS').locator('xpath=following::input[1]').click();
await page.keyboard.type('a', { delay: 120 });
await page.waitForTimeout(2500);
await page.screenshot({ path: new URL('../../raw-video/ex-external.png', import.meta.url).pathname });
console.log(log.join('\n'));
await browser.close();
