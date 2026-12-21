// Mocked AI for the Email Builder: a job is "queued" by POST newsletter-tools, then progress and the
// result arrive over a fake Socket.IO connection, exactly where the real back would deliver them.
import { LOCALE } from './builder-mocks.mjs';
const NAVY = '#10253f', PAPER = '#f4f1ea', BRASS = '#b0792a', INK = '#1d2530', MUTE = '#5d6775';
const font = "font-family:Helvetica,Arial,sans-serif;";


// Sample copy of the generated newsletter, per language (fictional company: Marlowe Robotics).
const COPY = {
  en: {
    labels: { header: ['Header', 'Brand bar'], hero: ['Hero', 'Headline, intro and main button'], features: ['Three benefits', 'Three short benefits'], audience: ['Who it is for', 'A short note on who benefits'], footer: ['Footer', 'Address and unsubscribe'] },
    eyebrow: 'NEW IN YOUR DASHBOARD',
    headline: 'Fleet reports that arrive on their own',
    intro: 'Pick the report, the day and the people who need it. Scheduled reports land in their inbox every week, so nobody has to export a spreadsheet by hand.',
    button: 'See how it works',
    benefits: [['Choose', 'Start from any saved view: battery health, route delays or maintenance due.'], ['Schedule', 'Weekly, monthly or after every shift. Time zones follow each recipient.'], ['Share', 'Add teammates or outside partners. They get a link, not an attachment.']],
    audience: '<strong>Built for dispatch teams</strong> who send the same weekly summary by hand and would rather spend that hour on the fleet.',
    address: 'Marlowe Robotics · 14 Example Street · Sample City',
    unsubscribe: 'Unsubscribe',
    newHeadline: 'Your fleet reports, on autopilot',
    newIntro: 'Choose the report, the day and who gets it. We will send it every week, so you can stop exporting spreadsheets.',
    generatedReply: 'Email generated.',
    editReply: 'Done. I shortened the headline, softened the intro and added a short “Who it is for” section before the footer.',
  },
  es: {
    labels: { header: ['Cabecera', 'Barra de marca'], hero: ['Principal', 'Titular, introducción y botón principal'], features: ['Tres ventajas', 'Tres ventajas breves'], audience: ['Para quién es', 'Una nota breve sobre quién se beneficia'], footer: ['Pie de página', 'Dirección y baja'] },
    eyebrow: 'NOVEDAD EN TU PANEL',
    headline: 'Informes de flota que llegan solos',
    intro: 'Elige el informe, el día y las personas que lo necesitan. Los informes programados llegan a su bandeja de entrada cada semana, y nadie tiene que exportar una hoja de cálculo a mano.',
    button: 'Descubre cómo funciona',
    benefits: [['Elige', 'Parte de cualquier vista guardada: estado de las baterías, retrasos en las rutas o mantenimientos pendientes.'], ['Programa', 'Cada semana, cada mes o al terminar cada turno. La zona horaria se ajusta a cada destinatario.'], ['Comparte', 'Añade a tu equipo o a socios externos. Reciben un enlace, no un archivo adjunto.']],
    audience: '<strong>Pensado para equipos de despacho</strong> que envían a mano el mismo resumen semanal y preferirían dedicar esa hora a la flota.',
    address: 'Marlowe Robotics · Calle Ejemplo 14 · Ciudad Muestra',
    unsubscribe: 'Darse de baja',
    newHeadline: 'Tus informes de flota, en piloto automático',
    newIntro: 'Elige el informe, el día y quién lo recibe. Lo enviamos cada semana y tú dejas de exportar hojas de cálculo.',
    generatedReply: 'Email generado.',
    editReply: 'Hecho. Acorté el titular, suavicé la introducción y añadí una sección breve, «Para quién es», antes del pie de página.',
  },
};
export const C = COPY[LOCALE];

const wrap = (inner, bg = '#ffffff') =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${bg}" style="background-color:${bg};"><tr><td align="center" style="padding:0;">${inner}</td></tr></table>`;

