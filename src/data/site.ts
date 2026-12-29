// Site-wide copy and facts.

import type { Tag } from './tags';
import type { L, Locale } from './works';

export const person = {
  name: 'Luis Alejandro Zambrano Parra',
  shortName: 'Luis Zambrano',
};

export const contact = {
  email: 'zambranoluis383@gmail.com',
  linkedin: 'https://www.linkedin.com/in/luis-alejandro-zambrano-parra-a75142152/',
  github: 'https://github.com/luiszp97',
  upwork: 'https://www.upwork.com/freelancers/~01f7c35997ab279754',
};

export const meta: L<{ title: string; description: string }> = {
  en: {
    title: 'Luis Alejandro Zambrano Parra — Full-stack developer',
    description:
      'Full-stack developer, strongest on the front end: React, Next.js, TypeScript and Node.js (NestJS). Builds whole product modules: e-signature, proposals, AI landing pages and email. Works daily with AI agents.',
  },
  es: {
    title: 'Luis Alejandro Zambrano Parra — Desarrollador full stack',
    description:
      'Desarrollador full stack con el front end como fuerte: React, Next.js, TypeScript y Node.js (NestJS). Construye módulos de producto completos: firma electrónica, propuestas, landings y email con IA. Trabaja a diario con agentes de IA.',
  },
};

export interface Ui {
  skip: string;
  nav: { work: string; earlier: string; own: string; method: string; contact: string };
  navLabel: string;
  switchTo: string;
  switchLabel: string;
  statement: string;
  statementSub: string;
  write: { title: string; go: string };
  labelFields: { type: string; role: string; stack: string; period: string };
  seeWork: string;
  factsLabel: string;
  indexLabel: string;
  readCase: string;
  back: string;
  next: string;
  /** The one projects section and its tabs; each tab opens with its own intro (how, earlier, own). */
  projects: {
    heading: string;
    tabsLabel: string;
    tabs: Record<'work' | 'earlier' | 'own', { label: string; note: string }>;
    /** Follows the number of projects in each tab. */
    count: { one: string; other: string };
  };
  how: { heading: string; body: string[] };
  underneath: { heading: string; blocks: { heading: string; body: string }[] };
  earlier: {
    heading: string;
    body: string[];
    /** One gallery per project; the captions say only what the screen shows. */
    prints: { id: string; title: string; tags: Tag[]; note: string; items: { id: string; caption: string; alt: string }[] }[];
    pending: string;
  };
  gallery: { label: string; prev: string; next: string; open: string; close: string; counter: string };
  /** The switch is named for what it turns on: light mode. On = light, off = dark. */
  theme: { label: string };
  own: { heading: string; body: string[]; shotsLabel: string };
  method: { heading: string; body: string[] };
  exit: {
    heading: string;
    body: string;
    label: string;
    email: string;
    linkedin: string;
    github: string;
    upwork: string;
    copy: string;
    copied: string;
  };
  footer: { rights: string };
  video: { play: string };
}

