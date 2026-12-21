// Network layer shared by the demo recordings. Reads from staging pass through;
// anything that would write is answered locally so no staging data is created,
// and people are replaced with the synthetic ones in fixtures.mjs.
import { readFileSync } from 'node:fs';
import { users, contacts, page as pg } from './fixtures.mjs';

const API = '**/staging-api.clientify.com';
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
export const raw = (name) => new URL(`../../raw-video/${name}`, import.meta.url).pathname;

// Sample contract per UI language. `shownName` is the file name the app displays for the upload.
export const CONTRACTS = {
  en: { file: 'services-agreement.pdf', shownName: 'services-agreement.pdf' },
  es: { file: 'services-agreement.es.pdf', shownName: 'contrato-de-servicios.pdf' },
};

export async function installSignatureMocks(ctx, log = [], { locale = 'en' } = {}) {
  const { shownName, file } = CONTRACTS[locale];
  const pdf = readFileSync(raw(file));
  const DOC_URL = `https://staging-api.clientify.com/__demo/${shownName}`;
  const draft = {
    signature: { id: 99001, title: shownName, document: DOC_URL, status: 'draft', step_number: 1 },
    signatories: contacts.slice(0, 2).map((c, i) => ({
      id: 7001 + i, first_name: c.first_name, last_name: c.last_name, name: c.full_name,
      email: c.emails[0].email, contact: c.id, user: null, status: 'pending',
    })),
  };
  // Registered first = lowest priority.
  await ctx.route(`${API}/**`, (r) => {
    const m = r.request().method();
    if (m === 'GET') return r.fallback();
    if (m === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    log.push(`${m} ${r.request().url().replace('https://staging-api.clientify.com', '').slice(0, 110)}`);
    return r.fulfill({ status: 200, json: {}, headers: CORS });
  });
  // The app copies the signed-in user's `language` into its UI-language cookie after loading `me`, so a
  // staging account with another language would flip the UI mid-recording. Keep the real response, pin the language.
  await ctx.route(`${API}/api/core/me/?fields*`, async (r) => {
    if (r.request().method() !== 'GET') return r.fallback();
    const res = await r.fetch();
    let body;
    try { body = await res.json(); } catch { return r.fulfill({ response: res }); }
    return r.fulfill({ response: res, json: { ...body, language: locale } });
  });
  await ctx.route(`${API}/api/core/users/?fields*`, (r) => r.fulfill({ json: pg(users), headers: CORS }));
  await ctx.route(`${API}/api/contacts/?fields*`, (r) => r.fulfill({ json: pg(contacts), headers: CORS }));
  await ctx.route(`${API}/api/digital-signature/signature/`, (r) => {
    if (r.request().method() === 'POST') { log.push('POST signature (mocked draft)'); return r.fulfill({ status: 201, json: draft, headers: CORS }); }
    return r.fallback();
  });
  // The signature placeholder inside the page editor is a bitmap of the Spanish word "Firma" bundled in the app
  // (assets/signature/signature.png). The English clip gets an English "Signature" bitmap (make-signature-label.mjs).
  if (locale === 'en') {
    const label = readFileSync(raw('signature-label.en.png'));
    await ctx.route(/\/signature(\.[\w-]+)?\.png(\?.*)?$/, (r) => {
      log.push('signature placeholder bitmap swapped (en)');
      return r.fulfill({ status: 200, body: label, headers: { 'content-type': 'image/png', 'cache-control': 'no-store' } });
    });
  }
  await ctx.route(`**/__demo/${shownName}`, (r) => r.fulfill({ status: 200, body: pdf, headers: { 'content-type': 'application/pdf', ...CORS } }));
}