export const SECTIONS = {
  header: {
    id: 'header', label: C.labels.header[0], role: 'header', summary: C.labels.header[1],
    html: wrap(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="left" style="padding:22px 40px;${font}font-size:18px;font-weight:700;color:#ffffff;letter-spacing:0.4px;">Marlowe Robotics</td></tr></table>`, NAVY),
  },
  hero: {
    id: 'hero', label: C.labels.hero[0], role: 'hero', summary: C.labels.hero[1],
    html: wrap(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr><td align="left" style="padding:48px 40px 12px;${font}font-size:13px;letter-spacing:2px;color:${BRASS};font-weight:700;">${C.eyebrow}</td></tr>
      <tr><td align="left" style="padding:0 40px 14px;${font}font-size:36px;line-height:42px;font-weight:700;color:${INK};"><h1 style="margin:0;font-size:36px;line-height:42px;">${C.headline}</h1></td></tr>
      <tr><td align="left" style="padding:0 40px 28px;${font}font-size:17px;line-height:26px;color:${MUTE};"><p style="margin:0;">${C.intro}</p></td></tr>
      <tr><td align="left" style="padding:0 40px 52px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${BRASS}" style="background-color:${BRASS};border-radius:6px;"><a href="https://example.com/reports" style="display:inline-block;padding:14px 26px;${font}font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;">${C.button}</a></td></tr></table></td></tr>
    </table>`, PAPER),
  },
  features: {
    id: 'features', label: C.labels.features[0], role: 'features', summary: C.labels.features[1],
    html: wrap(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="left" style="padding:36px 30px 40px;font-size:0;line-height:0;">${C.benefits
        .map(([t, b]) => `<div style="display:inline-block;width:100%;max-width:210px;vertical-align:top;box-sizing:border-box;padding:0 10px 16px;${font}"><h3 style="margin:0 0 8px;font-size:18px;line-height:24px;color:${INK};">${t}</h3><p style="margin:0;font-size:15px;line-height:23px;color:${MUTE};">${b}</p></div>`).join('')}</td></tr></table>`),
  },
  audience: {
    id: 'audience', label: C.labels.audience[0], role: 'content', summary: C.labels.audience[1],
    html: wrap(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="left" style="padding:8px 40px 40px;${font}font-size:16px;line-height:25px;color:${INK};"><p style="margin:0;">${C.audience}</p></td></tr></table>`),
  },
  footer: {
    id: 'footer', label: C.labels.footer[0], role: 'footer', summary: C.labels.footer[1],
    html: wrap(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:28px 40px;${font}font-size:13px;line-height:20px;color:#9aa3b0;"><p style="margin:0 0 6px;">${C.address}</p><p style="margin:0;"><a href="{unsubscribe}?email={email}" style="color:#c9d0da;">${C.unsubscribe}</a></p></td></tr></table>`, NAVY),
  },
};
const toRaw = (s) => ({ id: s.id, label: s.label, role: s.role, html: s.html, summary: s.summary });
export const generated = () => [SECTIONS.header, SECTIONS.hero, SECTIONS.features, SECTIONS.footer].map(toRaw);
export const edited = (blocks = []) => {
  const out = blocks.map((b) => b.id !== 'hero' ? b : { ...b, html: b.html
    .replace(C.headline, C.newHeadline)
    .replace(C.intro, C.newIntro) });
  const at = out.findIndex((b) => b.id === 'footer');
  out.splice(at < 0 ? out.length : at, 0, toRaw(SECTIONS.audience));
  return out;
};

/** Fake Socket.IO (engine.io v4) endpoint. Returns `emit(event, payload)`. */
export async function installFakeSocket(ctx) {
  let current = null;
  await ctx.routeWebSocket(/socket\.io/, (ws) => {
    current = ws;
    ws.send('0' + JSON.stringify({ sid: 'demo-eio', upgrades: [], pingInterval: 600000, pingTimeout: 600000, maxPayload: 1000000 }));
    ws.onMessage((m) => { if (typeof m === 'string' && m.startsWith('40')) ws.send('40' + JSON.stringify({ sid: 'demo-sio' })); if (m === '2') ws.send('3'); });
  });
  return { emit: (event, payload) => current?.send('42' + JSON.stringify([event, payload])) };
}

/** POST starts a job; progress and completion are pushed over the fake socket. */
export function newsletterHandler({ emit, log = [] }) {
  let job = 0;
  return async (route, u, req, CORS) => {
    if (req.method() === 'GET' && /\/newsletter-tools\/status\//.test(u.pathname)) {
      await route.fulfill({ status: 200, headers: { ...CORS, 'content-type': 'application/json' }, body: JSON.stringify({ status: 'processing', progress: 0, message: 'queued' }) });
      return true;
    }
    if (!u.pathname.endsWith('/artificial-intelligence/newsletter-tools') || req.method() !== 'POST') return false;
    const body = req.postDataJSON?.() ?? {};
    const jobId = String(++job);
    log.push(`POST newsletter-tools (mocked, ${body.prompt ? 'generate' : 'edit'})`);
    await route.fulfill({ status: 200, headers: { ...CORS, 'content-type': 'application/json' }, body: JSON.stringify({ message: 'ok', data: { jobId } }) });
    const isGen = Boolean(body.prompt);
    const steps = isGen ? [[600, 12], [1500, 38], [2400, 66], [3200, 90]] : [[600, 30], [1300, 70]];
    for (const [ms, progress] of steps) setTimeout(() => emit('newsletter_tools_status', { jobId, status: 'processing', progress, message: 'working' }), ms);
    const done = isGen
      ? { blocks: generated(), html: '', apiMessages: [{ role: 'user', content: body.prompt }, { role: 'assistant', content: C.generatedReply }] }
      : { blocks: edited(body.blocks), html: '', reply: C.editReply, operations: [{ action: 'replaced', blockId: 'hero', role: 'hero' }, { action: 'added', blockId: 'audience', role: 'content' }], apiMessages: [] };
    setTimeout(() => emit('newsletter_tools_status', { jobId, status: 'completed', progress: 100, data: done, message: 'completed' }), isGen ? 3900 : 2000);
    return true;
  };
}
