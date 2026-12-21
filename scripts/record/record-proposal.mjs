import { openStage, mover } from './stage.mjs';
import { installBuilderMocks, proposalDoc, API_HOST, LOCALE } from './builder-mocks.mjs';
import { raw } from './mocks.mjs';
import { writeFileSync } from 'node:fs';

const RECORD = process.env.RECORD === '1';
const SHOTS = process.env.SHOTS === '1';
// Visible UI strings the script clicks on, per language (the builder UI follows the user config the mocks return).
const UI = {
  en: { addSection: 'Add section', cover: 'Cover', editTitle: 'Edit title', title: 'Fleet dashboard redesign', save: 'Save', productsTable: 'Products table', editProducts: 'Edit products', addProductLink: '+ Add product', addProduct: 'Add product', addDiscount: '+ add discount', percentage: 'Percentage (%)', addTax: '+ add tax' },
  es: { addSection: 'Añadir sección', cover: 'Portada', editTitle: 'Editar título', title: 'Rediseño del panel de flota', save: 'Guardar', productsTable: 'Tabla de productos', editProducts: 'Editar productos', addProductLink: '+ Añadir producto', addProduct: 'Añadir producto', addDiscount: '+ añadir descuento', percentage: 'Porcentaje (%)', addTax: '+ añadir impuesto' },
}[LOCALE];
const { browser, ctx, dir, t0 } = await openStage({ record: RECORD, name: LOCALE === 'es' ? 'proposals-es' : 'proposals' });
const writes = [], unknown = [];
await installBuilderMocks(ctx, { writes, unknown, specific: async (route, u) => {
  if (u.hostname === API_HOST && u.pathname.includes('/proposal/getProposal/')) {
    await route.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'content-type': 'application/json' }, body: JSON.stringify({ message: 'ok', data: proposalDoc([]) }) });
    return true;
  }
  return false;
} });
const page = await ctx.newPage();
const { glide, clickOn, clickAt } = mover(page);
const shot = (n) => SHOTS && page.screenshot({ path: raw(`prop${LOCALE === 'es' ? '-es' : ''}-${n}.png`) });

await page.goto('http://localhost:5173/proposal-builder/demo-1', { waitUntil: 'networkidle' });
await page.addStyleTag({ content: '.tsqd-parent-container, .tsqd-open-btn-container, [aria-label*="React Query"] { display: none !important; }' });
await page.waitForTimeout(1500);
await page.mouse.move(1000, 260);
await page.waitForTimeout(400);
const cut = (Date.now() - t0) / 1000;
await shot('01-empty');

// 1. Add a cover from the section catalogue
await clickOn(page.getByText(UI.addSection).first(), 800);
await page.waitForTimeout(900);
await shot('02-catalog');
await clickOn(page.getByText(UI.cover, { exact: true }).first(), 700);
await page.waitForTimeout(1300);

// 2. Edit the title in the text drawer
await glide(690, 345, 600);
await page.waitForTimeout(350);
await clickOn(page.getByText(UI.editTitle), 450);
await page.waitForTimeout(1400);
await shot('03-edit-title');
await clickAt(1180, 130, 500);
await page.keyboard.press('Meta+A');
await page.keyboard.type(UI.title, { delay: 55 });
await page.waitForTimeout(500);
await shot('04-typed');
await clickOn(page.getByRole('button', { name: UI.save }).last(), 600);
await page.waitForTimeout(900);
await shot('05-title-saved');

// 3. Add a products table below the cover
await glide(720, 450, 500);
await page.waitForTimeout(400);
await clickOn(page.getByText(UI.addSection).last(), 600);
await page.waitForTimeout(800);
await clickOn(page.getByText(UI.productsTable, { exact: true }).first(), 650);
await page.waitForTimeout(1200);
for (let i = 0; i < 9; i++) { await page.mouse.wheel(0, 60); await page.waitForTimeout(35); }
await page.waitForTimeout(500);
await shot('06-table-empty');
await clickOn(page.getByText(UI.editProducts), 650);
await page.waitForTimeout(1000);
await clickOn(page.getByText(UI.addProductLink), 550);
await page.waitForTimeout(1000);
await clickOn(page.locator('input[type=checkbox]').nth(0), 400);
await clickOn(page.locator('input[type=checkbox]').nth(1), 400);
await shot('07-picked');
await clickOn(page.getByRole('button', { name: UI.addProduct }).last(), 500);
await page.waitForTimeout(1000);
await shot('08-rows');

// quantity, discount, tax: the totals recompute as each change lands
await clickAt(594, 478, 600);
await page.keyboard.press('Meta+A');
await page.keyboard.type('2', { delay: 80 });
await page.keyboard.press('Enter');
await page.waitForTimeout(800);
await clickOn(page.getByText(UI.addDiscount).nth(1), 500);
await page.waitForTimeout(500);
await clickOn(page.getByText(UI.percentage), 400);
await clickAt(1095, 539, 400);
await page.keyboard.press('Meta+A');
await page.keyboard.type('10', { delay: 110 });
await shot('09-discount');
await clickAt(1095, 574, 450);
await page.waitForTimeout(800);
await clickOn(page.getByText(UI.addTax).first(), 500);
await page.waitForTimeout(500);
await clickAt(1208, 340, 450);
await page.waitForTimeout(700);
await clickAt(900, 120, 400); // click away to close the tax popover
await page.waitForTimeout(500);
await shot('10-tax');
await clickAt(1207, 862, 700);
await page.waitForTimeout(1200);
for (let i = 0; i < 9; i++) { await page.mouse.wheel(0, 80); await page.waitForTimeout(40); }
await page.waitForTimeout(900);
await shot('11-table');
await page.waitForTimeout(1400);
await clickAt(1386, 60, 600); // dismiss the unsaved-changes toast
await page.waitForTimeout(1500);
console.log('writes:', writes, 'unknown GET:', [...new Set(unknown)]);
if (RECORD) { const v = page.video(); await ctx.close(); const path = await v.path(); writeFileSync(`${dir}/meta.json`, JSON.stringify({ cut, path })); console.log('video', path, 'cut', cut); }
await browser.close();
