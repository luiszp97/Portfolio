// Screenshots of Talkscript (Chrome extension and web panel) in both languages, rendered in plain
// Chromium with an invented meeting. The page's config.js is replaced by fake values, Supabase and
// chrome.* are simulated, and any other request is blocked: no account, key or recording is touched.
//   TALKSCRIPT_DIR=<compiled copy> node scripts/record/shoot-talkscript.mjs [outDir]
// The compiled copy holds dist/ (extension) and dist-web/ (panel), built with a placeholder config.
import { readFile } from 'node:fs/promises';
import { mkdirSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { chromium } from './pw.mjs';

const DIR = process.env.TALKSCRIPT_DIR;
if (!DIR) throw new Error('Set TALKSCRIPT_DIR to a compiled copy of Talkscript');
const OUT = resolve(process.argv[2] || 'raw-shots/talkscript');
mkdirSync(OUT, { recursive: true });

const SUPABASE = 'https://supabase.invalid';
const PANEL = 'https://panel.invalid';
const POPUP = 'https://extension.invalid';
const roots = { [PANEL]: resolve(DIR, 'dist-web'), [POPUP]: resolve(DIR, 'dist') };
const config = `export const SUPABASE_URL = '${SUPABASE}';
export const SUPABASE_CLAVE = 'placeholder';
export const PANEL_URL = '${PANEL}';`;
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml',
};

// ---- Invented data
const people = [['A', 'Ana'], ['B', 'Marco'], ['C', 'Sofía']];
const copy = {
  es: {
    title: 'Lanzamiento de la web',
    summary: 'El equipo repasó lo que falta para publicar la web y se repartió el trabajo de la semana.',
    others: ['Revisión del catálogo', 'Planificación de enero', 'Reunión semanal'],
    said: [
      ['A', 'Empezamos por los textos. ¿Quién los tiene?'],
      ['B', 'Yo reviso los textos de la portada antes del jueves.'],
      ['C', 'Las fotos del equipo las paso yo mañana.'],
      ['A', 'Yo pruebo el formulario de contacto en el móvil.'],
    ],
    tasks: ['Revisar los textos de la portada', 'Enviar las fotos del equipo', 'Probar el formulario en el móvil'],
  },
  en: {
    title: 'Website launch',
    summary: 'The team went over what is left before publishing the website and split the week’s work.',
    others: ['Catalogue review', 'January planning', 'Weekly meeting'],
    said: [
      ['A', 'Let’s start with the copy. Who has it?'],
      ['B', 'I’ll review the home page copy before Thursday.'],
      ['C', 'I’ll send the team photos tomorrow.'],
      ['A', 'I’ll test the contact form on a phone.'],
    ],
    tasks: ['Review the home page copy', 'Send the team photos', 'Test the contact form on a phone'],
  },
};
const owners = ['B', 'C', 'A'];
const due = ['2026-12-17', '2026-12-15', '2026-12-18'];
const starts = [12_000, 184_000, 431_000, 767_000];

function meetings(lang) {
  const c = copy[lang];
  const members = (id) => people.map(([etiqueta, nombre]) => ({ id: `${id}-${etiqueta}`, etiqueta, nombre }));
  const main = {
    id: 'm0', inicio: '2026-12-14T15:00:00Z', idioma: lang, duracion_ms: 26 * 60_000,
    titulo: c.title, resumen: c.summary, puntos: [], conclusiones: [],
    transcripcion: c.said.map(([hablante, texto], i) => ({ hablante, texto, inicioMs: starts[i], finMs: starts[i] + 9_000 })),
    participantes: members('m0'),
    tareas: c.tasks.map((descripcion, i) => ({
      id: `t${i}`, descripcion, responsable: `Hablante ${owners[i]}`, fecha_limite: due[i],
      estado: 'pendiente', confirmada: false, jira_clave: null, jira_url: null, cita: c.said[i + 1][1],
    })),
  };
  const rest = c.others.map((titulo, i) => ({
    id: `m${i + 1}`, inicio: `2026-12-${String(11 - i * 3).padStart(2, '0')}T15:00:00Z`, idioma: lang, duracion_ms: (18 + i * 7) * 60_000,
    titulo, resumen: c.summary, puntos: [], conclusiones: [], transcripcion: [],
    participantes: members(`m${i + 1}`), tareas: [],
  }));
  return [main, ...rest];
}

