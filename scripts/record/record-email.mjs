import { openStage, mover } from './stage.mjs';
import { installBuilderMocks, LOCALE } from './builder-mocks.mjs';
import { installFakeSocket, newsletterHandler } from './email-mocks.mjs';
import { raw } from './mocks.mjs';
import { writeFileSync } from 'node:fs';

const RECORD = process.env.RECORD === '1';
const SHOTS = process.env.SHOTS === '1';
// Typed text and visible UI strings per language (LOCALE=en|es). The app UI follows ?lang=.
const UI = {
  en: { prompt: 'Newsletter announcing scheduled fleet reports to my customers. Friendly tone, one clear button.', generate: 'Generate email', ready: 'Your email is ready', buttonLabel: 'Set up a report', save: 'Save', editPrompt: 'Shorter headline, friendlier intro, and a short section on who it is for.', apply: 'Apply changes', replied: /I shortened the headline/, buttonAt: [675, 425] },
  es: { prompt: 'Newsletter para anunciar a mis clientes los informes de flota programados. Tono cercano y un solo botón claro.', generate: 'Generar email', ready: 'Tu email está listo', buttonLabel: 'Configura un informe', save: 'Guardar', editPrompt: 'Un titular más corto, una introducción más cercana y una sección breve sobre a quién va dirigido.', apply: 'Aplicar cambios', replied: /Acorté el titular/, buttonAt: [700, 410] }, // the Spanish intro runs to three lines, so the button sits a little higher
}[LOCALE];
const { browser, ctx, dir, t0 } = await openStage({ record: RECORD, name: LOCALE === 'es' ? 'email-es' : 'email' });
const writes = [], unknown = [], log = [];
const sock = await installFakeSocket(ctx);
await installBuilderMocks(ctx, { writes, unknown, specific: newsletterHandler({ emit: sock.emit, log }) });
const page = await ctx.newPage();
const { glide, clickOn, clickAt } = mover(page);
const shot = (n) => SHOTS && page.screenshot({ path: raw(`email${LOCALE === 'es' ? '-es' : ''}-${n}.png`) });

await page.goto(`http://localhost:5173/email_builder/test?lang=${LOCALE}`, { waitUntil: 'networkidle' });
await page.addStyleTag({ content: '.tsqd-parent-container, .tsqd-open-btn-container, [aria-label*="React Query"] { display: none !important; }' });
await page.waitForTimeout(1500);
await page.mouse.move(900, 300);
await page.waitForTimeout(400);
const cut = (Date.now() - t0) / 1000;
await shot('01-empty');

// 1. Describe the email, generate it
await clickAt(170, 690, 800);
await page.keyboard.type(UI.prompt, { delay: 26 });
await page.waitForTimeout(500);
await shot('02-prompt');
await clickOn(page.getByRole('button', { name: UI.generate }), 550);
await page.waitForTimeout(2200);
await shot('03-loading');
await page.getByText(UI.ready).waitFor({ timeout: 20000 });
await page.waitForTimeout(1500);
await shot('04-ready');

// 2. Edit the button directly on the canvas
await glide(900, 300, 500);
await clickAt(...UI.buttonAt, 700);
await page.waitForTimeout(1100);
await shot('05-button-drawer');
await clickAt(1200, 118, 500);
await page.keyboard.press('Meta+A');
await page.keyboard.type(UI.buttonLabel, { delay: 60 });
await page.waitForTimeout(600);
await shot('06-button-typed');
await clickOn(page.getByRole('button', { name: UI.save }).last(), 500);
await page.waitForTimeout(1000);

// 3. Ask the assistant for a change
await clickAt(170, 640, 700);
await page.keyboard.type(UI.editPrompt, { delay: 26 });
await page.waitForTimeout(400);
await clickOn(page.getByRole('button', { name: UI.apply }), 500);
await page.waitForTimeout(1800);
await shot('07-editing');
await page.getByText(UI.replied).waitFor({ timeout: 20000 });
await page.waitForTimeout(1000);
await glide(900, 400, 500);
for (let i = 0; i < 10; i++) { await page.mouse.wheel(0, 60); await page.waitForTimeout(35); }
await page.waitForTimeout(900);
await shot('08-edited');

// 4. Check the phone preview
await clickAt(1360, 29, 800);
await page.waitForTimeout(1600);
await shot('09-mobile');
await page.waitForTimeout(800);
console.log(log, 'writes:', writes, 'unknown GET:', [...new Set(unknown)]);
if (RECORD) { const v = page.video(); await ctx.close(); const path = await v.path(); writeFileSync(`${dir}/meta.json`, JSON.stringify({ cut, path })); console.log('video', path, 'cut', cut); }
await browser.close();
