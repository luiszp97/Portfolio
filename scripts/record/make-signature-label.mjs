// The app's signature placeholder (src/assets/signature/signature.png) is a bitmap with the Spanish word "Firma".
// For the English clip we serve an English "Signature" bitmap in its place (see record-signature.mjs); the Spanish
// clip keeps the app's own image. Output: raw-video/signature-label.en.png (transparent, 2x the original 136x52).
import { chromium } from './pw.mjs';

const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Satisfy&display=block">
<style>html,body{margin:0;background:transparent}
#c{width:272px;height:104px;display:flex;align-items:center;justify-content:center}
#t{font:400 60px 'Satisfy','Snell Roundhand',cursive;color:#4d4d4d;white-space:nowrap}</style></head>
<body><div id="c"><span id="t">Signature</span></div></body></html>`;

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 272, height: 104 } });
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const usedSatisfy = await page.evaluate(() => document.fonts.check("60px 'Satisfy'"));
// Fit the word to the canvas width, leaving a small margin.
await page.evaluate(() => {
  const t = document.getElementById('t');
  let size = 60;
  while (t.getBoundingClientRect().width > 250 && size > 10) { size -= 1; t.style.fontSize = size + 'px'; }
});
await page.locator('#c').screenshot({ path: new URL('../../raw-video/signature-label.en.png', import.meta.url).pathname, omitBackground: true });
await browser.close();
console.log('label written', usedSatisfy ? '(Satisfy)' : '(fallback font)');