export const ui: L<Ui> = {
  en: {
    skip: 'Skip to content',
    nav: { work: 'Work', earlier: 'Earlier', own: 'Own projects', method: 'Method', contact: 'Contact' },
    navLabel: 'Main',
    switchTo: 'ES',
    switchLabel: 'Leer en español',
    statement: 'I build whole product modules.',
    statementSub:
      'Full-stack developer, strongest on the front end: React, Next.js, TypeScript and Node.js (NestJS), working with AI agents. Currently at Clientify, a CRM and marketing platform.',
    write: { title: 'Write to me', go: 'Contact details' },
    labelFields: { type: 'Type', role: 'Role', stack: 'Stack', period: 'Period' },
    seeWork: 'See the work',
    factsLabel: 'Project facts',
    indexLabel: 'Selected work',
    readCase: 'Read the full case',
    back: 'All work',
    next: 'Next work',
    projects: {
      heading: 'Projects',
      tabsLabel: 'Project groups',
      tabs: {
        work: { label: 'Work', note: 'Clientify and Crazy Imagine' },
        earlier: { label: 'Earlier', note: 'Freelance, on Upwork' },
        own: { label: 'Own', note: 'Apps and tools for myself' },
      },
      count: { one: 'project', other: 'projects' },
    },
    how: {
      heading: 'Five projects, shown running.',
      body: [
        'Four are modules I built at Clientify and one is the website of Crazy Imagine Software. The Clientify software sits behind a login, so I cannot link to it; each of those is a short loop recorded on my machine with test data. The Crazy Imagine clips are recorded from its public site.',
        'Every card says what the work is and what I built. The full case behind each one is a click away.',
      ],
    },
    underneath: {
      heading: 'Underneath the demos.',
      blocks: [
        {
          heading: 'Between the apps',
          body: 'The main app and the builders are separate applications, so I worked on what connects them. I wrote the receiving side of the session handoff, a short-lived token encrypted as a JWE (AES-256-GCM, valid for 120 seconds) that the main app issues, and I contributed to the endpoint that issues it. Each builder talks to its host through postMessage and checks the sender’s origin. For the AI job socket I replaced a user id sent by the client with the user’s own token; the server then takes the identity only from that token.',
        },
        {
          heading: 'In the API',
          body: 'Most of my work is on the front end, and part of it is in the API behind the builders: REST, written in NestJS on Express, with MongoDB. There I built the animated GIFs of the AI newsletters: the rendering engine, the service, the MongoDB model and repository, the hosting of the files and the tests. I also added a check that rejects newsletter columns too wide for the email. For proposals I worked on the PDF the server generates (print styles, margins and sheet sizes) and on the languages of the blocks written with AI.',
        },
        {
          heading: 'Quality',
          body: 'I wrote the test suites of the builders and of the e-signature module: more than 350 test cases in the e-signature module and 48 test files for the email builder. In the main app I also wrote more than 20 technical documents, each a Markdown file with an HTML twin, so a new developer can open one by double-clicking it.',
        },
      ],
    },
    earlier: {
      heading: 'Before Clientify, I freelanced.',
      body: [
        'On Upwork I worked as a junior web developer with JavaScript and TypeScript, React and Next.js, Node.js with Express and GraphQL, and interface libraries such as Material-UI, Tailwind, Bootstrap and Styled Components. I worked in agile teams with Jira, Trello, Asana and ClickUp.',
      ],
      prints: [
        {
          id: 'shiplux-library',
          title: 'Shiplux Library Components',
          tags: ['library'],
          note: 'Upwork portfolio',
          items: [
            { id: 'shipdatecard', caption: 'ShipDateCard', alt: 'Storybook page of a ShipDateCard component: a card with a ship date range, delivery dates and a green price badge, a table of controls below, and the library’s components grouped in the sidebar.' },
            { id: 'dropdown', caption: 'Dropdown', alt: 'Storybook page of a Dropdown component: a question button with an arrow, and a table of controls for its variant, alignment and spacing.' },
            { id: 'section', caption: 'SectionWithHeadering', alt: 'Storybook page of a SectionWithHeadering component: a pill label, a large title and a paragraph, with a table of controls.' },
            { id: 'popup', caption: 'Popup', alt: 'Storybook page of a Popup component: a white modal card over a grey overlay, with controls for open state, width, height and colour.' },
          ],
        },
        {
          id: 'shiplux-site',
          title: 'Shiplux Marketing Site',
          tags: ['website'],
          note: 'Upwork portfolio',
          items: [
            { id: 'home', caption: 'Home', alt: 'The Shiplux home page: a hero with a truck and the headline Premier Vehicle Transport, Beyond Ordinary, a three-step quote form, and a grid of vehicle shipping services.' },
            { id: 'map', caption: 'Home: coverage map', alt: 'A section of the home page: a world map with clusters of shipping points and region tabs, then three cards about service, communication and pricing.' },
            { id: 'blog', caption: 'Blog index', alt: 'The blog index: a featured article, article cards, a list of topics and a quote call to action.' },
            { id: 'article', caption: 'Blog article', alt: 'A blog article with a share bar, a table of contents on the right and a quote call to action.' },
            { id: 'service', caption: 'Service page', alt: 'A service page for enclosed antique car shipping, with the quote form, a comparison table of open and enclosed shipping, and a table of contents.' },
          ],
        },
      ],
      pending: 'Description to be added.',
    },
    own: {
      heading: 'Software I build on my own.',
      body: [
        'I build applications that make my work easier and help me be more productive. Each one starts from a specific need in my day-to-day, and I answer it with a custom solution built from scratch.',
        'There are seven: an extension and its web panel that turn meetings into tasks, a budgeting app for Android, four utilities for macOS written in Swift and Rust, and an extension that frees browser memory. I develop them with AI agents, like the rest of my work: I decide what each one does, review the result and run it before I rely on it.',
      ],
      shotsLabel: 'Screenshots',
    },
    method: {
      heading: 'Working with AI agents.',
      body: [
        'I develop with the help of AI agents, and I build the infrastructure around them: instruction files, skills, hooks and multi-agent workflows. The agents speed up the writing; the design, the decisions, the review and checking the result in a real browser stay with me.',
        'In the builders’ repository I wrote the CLAUDE.md file, skills that teach an agent the repository’s patterns, and a hook that blocks hard-coded tokens before they are written or committed. For my own work I designed a multi-agent flow, with agents for interface, logic, QA and cheap reading. It routes each task to a model by difficulty, tests in a browser with Playwright, and refuses to close a session when code was edited without sign-off.',
        'This site was built with that setup, with the design decisions and the review done by me.',
      ],
    },
    exit: {
      heading: 'Write to me.',
      body: 'For a role or for a project. I read everything.',
      label: 'Contact',
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      upwork: 'Upwork',
      copy: 'Copy email address',
      copied: 'Copied',
    },
    footer: {
      rights: '© 2026 Luis Alejandro Zambrano Parra',
    },
    video: { play: 'Play demo' },
    gallery: { label: 'Screens of', prev: 'Previous screen', next: 'Next screen', open: 'View full page', close: 'Close', counter: 'of' },
    theme: { label: 'Light mode' },
  },
  es: {
    skip: 'Saltar al contenido',
    nav: { work: 'Trabajo', earlier: 'Antes', own: 'Proyectos propios', method: 'Método', contact: 'Contacto' },
    navLabel: 'Principal',
    switchTo: 'EN',
    switchLabel: 'Read in English',
    statement: 'Construyo módulos de producto completos.',
    statementSub:
      'Desarrollador full stack con el front end como fuerte: React, Next.js, TypeScript y Node.js (NestJS), trabajando con agentes de IA. Actualmente en Clientify, una plataforma de CRM y marketing.',
    write: { title: 'Escríbeme', go: 'Datos de contacto' },
    labelFields: { type: 'Tipo', role: 'Rol', stack: 'Stack', period: 'Periodo' },
    seeWork: 'Ver el trabajo',
    factsLabel: 'Datos del proyecto',
    indexLabel: 'Trabajo seleccionado',
    readCase: 'Leer el caso completo',
    back: 'Todo el trabajo',
    next: 'Siguiente trabajo',
    projects: {
      heading: 'Proyectos',
      tabsLabel: 'Grupos de proyectos',
      tabs: {
        work: { label: 'Trabajo', note: 'Clientify y Crazy Imagine' },
        earlier: { label: 'Antes', note: 'Freelance, en Upwork' },
        own: { label: 'Propios', note: 'Apps y herramientas para mí' },
      },
      count: { one: 'proyecto', other: 'proyectos' },
    },
    how: {
      heading: 'Cinco proyectos, funcionando.',
      body: [
        'Cuatro son módulos que construí en Clientify y uno es la web de Crazy Imagine Software. El software de Clientify está detrás de un login, así que no puedo enlazarlo; cada uno de esos es un bucle corto grabado en mi máquina con datos de prueba. Los clips de Crazy Imagine están grabados desde su sitio público.',
        'Cada ficha dice qué es el trabajo y qué construí. El caso completo de cada uno está a un clic.',
      ],
    },
    underneath: {
      heading: 'Bajo las demos.',
      blocks: [
        {
          heading: 'Entre aplicaciones',
          body: 'La aplicación principal y los builders son aplicaciones separadas, así que trabajé en lo que las une. Escribí el lado receptor del traspaso de sesión, un token de corta vida cifrado como JWE (AES-256-GCM, válido 120 segundos) que emite la aplicación principal, y contribuí al endpoint que lo emite. Cada builder habla con su anfitrión por postMessage y comprueba el origen del remitente. En el socket de jobs de IA sustituí un id de usuario enviado por el cliente por el token del propio usuario; el servidor toma entonces la identidad solo de ese token.',
        },
        {
          heading: 'En la API',
          body: 'La mayor parte de mi trabajo está en el front end, y una parte está en la API que hay detrás de los builders: REST, escrita en NestJS sobre Express, con MongoDB. Ahí construí los GIF animados de las newsletters con IA: el motor de render, el servicio, el modelo y el repositorio en MongoDB, el alojamiento de los ficheros y los tests. También añadí una comprobación que rechaza las columnas que no caben en el ancho del email. En propuestas trabajé en el PDF que genera el servidor (estilos de impresión, márgenes y tamaños de hoja) y en los idiomas de los bloques escritos con IA.',
        },
        {
          heading: 'Calidad',
          body: 'Escribí las suites de test de los builders y del módulo de firma electrónica: más de 350 casos en el módulo de firma y 48 ficheros de test en el constructor de emails. En la aplicación principal escribí además más de 20 documentos técnicos, cada uno un Markdown con su gemelo en HTML, para que alguien nuevo en el equipo lo abra con doble clic.',
        },
      ],
    },
    earlier: {
      heading: 'Antes de Clientify, trabajé por mi cuenta.',
      body: [
        'En Upwork trabajé como desarrollador web junior con JavaScript y TypeScript, React y Next.js, Node.js con Express y GraphQL, y librerías de interfaz como Material-UI, Tailwind, Bootstrap y Styled Components. Trabajé en equipos ágiles con Jira, Trello, Asana y ClickUp.',
      ],
      prints: [
        {
          id: 'shiplux-library',
          title: 'Shiplux Library Components',
          tags: ['library'],
          note: 'Portafolio de Upwork',
          items: [
            { id: 'shipdatecard', caption: 'ShipDateCard', alt: 'Página de Storybook de un componente ShipDateCard: una tarjeta con un rango de fechas de envío, fechas de entrega y una etiqueta verde de precio, una tabla de controles debajo y los componentes de la librería agrupados en la barra lateral.' },
            { id: 'dropdown', caption: 'Dropdown', alt: 'Página de Storybook de un componente Dropdown: un botón de pregunta con una flecha y una tabla de controles de su variante, alineación y espaciado.' },
            { id: 'section', caption: 'SectionWithHeadering', alt: 'Página de Storybook de un componente SectionWithHeadering: una etiqueta en píldora, un título grande y un párrafo, con una tabla de controles.' },
            { id: 'popup', caption: 'Popup', alt: 'Página de Storybook de un componente Popup: una tarjeta modal blanca sobre un fondo gris, con controles de estado abierto, ancho, alto y color.' },
          ],
        },
        {
          id: 'shiplux-site',
          title: 'Shiplux Marketing Site',
          tags: ['website'],
          note: 'Portafolio de Upwork',
          items: [
            { id: 'home', caption: 'Inicio', alt: 'La página de inicio de Shiplux: una portada con un camión y el titular Premier Vehicle Transport, Beyond Ordinary, un formulario de presupuesto de tres pasos y una cuadrícula de servicios de transporte de vehículos.' },
            { id: 'map', caption: 'Inicio: mapa de cobertura', alt: 'Una sección de la página de inicio: un mapa del mundo con grupos de puntos de envío y pestañas por región, y tres tarjetas sobre servicio, comunicación y precios.' },
            { id: 'blog', caption: 'Índice del blog', alt: 'El índice del blog: un artículo destacado, tarjetas de artículos, una lista de temas y una llamada a pedir presupuesto.' },
            { id: 'article', caption: 'Artículo del blog', alt: 'Un artículo del blog con barra para compartir, un índice de contenidos a la derecha y una llamada a pedir presupuesto.' },
            { id: 'service', caption: 'Página de servicio', alt: 'Una página de servicio de transporte cerrado de coches antiguos, con el formulario de presupuesto, una tabla comparativa de transporte abierto y cerrado y un índice de contenidos.' },
          ],
        },
      ],
      pending: 'Descripción por añadir.',
    },
    own: {
      heading: 'Software que construyo por mi cuenta.',
      body: [
        'Desarrollo aplicaciones que me facilitan el trabajo y me ayudan a ser más productivo. Cada una parte de una necesidad concreta de mi día a día, y la resuelvo con una solución a medida construida desde cero.',
        'Son siete: una extensión y su panel web que convierten reuniones en tareas, una app de presupuestos para Android, cuatro utilidades para macOS escritas en Swift y Rust, y una extensión que libera memoria del navegador. Las desarrollo con agentes de IA, como el resto de mi trabajo: yo decido qué hace cada una, reviso el resultado y la ejecuto antes de darla por buena.',
      ],
      shotsLabel: 'Capturas',
    },
    method: {
      heading: 'Trabajar con agentes de IA.',
      body: [
        'Desarrollo con la ayuda de agentes de IA y construyo la infraestructura que los rodea: ficheros de instrucciones, skills, hooks y flujos multiagente. Los agentes aceleran la escritura; el diseño, las decisiones, la revisión y comprobar el resultado en un navegador real siguen siendo míos.',
        'En el repositorio de los builders escribí el fichero CLAUDE.md, skills que enseñan a un agente los patrones del repositorio y un hook que bloquea los tokens escritos a mano antes de que se escriban o se suban. Para mi propio trabajo diseñé un flujo multiagente, con agentes de interfaz, lógica, QA y lectura barata. Reparte cada tarea al modelo según su dificultad, prueba en un navegador con Playwright y se niega a cerrar una sesión si se editó código sin visto bueno.',
        'Esta web se construyó con esa configuración, con las decisiones de diseño y la revisión de mi parte.',
      ],
    },
    exit: {
      heading: 'Escríbeme.',
      body: 'Para un puesto o para un proyecto. Leo todo.',
      label: 'Contacto',
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      upwork: 'Upwork',
      copy: 'Copiar dirección de correo',
      copied: 'Copiado',
    },
    footer: {
      rights: '© 2026 Luis Alejandro Zambrano Parra',
    },
    video: { play: 'Reproducir demo' },
    gallery: { label: 'Pantallas de', prev: 'Pantalla anterior', next: 'Pantalla siguiente', open: 'Ver página completa', close: 'Cerrar', counter: 'de' },
    theme: { label: 'Modo claro' },
  },
};

export function pathFor(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+/, '');
  const prefix = locale === 'en' ? '/' : '/es/';
  return `${prefix}${clean}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'es' : 'en';
}
