import { chromium } from './pw.mjs';
const browser = await chromium.launch({ channel: 'chrome', headless: false });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const out = {};
page.on('response', async (res) => {
  const u = res.url();
  try {
    if (/\/api\/contacts\/\?fields/.test(u) && !out.contacts) {
      const j = await res.json(); const r = j.results[0];
      out.contacts = { top: Object.keys(r), emails0: r.emails?.[0] ? Object.keys(r.emails[0]) : null, companyType: typeof r.company, company: r.company && typeof r.company === 'object' ? Object.keys(r.company) : r.company === null ? null : typeof r.company, url: u.split('?')[1].slice(0, 400) };
    }
    if (/\/api\/core\/users\/\?fields/.test(u) && !out.users) {
      const j = await res.json(); const r = j.results[0];
      out.users = { positionType: typeof r.position, pictureType: typeof r.picture, whatsappType: typeof r.whatsapp_number, url: u.split('?')[1].slice(0, 500) };
    }
  } catch {}
});
await page.goto('http://localhost:3000/signature/doc-signature', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(14000);
await page.setInputFiles('input[type=file]', new URL('../../raw-video/services-agreement.pdf', import.meta.url).pathname);
await page.waitForTimeout(1500);
await page.getByRole('button', { name: /Agregar/ }).first().click();
await page.waitForTimeout(2000);
await page.getByText('CONTACTOS EXTERNOS').locator('xpath=following::input[1]').click();
await page.keyboard.type('a', { delay: 100 });
await page.waitForTimeout(2500);
console.log(JSON.stringify(out, null, 1));
await browser.close();
