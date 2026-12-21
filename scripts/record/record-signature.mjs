import { openStage, mover, hideChatLauncher } from './stage.mjs';
import { installSignatureMocks, CONTRACTS, raw } from './mocks.mjs';
import { readFileSync, writeFileSync } from 'node:fs';

// LOCALE=en|es picks the app UI language AND the sample contract (default en).
// RECORD=1 records video into raw-video/video-signature-<locale>; SHOTS=1 also dumps step screenshots.
const LOCALE = process.env.LOCALE ?? 'en';
if (!CONTRACTS[LOCALE]) throw new Error(`LOCALE must be en or es, got "${LOCALE}"`);
const RECORD = process.env.RECORD === '1';
const SHOTS = process.env.SHOTS === '1';

// Visible UI labels of the e-signature module, exactly as the app renders them in each language.
const UI = {
  en: { notNow: 'Not now', addSigner: /Add/, externalContacts: 'External contacts', assign: 'Assign', next: 'Next', signatures: 'Signatures' },
  es: { notNow: 'Ahora no', addSigner: /Agregar/, externalContacts: 'Contactos externos', assign: 'Asignar', next: 'Siguiente', signatures: 'Firmas' },
}[LOCALE];
const contract = CONTRACTS[LOCALE];

// The signer table in step 1 has hardcoded English column headers in the app; the Spanish clip shows them translated.
const textPatches = LOCALE === 'es' ? [{ selector: '.MuiDataGrid-columnHeaderTitle', map: { Name: 'Nombre', Type: 'Tipo' } }] : [];
const { browser, ctx, dir, t0 } = await openStage({ record: RECORD, name: `signature-${LOCALE}`, locale: LOCALE, textPatches });
const writes = [];
await installSignatureMocks(ctx, writes, { locale: LOCALE });
const page = await ctx.newPage();
const { glide, clickOn, clickAt } = mover(page);
const shot = (n) => SHOTS && page.screenshot({ path: raw(`sig-${LOCALE}-${n}.png`) });

await page.goto('http://localhost:3000/signature/doc-signature', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(14000);
await page.getByRole('button', { name: UI.notNow }).click({ timeout: 3000 }).catch(() => {});
await hideChatLauncher(page);
await page.mouse.move(980, 300);
await page.waitForTimeout(900); // let the click ring of the dismiss fade out before the clip starts
const cut = (Date.now() - t0) / 1000; // everything before this is page-load lead-in
await shot('01-start');

// Step 1: document and signers
await glide(713, 381, 700);
await page.setInputFiles('input[type=file]', { name: contract.shownName, mimeType: 'application/pdf', buffer: readFileSync(raw(contract.file)) });
await page.waitForTimeout(900);
await shot('02-file');
await clickOn(page.getByRole('button', { name: UI.addSigner }).first(), 700);
await page.waitForTimeout(700);
const ext = page.getByText(UI.externalContacts).locator('xpath=following::input[1]');
await clickOn(ext, 450);
await page.keyboard.type('d', { delay: 140 });
await page.waitForTimeout(500);
await clickOn(page.getByText('Dana Whitaker').first(), 450);
await clickOn(ext, 400);
await page.keyboard.type('j', { delay: 140 });
await page.waitForTimeout(500);
await clickOn(page.getByText('Jonas Alder').first(), 450);
await shot('03-signers');
await clickOn(page.getByRole('button', { name: UI.assign }), 500);
await page.waitForTimeout(500);
await clickOn(page.getByRole('button', { name: UI.next }), 600);
await page.waitForTimeout(2000);
await shot('04-editor');

// Step 2: place the signature boxes at the foot of page 2
await page.mouse.move(700, 500);
for (let i = 0; i < 15; i++) { await page.mouse.wheel(0, 100); await page.waitForTimeout(38); }
await page.waitForTimeout(500);
await shot('05-scrolled');
await clickAt(345, 500, 700);
await page.waitForTimeout(700);
await shot('06-modal1');
await clickOn(page.getByText(UI.signatures, { exact: true }), 500);
await page.waitForTimeout(900);
await shot('07-box1');

await clickAt(775, 500, 700);
await page.waitForTimeout(700);
await shot('08-modal2');
await clickOn(page.getByRole('combobox').last(), 450);
await page.waitForTimeout(500);
await shot('08b-select');
await clickOn(page.getByRole('option', { name: /Jonas Alder/ }).or(page.getByText('Jonas Alder', { exact: true })).first(), 450);
await page.waitForTimeout(400);
await clickOn(page.getByText(UI.signatures, { exact: true }), 450);
await page.waitForTimeout(900);
await shot('09-box2');
// Move the first box onto its line, then resize the second one.
await glide(420, 555, 500);
await page.mouse.down();
await glide(420, 580, 500);
await page.mouse.up();
await page.waitForTimeout(300);
await glide(911, 615, 600);
await page.mouse.down();
await glide(944, 638, 450);
await page.mouse.up();
await page.waitForTimeout(500);
await glide(700, 700, 500);
await shot('10-final');
await page.waitForTimeout(2400); // hold the finished state: the poster is taken from the last second of the clip
console.log('writes:', writes);
if (RECORD) { const v = page.video(); await ctx.close(); const path = await v.path(); writeFileSync(`${dir}/meta.json`, JSON.stringify({ cut, path })); console.log('video', path, 'cut', cut); }
await browser.close();
