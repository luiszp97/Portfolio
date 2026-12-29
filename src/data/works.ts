// Featured works. Every figure comes from the git-verified CV material.
// Rule: no "in production" claims, no customer names, nothing invented.
// `media.<locale>.poster` / `.mp4` / `.webm` point at files in /public.

import type { Tag } from './tags';
import { eSignatureCase } from './cases/e-signature';
import { proposalBuilderCase } from './cases/proposal-builder';
import { emailBuilderCase } from './cases/email-builder';
import { aiLandingsCase } from './cases/ai-landings';
import { crazyImagineCase } from './cases/crazy-imagine';

export type Locale = 'en' | 'es';
export type L<T> = Record<Locale, T>;

export interface Section {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  /** Numbered problems or decisions: a short title and a sentence or two. */
  points?: { title: string; body: string }[];
  /** What was built, one row per area. */
  scope?: { area: string; did: string }[];
  /** Render the work's extra loops inside this section. */
  loops?: boolean;
}

export interface Clip {
  poster: string;
  mp4?: string;
  webm?: string;
  /** What the clip shows, for people who cannot see it. */
  alt: string;
}

/** A short extra loop of one effect, shown under the main demo on the case page. */
export interface Loop {
  key: string;
  title: L<string>;
  caption: L<string>;
  media: L<Clip>;
}

export interface Work {
  slug: string;
  year: string;
  /** One recording per language: the interface and the sample content are in that language. */
  media: L<Clip>;
  /** CSS aspect ratio of the demo frame; default 16 / 10. A wider ratio crops the bottom edge. */
  ratio?: string;
  loops?: Loop[];
  title: L<string>;
  /** What kind of thing it is; shown as plain text, never a filter. */
  tags: Tag[];
  /** Full stack line (case page). */
  medium: L<string>;
  /** Short stack line (project plate on the home page). */
  mediumShort: L<string>;
  role: L<string>;
  roleShort: L<string>;
  lede: L<string>;
  sections: L<Section[]>;
}

