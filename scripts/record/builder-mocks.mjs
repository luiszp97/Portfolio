// Network mocks for the builders served by clientify_landings_front (:5173).
// Nothing real is called: every API request is answered here with synthetic data, so no
// credentials, customer data or AI credits are involved.
import { writeFileSync } from 'node:fs';
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
const json = (route, body, status = 200) => route.fulfill({ status, headers: { ...CORS, 'content-type': 'application/json' }, body: JSON.stringify(body) });

export const BUILDER = 'http://localhost:5173';
export const API_HOST = 'landings-staging-ai.clientify.com';
// LOCALE=en (default) | es: language of the builder UI and of all the fictional sample content.
export const LOCALE = process.env.LOCALE === 'es' ? 'es' : 'en';
export const pick = (en, es) => (LOCALE === 'es' ? es : en);

const SECTIONS_EN = [
  ['Introduction', 'Open the proposal', [['front_page_1', 'Cover', 'Title page with the client and the project name'], ['header_1', 'Header', 'Logo and navigation strip'], ['executive_summary_1', 'Executive summary', 'The proposal in one screen']]],
  ['Problem and solution', 'Frame the work', [['challenge_1', 'Challenge', 'The problem the client has today'], ['solution_1', 'Solution', 'What you will do about it'], ['scope_1', 'Scope', 'What is in and what is out'], ['deliverables_1', 'Deliverables', 'What the client receives']]],
  ['Proof', 'Build trust', [['impact_1', 'Impact', 'Results in numbers'], ['social_proof_1', 'Social proof', 'Quotes and logos'], ['about_us_1', 'About us', 'Who is behind the work']]],
  ['Price and plan', 'Put numbers on it', [['products_table_1', 'Products table', 'Priced lines with taxes and discounts'], ['timeline_1', 'Timeline', 'Phases and dates'], ['payment_terms_1', 'Payment terms', 'When and how the client pays']]],
  ['Closing', 'Ask for the decision', [['faq_1', 'FAQ', 'Answers to the usual questions'], ['next_steps_1', 'Next steps', 'What happens after yes'], ['signature_1', 'Signature', 'Accept the proposal'], ['footer_1', 'Footer', 'Contact details']]],
];
const SECTIONS_ES = [
  ['Introducción', 'Abre la propuesta', [['front_page_1', 'Portada', 'Página de título con el cliente y el nombre del proyecto'], ['header_1', 'Cabecera', 'Logotipo y barra de navegación'], ['executive_summary_1', 'Resumen ejecutivo', 'La propuesta en una sola pantalla']]],
  ['Problema y solución', 'Plantea el trabajo', [['challenge_1', 'Reto', 'El problema que tiene hoy el cliente'], ['solution_1', 'Solución', 'Lo que vas a hacer al respecto'], ['scope_1', 'Alcance', 'Qué entra y qué queda fuera'], ['deliverables_1', 'Entregables', 'Lo que recibe el cliente']]],
  ['Pruebas', 'Genera confianza', [['impact_1', 'Impacto', 'Resultados en cifras'], ['social_proof_1', 'Prueba social', 'Testimonios y logotipos'], ['about_us_1', 'Sobre nosotros', 'Quién está detrás del trabajo']]],
  ['Precio y plan', 'Pon cifras al trabajo', [['products_table_1', 'Tabla de productos', 'Líneas con precio, impuestos y descuentos'], ['timeline_1', 'Cronograma', 'Fases y fechas'], ['payment_terms_1', 'Condiciones de pago', 'Cuándo y cómo paga el cliente']]],
  ['Cierre', 'Pide la decisión', [['faq_1', 'Preguntas frecuentes', 'Respuestas a las dudas habituales'], ['next_steps_1', 'Próximos pasos', 'Qué ocurre después del sí'], ['signature_1', 'Firma', 'Aceptar la propuesta'], ['footer_1', 'Pie de página', 'Datos de contacto']]],
];
const SECTIONS = LOCALE === 'es' ? SECTIONS_ES : SECTIONS_EN;
const FLAT = SECTIONS.flatMap(([, , blocks]) => blocks);
export const sectionsBody = () => ({
  message: 'ok',
  data: {
    docs: FLAT.map(([slugName, blockName, description], i) => ({
      _id: `sec-${i}`, sectionName: blockName, description,
      blocks: [{ slugName, blockName, previewImage: '', supportedModes: ['manual'] }],
    })),
    totalDocs: FLAT.length, limit: 50, page: 1, totalPages: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null,
  },
});

export const proposalDoc = (blocks = []) => ({
  _id: 'demo-1', uuid: 'demo-uuid-1', project: 'demo', title: pick('Fleet dashboard redesign', 'Rediseño del panel de flota'), description: null,
  updatedAt: '2026-12-01T10:00:00Z', createdAt: '2026-11-20T09:00:00Z',
  aiSettings: { language: LOCALE, isProposalWithAI: false, prompt: '' },
  isActiveWidgets: true, isProposalTemplate: false, files: [], ownerUserId: 9001, status: 'draft', typePackage: 0,
  contactName: pick('Dana Whitaker', 'Daniela Ferrer'), companyName: pick('Alder & Finch Studio', 'Estudio Álamo y Pinar'), companyAddress: null, senderUser: null, rejectionComment: null,
  fontTitle: 'Inter', fontTitleWeight: '700', fontSubtitle: 'Inter', fontSubtitleWeight: '500', fontText: 'Inter', fontTextWeight: '400', fontButton: 'Inter', fontButtonWeight: '600',
  blocks,
});

