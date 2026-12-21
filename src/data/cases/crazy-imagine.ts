// Long-form case for the Crazy Imagine marketing site. Facts from git history and blame on the
// two repositories (landing front end and Strapi CMS), plus recordings of the public site.
// Not claimed: what is deployed at any moment (no deploy workflow in the repository), the
// author's job title or contract, or anything about the October 2026 branch being live.
import type { L, Section } from '../works';

export const crazyImagineCase: L<Section[]> = {
  en: [
    {
      heading: 'What it is',
      paragraphs: [
        'The marketing site of Crazy Imagine Software, a software development company. It runs in English and Spanish on Astro and Tailwind, with its content in a Strapi 4 CMS: home, services, projects, a blog with search, about, contact and landing pages. The site is still in development, and the clips on this page are recorded from the public version, crazyimagine.com.',
      ],
    },
    {
      heading: 'The motion',
      loops: true,
      paragraphs: [
        'There is no scroll-driven animation on the site: no parallax, no reveals on scroll, no page transitions. The motion lives in the interactions, written in CSS and Tailwind, and the only animation library is Swiper, for two carousels.',
      ],
      items: [
        'Service cards: on hover a dark panel slides down from the top of the card, an icon unfolds and the text turns white.',
        'Services menu: a blurred glass panel with seven services opens under the navigation link, and each item gets a green outline on hover.',
        'Navigation: an underline grows under each link on hover.',
        'Header: it turns into translucent glass once the page scrolls, so the hero image stays visible behind it.',
      ],
    },
    {
      heading: 'What I built',
      paragraphs: [
        'I have worked on the site since October 2024. I wrote the 2026 redesign of the front end, from the hero to the contact page, and the Google reviews endpoint in the CMS.',
      ],
      scope: [
        {
          area: 'Redesign',
          did: 'The new hero, home, services, projects, blog, about and contact pages, each with an English and a Spanish twin.',
        },
        {
          area: 'Motion',
          did: 'The service and feature cards, the translucent header, the slide-in mobile menu and the services menu, in CSS and Tailwind.',
        },
        {
          area: 'Landing pages',
          did: 'Scheduling, AI agents, lead magnet, custom software, staff augmentation and thank-you pages, each in two languages.',
        },
        {
          area: 'Blog search',
          did: 'A search box with a one-second debounce that sends the visitor to a results page rendered on each request and filtered by title in Strapi.',
        },
        {
          area: 'Google reviews',
          did: 'An endpoint in the Strapi CMS that reads the company’s reviews from the Google Business API, splits each comment into English and Spanish and feeds the reviews carousel when the site is built.',
        },
        {
          area: 'Forms and tracking',
          did: 'An embedded CRM form styled to match the brand, a tag manager, a social-scheduling script and site-verification tags.',
        },
        {
          area: 'Node upgrade',
          did: 'The front end on Node 24 LTS and the CMS on Node 22 with Strapi 4.26. The front-end change is merged on the development branch and not yet on main.',
        },
      ],
    },
    {
      heading: 'Decisions',
      points: [
        {
          title: 'Pages at build time, search on each request',
          body: 'Pages ask Strapi for their content when the site is built, so they are plain files when served. Only the search results page is rendered on each request, because what it shows depends on what the visitor typed.',
        },
        {
          title: 'One key to find a page in the other language',
          body: 'Every page in the CMS carries a shared key, so the language switch can find the same page in the other language instead of guessing from the slug.',
        },
        {
          title: 'Strapi queries that were rejected',
          body: 'Strapi 4 does not accept `fields: true` or media inside `fields`, so a set of queries failed. I corrected 24 files, in both languages.',
        },
      ],
    },
    {
      heading: 'Limits',
      paragraphs: [
        'The clips show the public site as it was when I recorded it. A few effects from my October 2026 work, such as the lift on project cards and the reveal on team cards, are only on my working branch and do not appear in them. I left the grid of client projects out of the recordings on purpose.',
        'Only one effect, the pulsing glow on the call to action of project pages, respects the reduced-motion setting. The hover effects and the carousels do not, and the carousels autoplay without a pause button. I would fix that before calling the motion finished.',
        'Part of my October 2026 work was developed with the help of Claude Code.',
      ],
    },
  ],
  es: [
    {
      heading: 'Qué es',
      paragraphs: [
        'La web de marketing de Crazy Imagine Software, una empresa de desarrollo de software. Funciona en inglés y en español sobre Astro y Tailwind, con el contenido en un CMS Strapi 4: inicio, servicios, proyectos, un blog con buscador, nosotros, contacto y landings. El sitio sigue en desarrollo, y los clips de esta página están grabados desde la versión pública, crazyimagine.com.',
      ],
    },
    {
      heading: 'El movimiento',
      loops: true,
      paragraphs: [
        'El sitio no tiene animaciones ligadas al scroll: ni parallax, ni apariciones al desplazarse, ni transiciones de página. El movimiento está en las interacciones, escrito en CSS y Tailwind, y la única librería de animación es Swiper, para dos carruseles.',
      ],
      items: [
        'Tarjetas de servicio: al pasar el ratón baja un panel oscuro desde arriba de la tarjeta, se despliega un icono y el texto pasa a blanco.',
        'Menú de servicios: un panel de cristal desenfocado con siete servicios se abre bajo el enlace de navegación, y cada elemento gana un contorno verde al pasar el ratón.',
        'Navegación: un subrayado crece bajo cada enlace al pasar el ratón.',
        'Cabecera: se vuelve de cristal translúcido en cuanto la página se desplaza, y la imagen del hero queda visible detrás.',
      ],
    },
    {
      heading: 'Qué construí',
      paragraphs: [
        'Trabajo en el sitio desde octubre de 2024. Escribí el rediseño de 2026 del front end, desde el hero hasta la página de contacto, y el endpoint de reseñas de Google en el CMS.',
      ],
      scope: [
        {
          area: 'Rediseño',
          did: 'El nuevo hero, y las páginas de inicio, servicios, proyectos, blog, nosotros y contacto, cada una con su gemela en inglés y en español.',
        },
        {
          area: 'Movimiento',
          did: 'Las tarjetas de servicios y de características, la cabecera translúcida, el menú móvil que entra de lado y el menú de servicios, en CSS y Tailwind.',
        },
        {
          area: 'Landings',
          did: 'Las páginas de agendamiento, agentes de IA, lead magnet, desarrollo a medida, staff augmentation y agradecimiento, cada una en dos idiomas.',
        },
        {
          area: 'Buscador del blog',
          did: 'Un cuadro de búsqueda con un retardo de un segundo que lleva a una página de resultados renderizada en cada petición y filtrada por título en Strapi.',
        },
        {
          area: 'Reseñas de Google',
          did: 'Un endpoint en el CMS Strapi que lee las reseñas de la empresa desde la API de Google Business, separa cada comentario en inglés y español y alimenta el carrusel de reseñas al construir el sitio.',
        },
        {
          area: 'Formularios y seguimiento',
          did: 'Un formulario incrustado del CRM con los estilos de la marca, un gestor de etiquetas, un script de programación social y etiquetas de verificación del sitio.',
        },
        {
          area: 'Actualización de Node',
          did: 'El front end en Node 24 LTS y el CMS en Node 22 con Strapi 4.26. El cambio del front end está integrado en la rama de desarrollo y aún no en main.',
        },
      ],
    },
    {
      heading: 'Decisiones',
      points: [
        {
          title: 'Páginas al construir, búsqueda en cada petición',
          body: 'Las páginas piden su contenido a Strapi cuando se construye el sitio, así que se sirven como ficheros estáticos. Solo la página de resultados de búsqueda se renderiza en cada petición, porque lo que muestra depende de lo que escribió el visitante.',
        },
        {
          title: 'Una clave para encontrar la página en el otro idioma',
          body: 'Cada página del CMS lleva una clave compartida, así que el selector de idioma encuentra la misma página en el otro idioma en vez de adivinarla a partir del slug.',
        },
        {
          title: 'Consultas de Strapi que se rechazaban',
          body: 'Strapi 4 no admite `fields: true` ni medios dentro de `fields`, así que fallaban varias consultas. Corregí 24 ficheros, en los dos idiomas.',
        },
      ],
    },
    {
      heading: 'Límites',
      paragraphs: [
        'Los clips muestran el sitio público tal como estaba cuando lo grabé. Algunos efectos de mi trabajo de octubre de 2026, como el levantamiento de las tarjetas de proyecto y el velo de las tarjetas del equipo, solo están en mi rama de trabajo y no aparecen en ellos. Dejé fuera de las grabaciones, a propósito, la cuadrícula de proyectos de clientes.',
        'Solo un efecto, el brillo pulsante del botón de la llamada a la acción de las fichas de proyecto, respeta el ajuste de movimiento reducido. Los efectos al pasar el ratón y los carruseles no lo respetan, y los carruseles avanzan solos sin botón de pausa. Lo arreglaría antes de dar el movimiento por terminado.',
        'Parte de mi trabajo de octubre de 2026 la desarrollé con ayuda de Claude Code.',
      ],
    },
  ],
};