export const works: Work[] = [
  {
    slug: 'e-signature',
    year: '2024–2026',
    media: {
      en: {
        poster: '/posters/e-signature.en.jpg',
        mp4: '/video/e-signature.en.mp4',
        webm: '/video/e-signature.en.webm',
        alt: 'Screen recording of the e-signature request wizard: a PDF is uploaded, two signers are added from contacts, and two signature boxes are placed on the last page, one of them dragged and one resized.',
      },
      es: {
        poster: '/posters/e-signature.es.jpg',
        mp4: '/video/e-signature.es.mp4',
        webm: '/video/e-signature.es.webm',
        alt: 'Grabación de pantalla del asistente de firma electrónica: se sube un PDF, se añaden dos firmantes desde contactos y se colocan dos casillas de firma en la última página, una arrastrada y otra redimensionada.',
      },
    },
    title: { en: 'E-signature module', es: 'Módulo de firma electrónica' },
    tags: ['editor', 'signing'],
    medium: {
      en: 'Next.js 15, React 19, TypeScript, MUI, Redux Toolkit, TanStack Query, react-pdf',
      es: 'Next.js 15, React 19, TypeScript, MUI, Redux Toolkit, TanStack Query, react-pdf',
    },
    mediumShort: { en: 'Next.js 15, React 19, TypeScript', es: 'Next.js 15, React 19, TypeScript' },
    role: {
      en: 'Creation and layout of the module’s front end, from its first screen: the request wizard, the editor that places signature boxes over the PDF, the public page where the signer signs, and the requests dashboard.',
      es: 'Creación y maquetación del front end del módulo, desde su primera pantalla: el asistente de solicitudes, el editor que coloca las casillas de firma sobre el PDF, la página pública donde firma quien recibe el documento y el panel de solicitudes.',
    },
    roleShort: {
      en: 'Creation and layout of the front end: wizard, PDF editor and public signing page.',
      es: 'Creación y maquetación del front end: asistente, editor del PDF y página pública de firma.',
    },
    lede: {
      en: 'A wizard, an editor that places signature boxes on top of a PDF, and the public page where the signer signs.',
      es: 'Un asistente, un editor que coloca casillas de firma sobre un PDF y la página pública donde firma quien recibe el documento.',
    },
    sections: eSignatureCase,
  },
  {
    slug: 'proposal-builder',
    year: '2026',
    media: {
      en: {
        poster: '/posters/proposal-builder.en.jpg',
        mp4: '/video/proposal-builder.en.mp4',
        webm: '/video/proposal-builder.en.webm',
        alt: 'Screen recording of the proposal builder: a cover and a products table are added to an empty proposal, the title is edited, and quantity, discount and tax update the totals.',
      },
      es: {
        poster: '/posters/proposal-builder.es.jpg',
        mp4: '/video/proposal-builder.es.mp4',
        webm: '/video/proposal-builder.es.webm',
        alt: 'Grabación de pantalla del constructor de propuestas: se añaden una portada y una tabla de productos a una propuesta vacía, se edita el título, y cantidad, descuento e impuesto actualizan los totales.',
      },
    },
    title: { en: 'Proposal builder', es: 'Constructor de propuestas' },
    tags: ['builder', 'ai'],
    medium: {
      en: 'React 18, Vite, TypeScript, Zustand, Editor.js, reveal.js, jsPDF; NestJS and Puppeteer in the API',
      es: 'React 18, Vite, TypeScript, Zustand, Editor.js, reveal.js, jsPDF; NestJS y Puppeteer en la API',
    },
    mediumShort: { en: 'React, Zustand, Editor.js, NestJS', es: 'React, Zustand, Editor.js, NestJS' },
    role: {
      en: 'Creation and layout of the whole builder front end: the block editor, the priced products table, drafts with undo, the public preview, the PDF and slide exports, and the embed that hosts it inside the app. In the API, the styles, margins and sheet sizes of the server’s PDF and the languages of the AI blocks.',
      es: 'Creación y maquetación de todo el front end del constructor: el editor de bloques, la tabla de productos con precios, los borradores con deshacer, la vista previa pública, las exportaciones a PDF y a presentación, y el embed que lo aloja dentro de la aplicación. En la API, los estilos, márgenes y tamaños de hoja del PDF del servidor y los idiomas de los bloques con IA.',
    },
    roleShort: {
      en: 'Creation and layout of the whole front end: block editor, pricing, preview and export. In the API, PDF layout and block languages.',
      es: 'Creación y maquetación de todo el front end: editor de bloques, precios, vista previa y exportación. En la API, formato del PDF e idiomas de los bloques.',
    },
    lede: {
      en: 'A block editor for commercial proposals, with undo, local drafts, a priced product table and PDF export.',
      es: 'Un editor de bloques para propuestas comerciales, con deshacer, borradores locales, tabla de productos con precios y exportación a PDF.',
    },
    sections: proposalBuilderCase,
  },
  {
    slug: 'ai-landings',
    year: '2026',
    media: {
      en: {
        poster: '/posters/ai-landings.en.jpg',
        mp4: '/video/ai-landings.en.mp4',
        webm: '/video/ai-landings.en.webm',
        alt: 'Screen recording of the AI landing editor: a prompt generates a landing page, a button is edited on the canvas, and a chat request rewrites the headline and adds an FAQ section.',
      },
      es: {
        poster: '/posters/ai-landings.es.jpg',
        mp4: '/video/ai-landings.es.mp4',
        webm: '/video/ai-landings.es.webm',
        alt: 'Grabación de pantalla del editor de landings con IA: una instrucción genera una landing, se edita un botón en el lienzo y una petición por chat reescribe el titular y añade una sección de preguntas frecuentes.',
      },
    },
    title: { en: 'AI landing editor', es: 'Editor de landings con IA' },
    tags: ['builder', 'ai'],
    medium: {
      en: 'React 18, TypeScript, Zustand, Socket.IO, DOMPurify',
      es: 'React 18, TypeScript, Zustand, Socket.IO, DOMPurify',
    },
    mediumShort: { en: 'React, TypeScript, Socket.IO', es: 'React, TypeScript, Socket.IO' },
    role: {
      en: 'Design, creation and layout of the editor, after a first browser prototype: the chat that asks the AI for the page, the live canvas where each field is edited in place, the client that waits for the AI job, undo, device previews and export.',
      es: 'Diseño, creación y maquetación del editor, tras un primer prototipo en el navegador: el chat que le pide la página a la IA, el lienzo en vivo donde cada campo se edita en el sitio, el cliente que espera el trabajo de la IA, deshacer, vistas previas por dispositivo y exportación.',
    },
    roleShort: {
      en: 'Design, creation and layout of the editor: AI chat, live canvas, undo and export.',
      es: 'Diseño, creación y maquetación del editor: chat con IA, lienzo en vivo, deshacer y exportación.',
    },
    lede: {
      en: 'A chat that writes a whole landing page, then edits it turn by turn on a live canvas.',
      es: 'Un chat que escribe una landing completa y la edita después, turno a turno, sobre un lienzo en vivo.',
    },
    sections: aiLandingsCase,
  },
  {
    slug: 'email-builder',
    year: '2026',
    media: {
      en: {
        poster: '/posters/email-builder.en.jpg',
        mp4: '/video/email-builder.en.mp4',
        webm: '/video/email-builder.en.webm',
        alt: 'Screen recording of the AI email builder: a prompt generates a newsletter, a button is edited on the canvas, a chat request rewrites the headline and adds a section, and the phone preview opens.',
      },
      es: {
        poster: '/posters/email-builder.es.jpg',
        mp4: '/video/email-builder.es.mp4',
        webm: '/video/email-builder.es.webm',
        alt: 'Grabación de pantalla del constructor de emails con IA: una instrucción genera una newsletter, se edita un botón en el lienzo, una petición por chat reescribe el titular y añade una sección, y se abre la vista previa móvil.',
      },
    },
    title: { en: 'AI email builder', es: 'Constructor de emails con IA' },
    tags: ['builder', 'ai'],
    medium: {
      en: 'React 18, TypeScript, Shadow DOM, DOMPurify, Socket.IO; NestJS, MongoDB (Typegoose) and sharp in the API',
      es: 'React 18, TypeScript, Shadow DOM, DOMPurify, Socket.IO; NestJS, MongoDB (Typegoose) y sharp en la API',
    },
    mediumShort: { en: 'React, TypeScript, Shadow DOM, NestJS', es: 'React, TypeScript, Shadow DOM, NestJS' },
    role: {
      en: 'Creation and layout of the whole builder and of its integration in the campaign wizard: the section canvas rendered in a Shadow DOM, in-place editing, the AI assistant bar, phone and tablet previews and the email-safe export. In the API, the generation of animated GIFs and the card grids with spacing and column width check.',
      es: 'Creación y maquetación de todo el builder y de su integración en el asistente de campañas: el lienzo de secciones renderizado en un Shadow DOM, la edición en el sitio, la barra del asistente con IA, las vistas previas de móvil y tableta y la exportación segura para email. En la API, la generación de GIF animados y las rejillas de tarjetas con separación y la comprobación del ancho de las columnas.',
    },
    roleShort: {
      en: 'Creation and layout of the builder: Shadow DOM canvas, AI chat, previews and export. In the API, animated GIF generation.',
      es: 'Creación y maquetación del builder: lienzo en Shadow DOM, chat con IA, vistas previas y exportación. En la API, generación de GIF animados.',
    },
    lede: {
      en: 'Sections of table-based HTML edited by hand or by chat, rendered in a Shadow DOM and built to survive Outlook.',
      es: 'Secciones de HTML en tablas que se editan a mano o por chat, renderizadas en un Shadow DOM y pensadas para sobrevivir a Outlook.',
    },
    sections: emailBuilderCase,
  },
  {
    slug: 'crazy-imagine',
    year: '2024–2026',
    ratio: '16 / 8.6',
    media: {
      en: {
        poster: '/posters/crazy-imagine.en.jpg',
        mp4: '/video/crazy-imagine.en.mp4',
        webm: '/video/crazy-imagine.en.webm',
        alt: 'Screen recording of the Crazy Imagine website: underlines grow under the navigation links, the services menu opens as a glass panel, the header turns translucent on scroll, and three service cards fill dark one by one on hover.',
      },
      es: {
        poster: '/posters/crazy-imagine.es.jpg',
        mp4: '/video/crazy-imagine.es.mp4',
        webm: '/video/crazy-imagine.es.webm',
        alt: 'Grabación de pantalla del sitio de Crazy Imagine: crecen subrayados bajo los enlaces de navegación, el menú de servicios se abre como un panel de cristal, la cabecera se vuelve translúcida al desplazarse y tres tarjetas de servicio se oscurecen una a una al pasar el ratón.',
      },
    },
    loops: [
      {
        key: 'services-menu',
        title: { en: 'Services menu', es: 'Menú de servicios' },
        caption: {
          en: 'A blurred glass panel opens under the Services link. Each item gets a green outline on hover.',
          es: 'Un panel de cristal desenfocado se abre bajo el enlace Servicios. Cada elemento gana un contorno verde al pasar el ratón.',
        },
        media: {
          en: {
            poster: '/posters/crazy-imagine-services-menu.en.jpg',
            mp4: '/video/crazy-imagine-services-menu.en.mp4',
            webm: '/video/crazy-imagine-services-menu.en.webm',
            alt: 'Screen recording: the Services link gets an underline, a glass panel with seven services opens, three items are hovered and outlined in green, and the panel closes.',
          },
          es: {
            poster: '/posters/crazy-imagine-services-menu.es.jpg',
            mp4: '/video/crazy-imagine-services-menu.es.mp4',
            webm: '/video/crazy-imagine-services-menu.es.webm',
            alt: 'Grabación de pantalla: el enlace Servicios gana un subrayado, se abre un panel de cristal con siete servicios, se pasa el ratón por tres elementos que se perfilan en verde y el panel se cierra.',
          },
        },
      },
      {
        key: 'service-cards',
        title: { en: 'Service cards', es: 'Tarjetas de servicio' },
        caption: {
          en: 'A dark panel slides down over each card, an icon unfolds and the text turns white.',
          es: 'Un panel oscuro baja sobre cada tarjeta, se despliega un icono y el texto pasa a blanco.',
        },
        media: {
          en: {
            poster: '/posters/crazy-imagine-service-cards.en.jpg',
            mp4: '/video/crazy-imagine-service-cards.en.mp4',
            webm: '/video/crazy-imagine-service-cards.en.webm',
            alt: 'Screen recording: three service cards are hovered in turn; each fills dark from the top, shows a coloured icon and turns its text white.',
          },
          es: {
            poster: '/posters/crazy-imagine-service-cards.es.jpg',
            mp4: '/video/crazy-imagine-service-cards.es.mp4',
            webm: '/video/crazy-imagine-service-cards.es.webm',
            alt: 'Grabación de pantalla: se pasa el ratón por tres tarjetas de servicio, una tras otra; cada una se llena de oscuro desde arriba, muestra un icono de color y pone su texto en blanco.',
          },
        },
      },
    ],
    title: { en: 'Crazy Imagine website', es: 'Sitio web de Crazy Imagine' },
    tags: ['website'],
    medium: {
      en: 'Astro 4, Tailwind CSS, Strapi 4, Swiper, Node',
      es: 'Astro 4, Tailwind CSS, Strapi 4, Swiper, Node',
    },
    mediumShort: { en: 'Astro, Tailwind CSS, Strapi', es: 'Astro, Tailwind CSS, Strapi' },
    role: {
      en: 'Creation and layout of the 2026 redesign of the site’s front end, with its hover and glass-menu motion, the bilingual landing pages and the endpoint in the CMS that reads the company’s Google reviews.',
      es: 'Creación y maquetación del rediseño de 2026 del front end del sitio, con su movimiento al pasar el ratón y su menú de cristal, las landings bilingües y el endpoint del CMS que lee las reseñas de Google de la empresa.',
    },
    roleShort: {
      en: 'Creation and layout of the redesign and its motion, the landing pages and the CMS reviews endpoint.',
      es: 'Creación y maquetación del rediseño y su movimiento, las landings y el endpoint de reseñas del CMS.',
    },
    lede: {
      en: 'The marketing site of a software company, in two languages, with a glass services menu and cards that fill dark on hover.',
      es: 'La web de marketing de una empresa de software, en dos idiomas, con un menú de servicios de cristal y tarjetas que se oscurecen al pasar el ratón.',
    },
    sections: crazyImagineCase,
  },
];

export const featured = ['e-signature', 'proposal-builder', 'ai-landings', 'email-builder', 'crazy-imagine'] as const;

export function getWork(slug: string): Work {
  const work = works.find((w) => w.slug === slug);
  if (!work) throw new Error(`Unknown work: ${slug}`);
  return work;
}