const PRODUCTS_EN = [
  { id: 501, name: 'Discovery workshop', description: 'Two half-day sessions with the product team', price: 1800, currency: 'EUR', picture_url: '', taxes: [] },
  { id: 502, name: 'Interface design', description: 'Dashboard, key flows and component library', price: 6400, currency: 'EUR', picture_url: '', taxes: [] },
  { id: 503, name: 'Clickable prototype', description: 'Tested with five operators', price: 2200, currency: 'EUR', picture_url: '', taxes: [] },
  { id: 504, name: 'Design handoff', description: 'Specs, tokens and a build-ready file', price: 1200, currency: 'EUR', picture_url: '', taxes: [] },
];
const PRODUCTS_ES = [
  { id: 501, name: 'Taller de descubrimiento', description: 'Dos sesiones de media jornada con el equipo de producto', price: 1800, currency: 'EUR', picture_url: '', taxes: [] },
  { id: 502, name: 'Diseño de interfaz', description: 'Panel, flujos clave y biblioteca de componentes', price: 6400, currency: 'EUR', picture_url: '', taxes: [] },
  { id: 503, name: 'Prototipo interactivo', description: 'Validado con cinco operadores', price: 2200, currency: 'EUR', picture_url: '', taxes: [] },
  { id: 504, name: 'Entrega a desarrollo', description: 'Especificaciones, tokens y un archivo listo para construir', price: 1200, currency: 'EUR', picture_url: '', taxes: [] },
];
export const PRODUCTS = LOCALE === 'es' ? PRODUCTS_ES : PRODUCTS_EN;
export const TAXES = LOCALE === 'es'
  ? [{ id: 71, name: 'IVA', percentage: '21.00' }, { id: 72, name: 'IVA reducido', percentage: '10.00' }]
  : [{ id: 71, name: 'VAT', percentage: '21.00' }, { id: 72, name: 'Reduced VAT', percentage: '10.00' }];

export const googleFonts = { kind: 'webfonts#webfontList', items: ['Inter', 'Poppins', 'Lora', 'DM Sans', 'Work Sans'].map((family) => ({ family, variants: ['regular', '500', '600', '700'], subsets: ['latin'], category: 'sans-serif', files: {} })) };

/** Install generic + specific mocks. `specific(route, url, req)` may return true when it handled the request. */
export async function installBuilderMocks(ctx, { writes = [], unknown = [], specific = async () => false } = {}) {
  await ctx.route('**/*', async (route) => {
    const req = route.request();
    const u = new URL(req.url());
    const type = req.resourceType();
    if (u.origin === BUILDER) return route.continue();
    if (!['fetch', 'xhr'].includes(type)) return route.continue();
    if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
    const path = u.pathname;
    if (u.hostname === 'www.googleapis.com' && path.startsWith('/webfonts')) return json(route, googleFonts);
    if (await specific(route, u, req, CORS)) return;
    if (u.hostname === API_HOST) {
      if (path.endsWith('/api-clientify/user-company-config')) return json(route, { message: 'ok', data: { results: [{ language: LOCALE, id: 1 }] } });
      if (path.endsWith('/api-clientify/ai-company-settings')) return json(route, { message: 'ok', data: { message: '', is_complete: true, ai_settings: { company_name: pick('Alder & Finch Studio', 'Estudio Álamo y Pinar'), company_description: pick('Product design studio.', 'Estudio de diseño de producto.'), paint_points_solved: [], value_propositions: [], buyer_personas: [], additional_information: '', differentiation_factors: [] } } });
      if (path.endsWith('/section')) return json(route, sectionsBody());
      if (req.method() === 'GET' && path.endsWith('/api-clientify/proposal/product')) return json(route, { message: 'ok', count: 0, results: [], data: { count: 0, results: [] } });
      if (req.method() === 'GET' && path.endsWith('/api-clientify/products')) return json(route, { message: 'ok', data: { count: PRODUCTS.length, results: PRODUCTS } });
      if (req.method() === 'GET' && (path.endsWith('/proposal/listProposalTax/') || path.endsWith('/api-clientify/taxes'))) return json(route, { count: TAXES.length, results: TAXES, data: { count: TAXES.length, results: TAXES } });
    }
    if (req.method() !== 'GET') writes.push(`${req.method()} ${u.hostname}${path} (answered locally)`);
    else unknown.push(`${req.method()} ${u.hostname}${path}`);
    return json(route, { message: 'ok', data: {} });
  });
}
export const save = (p, obj) => writeFileSync(p, JSON.stringify(obj, null, 2));
