// Mocked AI for the Landings IA editor. The landing is a made-up pottery studio; every section carries
// the data-eid markers and the `editables` manifest the real back returns.
import { LOCALE } from './builder-mocks.mjs';
const FONT = "font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;";
const CLAY = '#b5532f', CREAM = '#f7f1e8', INK = '#2a2420', MUTE = '#6b5f56';

// Sample copy of the made-up pottery studio, per language (LOCALE=en|es).
const COPY = {
  en: {
    eyebrow: 'RIDGEWAY CERAMICS · WEEKEND WORKSHOPS',
    heroTitle: 'Make something with your hands this weekend',
    heroTitleEdited: 'Spend a weekend making pottery, no experience needed',
    heroText: 'Two relaxed days at the wheel. We provide the clay, the tools and the firing; you take home two pieces you made yourself.',
    heroCta: 'Reserve a place',
    makeTitle: 'What a weekend looks like',
    make: [['Two pieces, glazed and fired', 'A bowl and a mug, thrown on the wheel with a teacher beside you the whole time.'], ['Every tool provided', 'Aprons, clay, glazes and a place to wash up. Bring comfortable clothes you do not mind getting dirty.'], ['Small groups', 'Six people per class, so everyone gets hands-on help and enough wheel time.']],
    detTitle: 'Dates and price',
    detDates: 'Saturdays and Sundays, 10:00 to 16:00. Next weekends: 18–19 April, 16–17 May and 13–14 June.',
    detPrice: '€180 per person, everything included',
    detCta: 'Check availability',
    address: 'Ridgeway Ceramics · 22 Millrace Lane · Sample City',
    faqTitle: 'Questions people ask',
    faq: [['Do I need any experience?', 'None. The first morning is a slow introduction to centring clay.'], ['What if I miss a day?', 'Tell us as early as you can and we will move you to another weekend at no charge.']],
    style: { palette: 'Clay and cream', mood: 'warm, hand-made' },
    summaries: { hero: 'Full-width clay-colour hero with headline, intro and a button', make: 'Three benefit cards under a heading, on cream', details: 'Dates, a single price line and a button on white', footer: 'Dark one-line footer with the studio address', faq: 'Two questions with short answers, separated by rules' },
    intents: ['Warm, direct invitation with one button', 'Three short reasons to come', 'Dates and one clear price', 'Studio address'],
    generatedReply: 'Landing generated.',
    summaryGen: 'I built a four-section landing: hero, what a weekend looks like, dates and price, and a footer.',
    summaryEdit: 'Done. I made the headline more direct for beginners and added a short FAQ before the footer.',
  },
  es: {
    eyebrow: 'CERÁMICA RIDGEWAY · TALLERES DE FIN DE SEMANA',
    heroTitle: 'Crea algo con tus manos este fin de semana',
    heroTitleEdited: 'Un fin de semana de cerámica, sin necesidad de experiencia',
    heroText: 'Dos días relajados frente al torno. Ponemos barro, herramientas y cocción; tú te llevas dos piezas hechas por ti.',
    heroCta: 'Reserva tu plaza',
    makeTitle: 'Así es un fin de semana',
    make: [['Dos piezas, esmaltadas y cocidas', 'Un cuenco y una taza, hechos en el torno con una profesora a tu lado en todo momento.'], ['Todo el material incluido', 'Delantales, barro, esmaltes y un sitio donde lavarte. Trae ropa cómoda que no te importe manchar.'], ['Grupos reducidos', 'Seis personas por clase, para que todas reciban ayuda directa y tengan tiempo de sobra en el torno.']],
    detTitle: 'Fechas y precio',
    detDates: 'Sábados y domingos, de 10:00 a 16:00. Próximos fines de semana: 18 y 19 de abril, 16 y 17 de mayo, y 13 y 14 de junio.',
    detPrice: '180 € por persona, todo incluido',
    detCta: 'Consulta la disponibilidad',
    address: 'Cerámica Ridgeway · Calle del Molino 22 · Ciudad Muestra',
    faqTitle: 'Preguntas frecuentes',
    faq: [['¿Necesito experiencia previa?', 'Ninguna. La primera mañana es una introducción pausada al centrado del barro.'], ['¿Qué pasa si falto un día?', 'Avísanos cuanto antes y te cambiaremos a otro fin de semana sin coste.']],
    style: { palette: 'Arcilla y crema', mood: 'cálido, artesanal' },
    summaries: { hero: 'Portada a todo ancho color arcilla con titular, introducción y un botón', make: 'Tres tarjetas de ventajas bajo un título, sobre fondo crema', details: 'Fechas, una sola línea de precio y un botón sobre fondo blanco', footer: 'Pie oscuro de una línea con la dirección del taller', faq: 'Dos preguntas con respuestas breves, separadas por líneas' },
    intents: ['Invitación cálida y directa con un solo botón', 'Tres motivos breves para venir', 'Fechas y un precio claro', 'Dirección del taller'],
    generatedReply: 'Landing generada.',
    summaryGen: 'He montado una landing de cuatro secciones: portada, cómo es un fin de semana, fechas y precio, y un pie de página.',
    summaryEdit: 'Hecho. Dejé el titular más directo para principiantes y añadí unas preguntas frecuentes antes del pie de página.',
  },
};
export const C = COPY[LOCALE];
// Section ids are slugs the back picks in the language of the prompt; the editor shows them on each section's chip.
const ID = LOCALE === 'es' ? { hero: 'portada', make: 'ventajas', details: 'precio', footer: 'pie', faq: 'faq' } : { hero: 'hero', make: 'make', details: 'details', footer: 'footer', faq: 'faq' };
const T = (id, tag, content, size, color, align, bold, style = '') => ({
  html: `<${tag} data-eid="${id}" style="margin:0;${FONT}font-size:${size}px;color:${color};text-align:${align};${bold ? 'font-weight:700;' : ''}${style}">${content}</${tag}>`,
  entry: { id, type: 'text', value: { content, fontSize: size, color, align, bold } },
});
const BTN = (id, text, link, bg, color = '#ffffff') => ({
  html: `<a data-eid="${id}" href="${link}" style="display:inline-block;padding:16px 30px;border-radius:6px;background-color:${bg};color:${color};${FONT}font-size:16px;font-weight:700;text-decoration:none;">${text}</a>`,
  entry: { id, type: 'link', value: { text, link, backgroundColor: bg, textColor: color, borderRadius: 6 } },
});

