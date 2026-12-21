// Long-form case for the e-signature module. Facts from git history and blame on the main app's
// repository, measured on origin/main (the work branch is two commits ahead). Not claimed: customer use (unknown).
import type { L, Section } from '../works';

export const eSignatureCase: L<Section[]> = {
  en: [
    {
      heading: 'What it does',
      paragraphs: [
        'A requester uploads a PDF, adds signers from the CRM, places signature boxes on the pages and sends the request by email or WhatsApp. The signer opens a public page, signs by drawing, typing, uploading an image or using the webcam, and confirms. Requests can be filtered, grouped in folders, reused as templates and followed on an event timeline.',
      ],
    },
    {
      heading: 'What I built',
      paragraphs: [
        'I started the module in April 2024 with its first screen, the requests dashboard, and have built on it ever since. It covers the whole front end of the request flow: the wizard, the editor over the PDF, the public page where the signer signs, the dashboard, templates, the detail view and the timeline.',
      ],
      scope: [
        {
          area: 'Four-step wizard',
          did: 'Upload, signers with validation, field placement, delivery and security options.',
        },
        {
          area: 'Field editor over the PDF',
          did: 'Placing, dragging, resizing and removing signature boxes, with each box stored at the width it was drawn at.',
        },
        {
          area: 'Public signer flow',
          did: 'Drawn, typed (five fonts), cropped-image and webcam signatures with a camera switch; a code by email or WhatsApp with a resend delay that doubles; scrolling to the end and accepting the terms; rejection with a reason.',
        },
        {
          area: 'Requests dashboard',
          did: 'Filter drawer, date presets, search with a 500 ms debounce, folders and a multi-select ZIP download built in the browser.',
        },
        {
          area: 'Templates, detail and timeline',
          did: 'Reusable templates, the request detail view and the event timeline.',
        },
        {
          area: 'State, services and types',
          did: 'The Redux slice with its thunks, the API layer and the interfaces.',
        },
        {
          area: 'Languages',
          did: 'Five languages through next-intl, and the strings I needed as I built each screen.',
        },
        {
          area: 'Tests',
          did: '38 test files and 353 test cases, all written between 11 November and 14 December 2026.',
        },
        {
          area: 'Docs',
          did: '20 files: ten dated pairs of a Markdown and a self-contained HTML document, each with a changelog and a section of decisions and gotchas.',
        },
        {
          area: 'Merge tags and Word upload',
          did: 'Built end to end, and switched off behind flags marked for release.',
        },
      ],
    },
    {
      heading: 'Decisions',
      points: [
        {
          title: 'A box is stored where it was drawn, and only painting scales it',
          body: 'Each box keeps its position in pixels of the width it was drawn at (350, 600 or 1000). The saved state is never rescaled; only what is painted is. The rule is written down in the module’s docs, and a test checks that reopening a draft with its own output changes nothing.',
        },
        {
          title: 'The sender chooses how strong the check is',
          body: 'The security step lets the sender pick no code, or a code by email or WhatsApp. On the signer’s side the page denies rejected, expired and draft requests, and signing needs scrolling to the end and accepting the terms. Enforcement itself sits in the back end.',
        },
        {
          title: 'Heavy libraries load only when needed',
          body: 'The Word-to-PDF libraries are imported lazily, so they cost nothing for anyone who is not using that path.',
        },
        {
          title: 'Tests as the spec',
          body: 'The suites describe behaviour in plain sentences: the file selector outside local development offers PDF only, the real filter drawer renders with the real catalogues in all five languages, a reopened draft keeps its geometry.',
        },
        {
          title: 'State follows the repository’s direction',
          body: 'Wizard drafts and dashboard data live in a Redux slice; newer server calls follow the repository’s service and hook pattern. The split is a direction, not a clean line.',
        },
      ],
    },
    {
      heading: 'Problems I solved',
      points: [
        {
          title: 'A signature shrank to 0.6 every time a draft was reopened',
          body: 'An effect rescaled the box to the viewport without updating the width it had been measured against. Separately, a fast “Next” saved boxes of 0×0, because a ResizeObserver measured the document while it was still hidden. I fixed both with regression tests and added them as two rules to the review checklist.',
        },
        {
          title: 'Every text field came out the same size',
          body: 'An effect overwrote the saved size on mount and the state started at a fixed value, so the signer and the PDF both saw one size. The fix starts from the saved size and scales only what is painted.',
        },
        {
          title: 'Pagination ignored the filters, and search text broke the URL',
          body: 'The page count used the unfiltered total, and the query string was concatenated without encoding, so `&`, `+` and accents corrupted it. The count uses the filtered total now and the query is built with `URLSearchParams`.',
        },
        {
          title: 'A reopened draft showed an empty name and linked to `/validation/undefined`',
          body: 'The guest list hides the signer’s token and email, and the code matched signers by email. A new endpoint returns the signer’s detail, matching is by signer id, and both cases have tests.',
        },
        {
          title: 'Clicks on the PDF placed boxes in the wrong spot',
          body: 'The pointer offsets were relative to a nested layer of the PDF viewer, not to the element that was clicked. Reading them against that element’s own bounding rectangle fixed it.',
        },
      ],
    },
    {
      heading: 'Limits',
      paragraphs: [
        'The module had no tests for its first 19 months; its 38 test files date from 11 November to 14 December 2026. The Word-to-PDF converter and the merge tags are built and switched off with a release note on them; the back end ignored the merge-tag type at first and I do not know its status now. A check of the message catalogue against a real ICU message formatter exists only on a branch that is not merged yet. Accessibility is not a strength of this module and I am not claiming it.',
        'I cannot say whether the module is used by customers; I am describing what the code does. I developed the tests and the docs with the help of Claude Code. The recording uses a sample contract between fictional parties, run locally, and nothing is sent.',
      ],
    },
  ],
  es: [
    {
      heading: 'Qué hace',
      paragraphs: [
        'Quien solicita sube un PDF, añade firmantes desde el CRM, coloca casillas de firma en las páginas y envía la solicitud por email o WhatsApp. El firmante abre una página pública, firma dibujando, escribiendo, subiendo una imagen o con la cámara, y confirma. Las solicitudes se pueden filtrar, agrupar en carpetas, reutilizar como plantillas y seguir en una línea de tiempo de eventos.',
      ],
    },
    {
      heading: 'Qué construí',
      paragraphs: [
        'Empecé el módulo en abril de 2024 con su primera pantalla, el panel de solicitudes, y he seguido construyendo sobre él desde entonces. Cubre todo el front end del flujo de solicitudes: el asistente, el editor sobre el PDF, la página pública donde firma quien recibe el documento, el panel, las plantillas, la vista de detalle y la línea de tiempo.',
      ],
      scope: [
        {
          area: 'Asistente de cuatro pasos',
          did: 'Subida, firmantes con validación, colocación de campos, opciones de envío y de seguridad.',
        },
        {
          area: 'Editor de campos sobre el PDF',
          did: 'Colocar, arrastrar, redimensionar y quitar casillas de firma, guardando cada casilla con el ancho con el que se dibujó.',
        },
        {
          area: 'Experiencia pública del firmante',
          did: 'Firma dibujada, escrita (cinco fuentes), con imagen recortada y con webcam con cambio de cámara; código por email o WhatsApp con un retardo de reenvío que se duplica; llegar al final y aceptar los términos; rechazo con motivo.',
        },
        {
          area: 'Panel de solicitudes',
          did: 'Cajón de filtros, rangos de fecha, búsqueda con debounce de 500 ms, carpetas y descarga múltiple en ZIP construida en el navegador.',
        },
        {
          area: 'Plantillas, detalle y línea de tiempo',
          did: 'Plantillas reutilizables, la vista de detalle de la solicitud y la línea de tiempo de eventos.',
        },
        {
          area: 'Estado, servicios y tipos',
          did: 'El slice de Redux con sus thunks, la capa de API y las interfaces.',
        },
        {
          area: 'Idiomas',
          did: 'Cinco idiomas con next-intl, y las cadenas que necesité al construir cada pantalla.',
        },
        {
          area: 'Tests',
          did: '38 ficheros de test y 353 casos, escritos entre el 11 de noviembre y el 14 de diciembre de 2026.',
        },
        {
          area: 'Docs',
          did: '20 ficheros: diez pares fechados de un documento Markdown y otro HTML autocontenido, cada uno con un registro de cambios y una sección de decisiones y trampas.',
        },
        {
          area: 'Etiquetas de combinación y subida de Word',
          did: 'Construidas de principio a fin y desactivadas detrás de flags marcados para release.',
        },
      ],
    },
    {
      heading: 'Decisiones',
      points: [
        {
          title: 'Una casilla se guarda donde se dibujó, y solo el pintado la escala',
          body: 'Cada casilla guarda su posición en píxeles del ancho con el que se dibujó (350, 600 o 1000). El estado guardado nunca se reescala; solo lo que se pinta. La regla está escrita en los docs del módulo, y un test comprueba que reabrir un borrador con su propia salida no cambia nada.',
        },
        {
          title: 'Quien envía elige la fuerza de la comprobación',
          body: 'El paso de seguridad deja elegir sin código, o código por email o WhatsApp. Del lado del firmante, la página deniega solicitudes rechazadas, caducadas y en borrador, y firmar exige llegar al final y aceptar los términos. La aplicación efectiva está en el back.',
        },
        {
          title: 'Las librerías pesadas se cargan solo cuando hacen falta',
          body: 'Las librerías de Word a PDF se importan de forma diferida, así que no cuestan nada a quien no usa ese camino.',
        },
        {
          title: 'Tests como especificación',
          body: 'Las suites describen el comportamiento en frases: fuera del desarrollo local el selector de ficheros ofrece solo PDF, el cajón de filtros real se pinta con los catálogos reales en los cinco idiomas, un borrador reabierto conserva su geometría.',
        },
        {
          title: 'El estado sigue la dirección del repositorio',
          body: 'Los borradores del asistente y los datos del panel viven en un slice de Redux; las llamadas al servidor más nuevas siguen el patrón de servicio y hook del repositorio. La división es una dirección, no una línea limpia.',
        },
      ],
    },
    {
      heading: 'Problemas que resolví',
      points: [
        {
          title: 'Una firma se encogía a 0,6 cada vez que se reabría un borrador',
          body: 'Un efecto reescalaba la casilla al viewport sin actualizar el ancho con el que se había medido. Por separado, un «Siguiente» rápido guardaba casillas de 0×0, porque un ResizeObserver medía el documento mientras seguía oculto. Corregí los dos con tests de regresión y los añadí como dos reglas a la lista de revisión.',
        },
        {
          title: 'Todos los campos de texto salían del mismo tamaño',
          body: 'Un efecto sobrescribía el tamaño guardado al montar y el estado empezaba en un valor fijo, así que el firmante y el PDF veían un solo tamaño. La corrección parte del tamaño guardado y escala solo lo que se pinta.',
        },
        {
          title: 'La paginación ignoraba los filtros y el texto de búsqueda rompía la URL',
          body: 'El recuento de páginas usaba el total sin filtrar, y la cadena de consulta se concatenaba sin codificar, de modo que `&`, `+` y los acentos la corrompían. Ahora el recuento usa el total filtrado y la consulta se construye con `URLSearchParams`.',
        },
        {
          title: 'Un borrador reabierto mostraba un nombre vacío y enlazaba a `/validation/undefined`',
          body: 'La lista para invitados oculta el token y el email del firmante, y el código emparejaba firmantes por email. Un endpoint nuevo devuelve el detalle del firmante, se empareja por id de firmante y ambos casos tienen tests.',
        },
        {
          title: 'Los clics sobre el PDF colocaban las casillas en el sitio equivocado',
          body: 'Los desplazamientos del puntero eran relativos a una capa anidada del visor de PDF y no al elemento pulsado. Leerlos contra el rectángulo de ese mismo elemento lo arregló.',
        },
      ],
    },
    {
      heading: 'Límites',
      paragraphs: [
        'El módulo no tuvo tests durante sus primeros 19 meses; sus 38 ficheros de test datan del 11 de noviembre al 14 de diciembre de 2026. El conversor de Word a PDF y las etiquetas de combinación están construidos y desactivados con una nota de release; el back ignoró al principio el tipo de etiqueta y no sé en qué estado está ahora. Una comprobación del catálogo de mensajes contra un formateador ICU real existe solo en una rama que aún no está fusionada. La accesibilidad no es un punto fuerte de este módulo y no la reclamo.',
        'No puedo decir si el módulo lo usan clientes; describo lo que hace el código. Desarrollé los tests y los docs con ayuda de Claude Code. La grabación usa un contrato de ejemplo entre partes ficticias, ejecutado en local, y no se envía nada.',
      ],
    },
  ],
};
