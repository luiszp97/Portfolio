// A fictional two-page services agreement used only for the e-signature demo.
// Usage: node make-contract.mjs [en|es]   (no argument writes both)
//   en -> raw-video/services-agreement.pdf
//   es -> raw-video/services-agreement.es.pdf
// The layout (page break before clause 6, signature lines at the foot of page 2) is identical in both languages.
import { chromium } from './pw.mjs';

const TEXT = {
  en: {
    lang: 'en',
    file: 'services-agreement.pdf',
    title: 'Services Agreement',
    meta: 'Alder &amp; Finch Studio · Marlowe Robotics · Sample document, fictional parties',
    clauses1: [
      ['1. Scope of work', 'Alder &amp; Finch Studio will design and deliver the interface for the Marlowe Robotics fleet dashboard, including discovery, wireframes, a clickable prototype and handover of the final design files.'],
      ['2. Schedule', 'Work begins on the effective date and runs for eight weeks, with a review meeting at the end of each fortnight. Delays caused by late feedback extend the schedule day for day.'],
      ['3. Fees and payment', 'The fixed fee is payable in three instalments: thirty percent on signature, forty percent at prototype approval and thirty percent on final handover. Invoices are due within fifteen days.'],
      ['4. Confidentiality', 'Each party keeps the other’s non-public information confidential during the engagement and for two years afterwards, except where disclosure is required by law.'],
      ['5. Intellectual property', 'On payment in full, ownership of the delivered design files passes to Marlowe Robotics. The Studio keeps the right to describe the project in its portfolio without disclosing confidential details.'],
    ],
    clauses2: [
      ['6. Termination', 'Either party may end the agreement with fourteen days’ written notice. Work completed up to that date remains payable.'],
      ['7. Signatures', 'By signing below, the parties accept the terms of this agreement.'],
    ],
    sig: ['Marlowe Robotics<br>Authorised signatory', 'Alder &amp; Finch Studio<br>Authorised signatory'],
  },
  es: {
    lang: 'es',
    file: 'services-agreement.es.pdf',
    title: 'Contrato de servicios',
    meta: 'Alder &amp; Finch Studio · Marlowe Robotics · Documento de ejemplo, partes ficticias',
    clauses1: [
      ['1. Objeto del contrato', 'Alder &amp; Finch Studio diseñará y entregará la interfaz del panel de control de flota de Marlowe Robotics, incluyendo la fase de descubrimiento, los wireframes, un prototipo interactivo y la entrega de los archivos finales de diseño.'],
      ['2. Calendario', 'El trabajo comienza en la fecha de entrada en vigor y dura ocho semanas, con una reunión de revisión al final de cada quincena. Los retrasos causados por la demora en los comentarios amplían el calendario día por día.'],
      ['3. Honorarios y pago', 'Los honorarios fijos se abonan en tres plazos: el treinta por ciento a la firma, el cuarenta por ciento a la aprobación del prototipo y el treinta por ciento en la entrega final. Las facturas vencen a los quince días.'],
      ['4. Confidencialidad', 'Cada parte mantendrá confidencial la información no pública de la otra durante la prestación del servicio y durante dos años después, salvo que la ley exija su divulgación.'],
      ['5. Propiedad intelectual', 'Una vez abonado el importe íntegro, la titularidad de los archivos de diseño entregados pasa a Marlowe Robotics. El Estudio conserva el derecho a mencionar el proyecto en su portafolio sin revelar detalles confidenciales.'],
    ],
    clauses2: [
      ['6. Resolución', 'Cualquiera de las partes puede resolver el contrato con un preaviso escrito de catorce días. El trabajo realizado hasta esa fecha seguirá siendo pagadero.'],
      ['7. Firmas', 'Al firmar a continuación, las partes aceptan los términos de este contrato.'],
    ],
    sig: ['Marlowe Robotics<br>Firmante autorizado', 'Alder &amp; Finch Studio<br>Firmante autorizado'],
  },
};

const clauses = (list) => list.map(([h, p]) => `<h2>${h}</h2><p>${p}</p>`).join('\n');
const build = (t) => `<!doctype html><html lang="${t.lang}"><head><meta charset="utf-8"><title>${t.title}</title><style>
@page{size:A4;margin:22mm 20mm}
body{font:11pt/1.55 Georgia,serif;color:#1d2026}
h1{font:600 20pt Helvetica,Arial,sans-serif;margin:0 0 4mm}
h2{font:600 11pt Helvetica,Arial,sans-serif;margin:7mm 0 1.5mm}
.meta{color:#5a606b;font:9.5pt Helvetica,Arial,sans-serif;margin-bottom:6mm}
.sig{display:flex;gap:18mm;margin-top:36mm}.sig div{flex:1;border-top:1px solid #1d2026;padding-top:2mm;font:9.5pt Helvetica,Arial,sans-serif;color:#5a606b}
.pb{break-after:page}
</style></head><body>
<h1>${t.title}</h1>
<div class="meta">${t.meta}</div>
${clauses(t.clauses1)}
<div class="pb"></div>
${clauses(t.clauses2)}
<div class="sig"><div>${t.sig[0]}</div><div>${t.sig[1]}</div></div>
</body></html>`;

const arg = process.argv[2];
const locales = arg ? [arg] : Object.keys(TEXT);
const browser = await chromium.launch({ channel: 'chrome' });
for (const loc of locales) {
  const t = TEXT[loc];
  if (!t) throw new Error(`unknown locale "${loc}" (use en or es)`);
  const page = await browser.newPage();
  await page.setContent(build(t));
  await page.pdf({ path: new URL(`../../raw-video/${t.file}`, import.meta.url).pathname, format: 'A4', printBackground: true });
  await page.close();
  console.log(`contract written: raw-video/${t.file}`);
}
await browser.close();