function hero(variant = 'v1') {
  const h = T('hero_title', 'h1', variant === 'v1' ? C.heroTitle : C.heroTitleEdited, 52, '#ffffff', 'left', true, 'line-height:58px;max-width:640px;');
  const e = T('hero_eyebrow', 'p', C.eyebrow, 13, '#f3d9c8', 'left', true, 'letter-spacing:2px;');
  const s = T('hero_text', 'p', C.heroText, 19, '#fbe9dc', 'left', false, 'line-height:29px;max-width:560px;');
  const b = BTN('hero_cta', C.heroCta, '#book', '#ffffff', CLAY);
  return {
    id: ID.hero, role: 'hero', summary: C.summaries.hero,
    html: `<section data-eid="hero_bg" style="background:${CLAY};padding:96px 56px 104px;"><div style="max-width:960px;margin:0 auto;">${e.html}<div style="height:18px"></div>${h.html}<div style="height:22px"></div>${s.html}<div style="height:34px"></div>${b.html}</div></section>`,
    editables: [{ id: 'hero_bg', type: 'background', value: CLAY }, e.entry, h.entry, s.entry, b.entry],
  };
}

function make() {
  const items = C.make;
  const entries = [];
  const cards = items.map(([t, b], i) => {
    const n = i + 1;
    const ct = T(`make_t${n}`, 'h3', t, 20, INK, 'left', true, 'line-height:26px;');
    const cb = T(`make_b${n}`, 'p', b, 16, MUTE, 'left', false, 'line-height:25px;margin-top:8px;');
    entries.push(ct.entry, cb.entry);
    return `<div data-card-group="make" data-card-id="make-${n}" style="display:inline-block;width:100%;max-width:290px;vertical-align:top;box-sizing:border-box;padding:0 14px 24px;">${ct.html}${cb.html}</div>`;
  }).join('');
  const title = T('make_title', 'h2', C.makeTitle, 34, INK, 'left', true, 'line-height:40px;');
  return {
    id: ID.make, role: 'benefits', summary: C.summaries.make,
    html: `<section style="background:${CREAM};padding:76px 56px 52px;"><div style="max-width:960px;margin:0 auto;">${title.html}<div style="height:30px"></div><div data-card-container="make" style="font-size:0;line-height:0;margin:0 -14px;">${cards}</div></div></section>`,
    editables: [title.entry, ...entries],
  };
}

function details() {
  const t = T('det_title', 'h2', C.detTitle, 34, INK, 'left', true, 'line-height:40px;');
  const d = T('det_dates', 'p', C.detDates, 18, MUTE, 'left', false, 'line-height:28px;');
  const p = T('det_price', 'p', C.detPrice, 24, CLAY, 'left', true, 'line-height:32px;');
  const b = BTN('det_cta', C.detCta, '#book', CLAY);
  return {
    id: ID.details, role: 'pricing', summary: C.summaries.details,
    html: `<section style="background:#ffffff;padding:68px 56px 80px;"><div style="max-width:960px;margin:0 auto;">${t.html}<div style="height:18px"></div>${d.html}<div style="height:22px"></div>${p.html}<div style="height:30px"></div>${b.html}</div></section>`,
    editables: [t.entry, d.entry, p.entry, b.entry],
  };
}

