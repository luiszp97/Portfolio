import { openStage, mover } from './stage.mjs';
import { installBuilderMocks, LOCALE } from './builder-mocks.mjs';
import { installFakeSocket } from './email-mocks.mjs';
import { landingToolsHandler } from './landings-mocks.mjs';
import { raw } from './mocks.mjs';
import { writeFileSync } from 'node:fs';

const RECORD = process.env.RECORD === '1';
const SHOTS = process.env.SHOTS === '1';
// Typed text and visible UI strings per language (LOCALE=en|es). The app UI follows ?lang=.
const UI = {
  en: { prompt: 'A landing page for weekend pottery workshops for beginners. Warm, hand-made feel, one button to reserve.', ready: 'Your landing page is ready', buttonLabel: 'Book my weekend', save: 'Save', editPrompt: 'Make the headline more direct for beginners and add a short FAQ.', apply: 'Apply changes', replied: /I made the headline more direct/ },
  es: { prompt: 'Una landing para talleres de cerámica de fin de semana para principiantes. Aire cálido y artesanal, con un botón para reservar.', ready: 'Tu landing está lista', buttonLabel: 'Reservar mi fin de semana', save: 'Guardar', editPrompt: 'Haz el titular más directo para principiantes y añade unas preguntas frecuentes breves.', apply: 'Aplicar cambios', replied: /Dejé el titular más directo/ },
}[LOCALE];
const { browser, ctx, dir, t0 } = await openStage({ record: RECORD, name: LOCALE === 'es' ? 'landings-es' : 'landings' });
const writes = [], unknown = [], log = [];
const sock = await installFakeSocket(ctx);
await installBuilderMocks(ctx, { writes, unknown, specific: landingToolsHandler({ emit: sock.emit, log }) });
const page = await ctx.newPage();
const { glide, clickOn, clickAt } = mover(page);
const shot = (n) => SHOTS && page.screenshot({ path: raw(`land${LOCALE === 'es' ? '-es' : ''}-${n}.png`) });
const scrollPreview = async (dy, steps = 12) => { for (let i = 0; i < steps; i++) { await page.mouse.wheel(0, dy / steps); await page.waitForTimeout(34); } };

await page.goto(`http://localhost:5173/landings-ia?lang=${LOCALE}`, { waitUntil: 'networkidle' });
await page.addStyleTag({ content: '.tsqd-parent-container, .tsqd-open-btn-container, [aria-label*="React Query"] { display: none !important; }' });
await page.waitForTimeout(1500);
await page.mouse.move(900, 300);
await page.waitForTimeout(400);
const cut = (Date.now() - t0) / 1000;
await shot('01-empty');

// 1. Describe the page and generate it
await clickAt(170, 400, 800);
await page.keyboard.type(UI.prompt, { delay: 24 });
await page.waitForTimeout(500);
await shot('02-prompt');
await clickOn(page.locator('button.lp-generate'), 550);
await page.waitForTimeout(2000);
await shot('03-loading');
await page.getByText(UI.ready).waitFor({ timeout: 20000 });
await page.waitForTimeout(1300);
await shot('04-ready');

// 2. Look through the sections, then edit the hero button on the canvas
await glide(900, 450, 500);
await scrollPreview(520);
await page.waitForTimeout(700);
await scrollPreview(-520);
await page.waitForTimeout(500);
await glide(504, 452, 700);
await page.waitForTimeout(500);
await shot('05-hover-button');
await clickAt(504, 452, 300);
await page.waitForTimeout(1000);
await shot('06-drawer');
await clickAt(1200, 118, 500);
await page.keyboard.press('Meta+A');
await page.keyboard.type(UI.buttonLabel, { delay: 60 });
await page.waitForTimeout(600);
await clickOn(page.getByRole('button', { name: UI.save }).last(), 500);
await page.waitForTimeout(1100);
await shot('07-button-saved');

// 3. Ask for a change in the chat
await clickAt(170, 650, 700);
await page.keyboard.type(UI.editPrompt, { delay: 26 });
await page.waitForTimeout(400);
await clickOn(page.getByRole('button', { name: UI.apply }), 500);
await page.waitForTimeout(1300);
await shot('08-editing');
await page.getByText(UI.replied).waitFor({ timeout: 20000 });
await page.waitForTimeout(1200);
await shot('09-edited');
await glide(900, 450, 500);
await scrollPreview(1250, 24);
await page.waitForTimeout(1500);
await shot('10-faq');
await page.waitForTimeout(600);
console.log(log, 'writes:', writes, 'unknown GET:', [...new Set(unknown)]);
if (RECORD) { const v = page.video(); await ctx.close(); const path = await v.path(); writeFileSync(`${dir}/meta.json`, JSON.stringify({ cut, path })); console.log('video', path, 'cut', cut); }
await browser.close();
