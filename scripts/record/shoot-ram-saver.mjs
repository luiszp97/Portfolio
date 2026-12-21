// Screenshots of the RAM Saver popup (Brave extension), rendered in plain Chromium with the
// chrome.* APIs replaced by stubs that return invented values. Nothing here talks to a real
// browser profile, tab or native helper.
//   node scripts/record/shoot-ram-saver.mjs [outDir]
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
import { chromium } from './pw.mjs';

const EXT = process.env.RAM_SAVER_DIR || join(homedir(), 'Desktop/widgets/brave-ram-saver');
const OUT = resolve(process.argv[2] || 'raw-shots/ram-saver');
mkdirSync(OUT, { recursive: true });

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript' };
const server = http.createServer(async (req, res) => {
  const name = req.url === '/' ? 'popup.html' : req.url.split('?')[0].replace(/^\//, '');
  // Only the popup's own four files are served.
  if (!['popup.html', 'popup.css', 'popup.js', 'lib.js'].includes(name)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'content-type': types[extname(name)] }).end(await readFile(join(EXT, name)));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const { port } = server.address();

const GiB = 1024 ** 3;
const stubs = (state) => `
  const state = ${JSON.stringify(state)};
  window.chrome = {
    runtime: {
      id: 'abcdefghijklmnopabcdefghijklmnop',
      sendNativeMessage: async () => ({ ok: true, rssBytes: state.usedGiB * ${GiB} }),
    },
    system: { memory: { getInfo: async () => ({ capacity: ${16 * GiB}, availableCapacity: ${6 * GiB} }) } },
    storage: { sync: {
      get: async (d) => ({ ...d, ...state.settings }),
      set: async () => {},
    } },
    tabs: {
      query: async () => [1, 2, 3].map((id) => ({
        id, url: 'https://news.example.com/' + id, lastAccessed: Date.now() - id * 3_600_000,
      })),
      discard: async () => true,
    },
    browsingData: { remove: async () => {} },
  };
`;

const browser = await chromium.launch({ channel: 'chrome' });
const sets = {
  light: { scheme: 'light', usedGiB: 2.9 },
  dark: { scheme: 'dark', usedGiB: 4.6 },
};
for (const [name, cfg] of Object.entries(sets)) {
  const ctx = await browser.newContext({
    viewport: { width: 352, height: 640 },
    deviceScaleFactor: 2,
    colorScheme: cfg.scheme,
  });
  const page = await ctx.newPage();
  await page.addInitScript(
    stubs({
      usedGiB: cfg.usedGiB,
      settings: {
        autoEnabled: true,
        inactiveMinutes: 30,
        ramLimitPercent: 25,
        whitelist: ['mail.example.com', 'calendar.example.com'],
      },
    }),
  );
  await page.goto(`http://127.0.0.1:${port}/`);
  await page.waitForFunction(() => document.querySelector('#memText')?.textContent.includes('GB'));
  await page.click('#btnDiscard');
  await page.waitForFunction(() => document.querySelector('#status')?.textContent);
  const body = await page.locator('body').boundingBox();
  await page.screenshot({
    path: join(OUT, `popup-${name}.png`),
    clip: { x: 0, y: 0, width: 352, height: Math.ceil(body.height) },
  });
  await ctx.close();
}
await browser.close();
server.close();
console.log('wrote', OUT);