function footer() {
  const t = T('ft_text', 'p', C.address, 14, '#d8c9bb', 'center', false, 'line-height:22px;');
  return {
    id: ID.footer, role: 'footer', summary: C.summaries.footer,
    html: `<section style="background:#2a2420;padding:36px 56px;">${t.html}</section>`,
    editables: [t.entry],
  };
}

const faq = () => {
  const items = C.faq;
  const entries = [];
  const cards = items.map(([q, a], i) => {
    const n = i + 1;
    const qt = T(`faq_q${n}`, 'h3', q, 19, INK, 'left', true);
    const at = T(`faq_a${n}`, 'p', a, 16, MUTE, 'left', false, 'line-height:25px;margin-top:6px;');
    entries.push(qt.entry, at.entry);
    return `<div data-card-group="faq" data-card-id="faq-${n}" style="padding:20px 0;border-top:1px solid #e6dccf;">${qt.html}${at.html}</div>`;
  }).join('');
  const title = T('faq_title', 'h2', C.faqTitle, 34, INK, 'left', true, 'line-height:40px;');
  return {
    id: ID.faq, role: 'faq', summary: C.summaries.faq,
    html: `<section style="background:#ffffff;padding:20px 56px 72px;"><div style="max-width:960px;margin:0 auto;">${title.html}<div style="height:22px"></div><div data-card-container="faq">${cards}</div></div></section>`,
    editables: [title.entry, ...entries],
  };
};

export const TOKENS = { palette: { name: C.style.palette, hero: CLAY, accent: '#e0a66b', light: CREAM, text: INK }, fontPairing: { heading: 'Helvetica Neue', body: 'Helvetica Neue' }, radius: '6px', mood: C.style.mood };
export const OUTLINE = [
  { id: ID.hero, role: 'hero', intent: C.intents[0] },
  { id: ID.make, role: 'benefits', intent: C.intents[1] },
  { id: ID.details, role: 'pricing', intent: C.intents[2] },
  { id: ID.footer, role: 'footer', intent: C.intents[3] },
];
export const generated = () => [hero('v1'), make(), details(), footer()];
export const edited = (current = []) => {
  const OLD = C.heroTitle, NEW = C.heroTitleEdited;
  const out = current.map((sec) => sec.id !== ID.hero ? sec : {
    ...sec,
    html: sec.html.replace(OLD, NEW),
    editables: (sec.editables ?? []).map((e) => e.id === 'hero_title' ? { ...e, value: { ...e.value, content: NEW } } : e),
  });
  const at = out.findIndex((sec) => sec.id === ID.footer);
  out.splice(at < 0 ? out.length : at, 0, faq());
  return out;
};

export function landingToolsHandler({ emit, log = [] }) {
  let job = 0;
  return async (route, u, req, CORS) => {
    if (req.method() === 'GET' && /\/landing-tools\/status\//.test(u.pathname)) {
      await route.fulfill({ status: 200, headers: { ...CORS, 'content-type': 'application/json' }, body: JSON.stringify({ status: 'processing', progress: 0, message: 'queued' }) });
      return true;
    }
    if (!u.pathname.endsWith('/artificial-intelligence/landing-tools') || req.method() !== 'POST') return false;
    const body = req.postDataJSON?.() ?? {};
    const jobId = String(++job);
    const isGen = Boolean(body.prompt);
    log.push(`POST landing-tools (mocked, ${isGen ? 'generate' : 'edit'})`);
    await route.fulfill({ status: 200, headers: { ...CORS, 'content-type': 'application/json' }, body: JSON.stringify({ message: 'ok', data: { jobId } }) });
    const steps = isGen ? [[600, 10], [1500, 35], [2400, 62], [3300, 88]] : [[500, 30], [1200, 70]];
    for (const [ms, progress] of steps) setTimeout(() => emit('landing_tools_status', { jobId, status: 'processing', progress, message: 'working' }), ms);
    const data = isGen
      ? { visualStyle: TOKENS, outline: OUTLINE, blocks: generated(), apiMessages: [{ role: 'user', content: body.prompt }, { role: 'assistant', content: C.generatedReply }], summaryMessage: C.summaryGen }
      : { visualStyle: body.visualStyle ?? TOKENS, blocks: edited(body.blocks), apiMessages: body.apiMessages ?? [], summaryMessage: C.summaryEdit };
    setTimeout(() => emit('landing_tools_status', { jobId, status: 'completed', progress: 100, data, message: 'completed' }), isGen ? 3900 : 1900);
    return true;
  };
}
