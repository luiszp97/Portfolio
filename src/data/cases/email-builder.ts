// Long-form case for the AI email builder. Facts from git history and blame on the builders'
// repository (HEAD of the owner's branch, not the working tree). The API rows come from his commits
// merged on the API's develop branch. Production status: unknown, not claimed.
import type { L, Section } from '../works';

export const emailBuilderCase: L<Section[]> = {
  en: [
    {
      heading: 'What it does',
      paragraphs: [
        'A marketer describes a newsletter and the AI writes it as sections of table-based HTML. The builder then lets them keep editing: click any text, image or button on the canvas, or ask the assistant for a change in the chat. Phone and tablet previews are one click away and the result exports as email-safe HTML.',
      ],
    },
    {
      heading: 'What I built',
      paragraphs: [
        'I built the builder from its first screen on 10 June 2026 to its integration in the campaign wizard in December. The model that writes the emails runs in the back end; the builder is its client and the place where the result is edited. In that back end, an API in NestJS with MongoDB, I built the generation of animated GIFs.',
      ],
      scope: [
        {
          area: 'Page and canvas',
          did: 'The page, the section canvas, the block toolbar and the drawers.',
        },
        {
          area: 'Shadow DOM and overlays',
          did: 'Each section renders in its own open Shadow DOM so the email’s CSS cannot leak into the app. The edit overlays sit on a separate layer above it, never inside the email’s nodes, and clicks on links are cancelled.',
        },
        {
          area: 'Document model',
          did: 'An index that finds the editable fields in the HTML the model returns (text, images, buttons, backgrounds, groups of cards) and a patcher that changes a single node by its id.',
        },
        {
          area: 'Assistant and AI bar',
          did: 'The edit bar, the chat panel, the generating loader and the logic that applies an AI answer as one undoable step.',
        },
        {
          area: 'AI job protocol',
          did: 'The client: post a job, wait for a socket event, poll as a fallback, give up after six minutes, and show a message of its own when the account has no credits.',
        },
        {
          area: 'Safety',
          did: 'DOMPurify sanitising, unsubscribe-link enforcement, validation that rejects `javascript:` links on buttons, and links blocked inside previews.',
        },
        {
          area: 'Preview and export',
          did: 'One function builds the exported HTML, and the previews use it, so what you preview is what you export. Previews run in an iframe at 700, tablet and 375 px widths.',
        },
        {
          area: 'Embed and integration',
          did: 'The builder runs in an iframe inside the main app’s campaign wizard, talking through postMessage with a checked origin. I wrote the contract down in its own document.',
        },
        {
          area: 'API: animated GIFs',
          did: 'The AI describes an animation as JSON. The server validates it, works out the layout, renders the frames with sharp and hosts the file. I wrote the rendering engine, the service, the MongoDB model and repository, and the tests.',
        },
        {
          area: 'API: grids and columns',
          did: 'The instructions the AI follows to lay out cards in rows with spacing, and a check that rejects columns too wide for the email and returns the width that fits, so the model corrects itself.',
        },
        {
          area: 'Languages and accessibility',
          did: '140 strings in five languages. The five modals manage focus, close on Escape and respect reduced motion.',
        },
        {
          area: 'Tests and docs',
          did: '48 test files, written together with the code. The module document was kept up to date with every change.',
        },
      ],
    },
    {
      heading: 'Decisions',
      points: [
        {
          title: 'The editor works out what is editable',
          body: 'The back end sends free HTML with no markers. The index detects the fields and the groups of cards itself, so the back end tags nothing and any model output stays editable.',
        },
        {
          title: 'AI edits replace whole sections, as one undoable step',
          body: 'The back end returns every section, changed or not. The builder commits only when something actually changed, locks and blurs the canvas while the AI works, and keeps the last five versions for undo.',
        },
        {
          title: 'Overlays live beside the email, not in it',
          body: 'Edit controls are drawn on a stage layer over the section, so the saved and exported HTML never carries editor markup.',
        },
        {
          title: 'One place formats the output',
          body: 'Preview, copy and export all go through the same function, which is the only place that decides what the final HTML looks like.',
        },
        {
          title: 'Nothing from outside is trusted',
          body: 'HTML is sanitised before it is injected, messages from the host are accepted only from the allowed origin, and button links are validated before they are saved.',
        },
      ],
    },
    {
      heading: 'Problems I solved',
      points: [
        {
          title: 'Outlook-only styles vanished when a text or a button was edited',
          body: 'The `mso-*` properties disappeared because the style attribute was rewritten through the browser’s style API, which drops what it does not know. I edit the attribute as text now, with a 227-line test file for it.',
        },
        {
          title: 'A linked banner showed up as a “button without a destination”',
          body: 'Every anchor was indexed as a button. Only anchors that contain nothing but text are buttons now, so linked images and GIFs stay images.',
        },
        {
          title: '“Add card” overflowed the row',
          body: 'There was no reflow when a card was added or removed. A card manager now redistributes them, covered by a test file of more than 1,300 lines.',
        },
        {
          title: 'The edit bar covered small text',
          body: 'It was pinned four pixels from the corner, so it hid 11 to 16 px text and overlapped other actions on narrow canvases. It is positioned by measuring the target now, with a 624-line test file.',
        },
        {
          title: 'The image gallery asked for the wrong project’s files',
          body: 'It used the owner from the session handoff instead of the project of the campaign being edited.',
        },
      ],
    },
    {
      heading: 'Limits',
      paragraphs: [
        'The rules for email HTML that Outlook and other clients need live in the back end, not here. I did not write the generator itself; my part there, from December, is the animated GIFs, the card grids with spacing and the column width check, merged on the development branch. The test count is a static search, about 588 cases; I have not run a coverage report.',
        'I cannot say whether the builder has reached customers; I am describing what the code does. I developed it with the help of Claude Code. The recording runs locally with canned AI answers and a made-up email: no credits are spent and nothing is sent.',
      ],
    },
  ],
  es: [
    {
      heading: 'Qué hace',
      paragraphs: [
        'Una persona de marketing describe una newsletter y la IA la escribe como secciones de HTML en tablas. El builder permite seguir editando: se hace clic en cualquier texto, imagen o botón del lienzo, o se pide un cambio al asistente en el chat. Las vistas previas de móvil y tablet están a un clic y el resultado se exporta como HTML apto para correo.',
      ],
    },
    {
      heading: 'Qué construí',
      paragraphs: [
        'Construí el builder desde su primera pantalla, el 10 de junio de 2026, hasta su integración en el asistente de campañas en diciembre. El modelo que escribe los emails corre en el back; el builder es su cliente y el lugar donde se edita el resultado. En ese back, una API en NestJS con MongoDB, construí la generación de GIF animados.',
      ],
      scope: [
        {
          area: 'Página y lienzo',
          did: 'La página, el lienzo de secciones, la barra de bloque y los paneles laterales.',
        },
        {
          area: 'Shadow DOM y overlays',
          did: 'Cada sección se pinta en su propio Shadow DOM abierto para que el CSS del email no se filtre a la app. Los controles de edición van en una capa aparte por encima, nunca dentro de los nodos del email, y los clics en enlaces se cancelan.',
        },
        {
          area: 'Modelo del documento',
          did: 'Un índice que encuentra los campos editables en el HTML que devuelve el modelo (textos, imágenes, botones, fondos, grupos de tarjetas) y un aplicador que cambia un solo nodo por su id.',
        },
        {
          area: 'Asistente y barra de IA',
          did: 'La barra de edición, el panel de chat, el loader de generación y la lógica que aplica una respuesta de la IA como un solo paso deshacible.',
        },
        {
          area: 'Protocolo de jobs de IA',
          did: 'El cliente: lanzar un job, esperar un evento por socket, consultar periódicamente como respaldo, rendirse a los seis minutos y mostrar un mensaje propio cuando la cuenta no tiene créditos.',
        },
        {
          area: 'Seguridad',
          did: 'Sanitizado con DOMPurify, obligatoriedad del enlace de baja, validación que rechaza enlaces `javascript:` en los botones y enlaces bloqueados dentro de las vistas previas.',
        },
        {
          area: 'Vista previa y exportación',
          did: 'Una sola función construye el HTML exportado y las vistas previas la usan, así que lo que previsualizas es lo que exportas. Las vistas previas van en un iframe a 700 px, tablet y 375 px.',
        },
        {
          area: 'Embed e integración',
          did: 'El builder corre en un iframe dentro del asistente de campañas de la aplicación principal y habla por postMessage con origen comprobado. Dejé el contrato escrito en su propio documento.',
        },
        {
          area: 'API: GIF animados',
          did: 'La IA describe una animación en JSON. El servidor la valida, calcula la composición, renderiza los fotogramas con sharp y aloja el fichero. Escribí el motor de render, el servicio, el modelo y el repositorio en MongoDB, y los tests.',
        },
        {
          area: 'API: rejillas y columnas',
          did: 'Las instrucciones que sigue la IA para colocar tarjetas en filas con espaciado, y una comprobación que rechaza las columnas que no caben en el email y devuelve el ancho que sí cabe, para que el modelo se corrija.',
        },
        {
          area: 'Idiomas y accesibilidad',
          did: '140 cadenas en cinco idiomas. Los cinco modales gestionan el foco, se cierran con Escape y respetan el movimiento reducido.',
        },
        {
          area: 'Tests y docs',
          did: '48 ficheros de test, escritos junto al código. El documento del módulo se mantuvo al día con cada cambio.',
        },
      ],
    },
    {
      heading: 'Decisiones',
      points: [
        {
          title: 'El editor deduce qué es editable',
          body: 'El back envía HTML libre sin marcas. El índice detecta solo los campos y los grupos de tarjetas, así que el back no etiqueta nada y cualquier salida del modelo sigue siendo editable.',
        },
        {
          title: 'Las ediciones de IA reemplazan secciones enteras, en un solo paso deshacible',
          body: 'El back devuelve todas las secciones, hayan cambiado o no. El builder confirma el cambio solo si algo cambió de verdad, bloquea y difumina el lienzo mientras trabaja la IA, y guarda las últimas cinco versiones para deshacer.',
        },
        {
          title: 'Los overlays viven junto al email, no dentro',
          body: 'Los controles de edición se dibujan en una capa sobre la sección, así que el HTML guardado y exportado nunca lleva marcas del editor.',
        },
        {
          title: 'Un solo sitio da formato a la salida',
          body: 'Vista previa, copia y exportación pasan por la misma función, que es el único lugar que decide cómo queda el HTML final.',
        },
        {
          title: 'No se confía en nada de fuera',
          body: 'El HTML se sanea antes de inyectarlo, los mensajes del anfitrión solo se aceptan del origen permitido y los enlaces de los botones se validan antes de guardarlos.',
        },
      ],
    },
    {
      heading: 'Problemas que resolví',
      points: [
        {
          title: 'Los estilos solo para Outlook desaparecían al editar un texto o un botón',
          body: 'Las propiedades `mso-*` se perdían porque el atributo style se reescribía con la API de estilos del navegador, que descarta lo que no conoce. Ahora edito el atributo como texto, con un fichero de test de 227 líneas.',
        },
        {
          title: 'Un banner con enlace aparecía como «botón sin destino»',
          body: 'Todo ancla se indexaba como botón. Ahora solo son botones los anclas que contienen únicamente texto, así que las imágenes y los GIF con enlace siguen siendo imágenes.',
        },
        {
          title: '«Añadir tarjeta» desbordaba la fila',
          body: 'No había reflujo al añadir o quitar una tarjeta. Ahora un gestor de tarjetas las redistribuye, con un fichero de test de más de 1.300 líneas.',
        },
        {
          title: 'La barra de edición tapaba textos pequeños',
          body: 'Estaba fija a cuatro píxeles de la esquina, así que ocultaba textos de 11 a 16 px y se solapaba con otras acciones en lienzos estrechos. Ahora se coloca midiendo el objetivo, con un fichero de test de 624 líneas.',
        },
        {
          title: 'La galería de imágenes pedía los archivos del proyecto equivocado',
          body: 'Usaba el propietario del traspaso de sesión en vez del proyecto de la campaña que se estaba editando.',
        },
      ],
    },
    {
      heading: 'Límites',
      paragraphs: [
        'Las reglas del HTML de correo que necesitan Outlook y otros clientes viven en el back, no aquí. El generador en sí no lo escribí yo; mi parte ahí, de diciembre, son los GIF animados, las rejillas de tarjetas con separación y la comprobación del ancho de las columnas, integrados en la rama de desarrollo. El recuento de tests es una búsqueda estática, unos 588 casos; no he ejecutado un informe de cobertura.',
        'No puedo decir si el builder ha llegado a clientes; describo lo que hace el código. Lo desarrollé con ayuda de Claude Code. La grabación se hace en local con respuestas de IA enlatadas y un email inventado: no se gastan créditos y no se envía nada.',
      ],
    },
  ],
};
