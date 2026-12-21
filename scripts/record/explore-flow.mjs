import { chromium } from './pw.mjs';
import { installSignatureMocks, raw } from './mocks.mjs';
const browser = await chromium.launch({ channel: 'chrome', headless: false });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const writes = [];
await installSignatureMocks(ctx, writes);
const page = await ctx.newPage();
await page.goto('http://localhost:3000/signature/doc-signature', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(14000);
await page.getByRole('button', { name: 'Ahora no' }).click({ timeout: 3000 }).catch(() => {});
await page.setInputFiles('input[type=file]', raw('services-agreement.pdf'));
await page.waitForTimeout(1500);
await page.getByRole('button', { name: /Agregar/ }).first().click();
await page.waitForTimeout(1500);
for (const [q, name] of [['d', 'Dana Whitaker'], ['j', 'Jonas Alder']]) {
  await page.getByText('CONTACTOS EXTERNOS').locator('xpath=following::input[1]').click();
  await page.keyboard.type(q, { delay: 100 });
  await page.waitForTimeout(1000);
  await page.getByText(name).first().click();
  await page.waitForTimeout(600);
}
await page.getByRole('button', { name: 'Asignar' }).click();
await page.waitForTimeout(1200);
await page.getByRole('button', { name: 'Siguiente' }).click();
await page.waitForTimeout(6000);
await page.screenshot({ path: raw('f4-step2.png') });
const fixedInfo = await page.evaluate(() => { let el = document.elementFromPoint(1392, 732); const out = []; while (el && el !== document.body) { const cs = getComputedStyle(el); if (cs.position === 'fixed') out.push(`${el.tagName}#${el.id}.${String(el.className).slice(0,60)}`); el = el.parentElement; } return out; });
console.log('fixed ancestors:', fixedInfo);
await page.mouse.move(700, 500);
await page.mouse.wheel(0, 1500);
await page.waitForTimeout(1500);
await page.screenshot({ path: raw('f5-scrolled.png') });

await browser.close();