// ---- Browser
// Chrome writes date fields in the format of the field's own language only behind this flag. For English
// it would still use the region set on this Mac, so the field borrows a language with the same
// month/day/year order as the US.
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-blink-features=LangAttributeAwareFormControlUI'] });
const locales = { en: 'en-US', es: 'es-ES' };
const dateLang = { en: 'fil-PH', es: 'es-ES' };
const localizeDates = (tab, lang) =>
  tab.locator('input[type="date"]').evaluateAll((fields, value) => {
    for (const field of fields) {
      field.lang = value;
      // Changing the type back and forth makes the field draw itself again.
      field.type = 'text';
      field.type = 'date';
    }
  }, dateLang[lang]);
const blocked = new Set();

async function open(lang, origin, page, viewport) {
  const ctx = await browser.newContext({
    viewport, deviceScaleFactor: 2, colorScheme: 'light', reducedMotion: 'reduce',
    timezoneId: 'America/Bogota', locale: locales[lang],
  });
  await ctx.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === SUPABASE) {
      const body = url.pathname === '/rest/v1/reuniones' && origin === PANEL ? meetings(lang) : [];
      return route.fulfill({ json: body, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' } });
    }
    const root = roots[url.origin];
    if (!root) {
      blocked.add(url.href);
      return route.abort();
    }
    if (url.pathname === '/config.js') return route.fulfill({ contentType: types['.js'], body: config });
    const file = normalize(join(root, decodeURIComponent(url.pathname)));
    if (!file.startsWith(root + sep) || !types[extname(file)]) return route.fulfill({ status: 404 });
    try {
      return await route.fulfill({ contentType: types[extname(file)], body: await readFile(file) });
    } catch {
      return route.fulfill({ status: 404 });
    }
  });
  await ctx.addInitScript(
    ({ lang, members }) => {
      const session = { usuario: 'demo', email: 'ana@example.com', token: 'x', refresco: 'x', caduca: Date.now() + 86_400_000 };
      for (const [key, value] of Object.entries({ lengua: lang, idioma: lang, tema: 'claro', sesion: JSON.stringify(session) })) {
        localStorage.setItem(key, value);
      }
      window.chrome = {
        tabs: { create: async () => {} },
        runtime: {
          // The panel sends (extension id, order); the popup sends one message and expects the recorder's state.
          sendMessage: async (...args) =>
            args.length === 2
              ? args[1].tipo === 'jira-miembros' ? { ok: true, datos: members } : { ok: false, error: 'demo' }
              : { fase: 'grabando', id: 'now', duracionMs: 767_000, procesando: [] },
        },
      };
    },
    { lang, members: people.map(([, name]) => name) },
  );
  const tab = await ctx.newPage();
  tab.on('pageerror', (e) => console.error('page error:', e.message));
  await tab.goto(`${origin}/${page}`);
  await tab.evaluate(() => document.fonts.ready);
  return { ctx, tab };
}

for (const lang of ['en', 'es']) {
  // The panel on a desktop: the list of meetings and the tasks to review.
  let { ctx, tab } = await open(lang, PANEL, 'index.html', { width: 1120, height: 900 });
  await tab.waitForSelector('.tarea .cita');
  await localizeDates(tab, lang);
  const last = await tab.locator('.tarea').nth(2).boundingBox();
  await tab.screenshot({
    path: join(OUT, `panel.${lang}.png`),
    clip: { x: 0, y: 0, width: 1120, height: Math.floor(last.y + last.height) },
  });
  await ctx.close();

  // The same meeting on a phone, from its title to the second task: the version small screens get.
  ({ ctx, tab } = await open(lang, PANEL, 'index.html', { width: 390, height: 1800 }));
  await tab.waitForSelector('.tarea .cita');
  await localizeDates(tab, lang);
  const box = await tab.locator('#detalle').boundingBox();
  const third = await tab.locator('.tarea').nth(2).boundingBox();
  await tab.screenshot({
    path: join(OUT, `panel-narrow.${lang}.png`),
    clip: { x: 0, y: Math.round(box.y), width: 390, height: Math.floor(third.y - box.y) },
  });
  await ctx.close();

  // The extension's window while it records.
  ({ ctx, tab } = await open(lang, POPUP, 'panel.html', { width: 360, height: 700 }));
  await tab.waitForSelector('[data-fase="grabando"]');
  const body = await tab.locator('body').boundingBox();
  await tab.screenshot({
    path: join(OUT, `popup.${lang}.png`),
    clip: { x: 0, y: 0, width: 360, height: Math.ceil(body.height) },
  });
  await ctx.close();
}
await browser.close();
if (blocked.size) console.log('blocked:', [...blocked].join(', '));
console.log('wrote', OUT);
