// Long-form case for the AI landing editor. Facts from git history and blame on the builders'
// repository (HEAD of the owner's branch, not the working tree). Production status: unknown, not claimed.
import type { L, Section } from '../works';

export const aiLandingsCase: L<Section[]> = {
  en: [
    {
      heading: 'What it does',
      paragraphs: [
        'A user describes a landing page in a chat and the AI writes it as sections of HTML plus a list of editable fields. The editor shows it on a live canvas where each field can be edited in place or changed by asking again. It has undo, a desktop, tablet and mobile preview and an export that matches what the canvas shows.',
      ],
    },
    {
      heading: 'What I built',
      paragraphs: [
        'I designed and built the editor. I started it on 16 June 2026 with a first prototype in the browser, which I later replaced. The generator that writes the pages runs in the back end; the editor is its client and everything the user sees and edits.',
      ],
      scope: [
        {
          area: 'Page and builder',
          did: 'The page, the builder shell, the preview bar and the section toolbar.',
        },
        {
          area: 'Canvas and overlays',
          did: 'The renderer that shows each section’s sanitised HTML and puts edit controls on every field the generator marked as editable.',
        },
        {
          area: 'AI job protocol',
          did: 'The client: post a job, wait for a socket event, poll as a fallback, and replace the section list as one undoable step. Saving a landing and restoring it from the back end.',
        },
        {
          area: 'Chat and first screen',
          did: 'The chat panel, the generating loader and the initial view where the page begins.',
        },
        {
          area: 'Document model',
          did: 'Patching a single field by its id on a template copy of the section, and managing groups of cards.',
        },
        {
          area: 'Export, sanitising and fonts',
          did: 'DOMPurify sanitising, the export that matches the canvas and the loading of the fonts the AI picks.',
        },
        {
          area: 'Store and session',
          did: 'The Zustand store with a five-version undo history, and the receiving side of the session handoff.',
        },
        {
          area: 'Languages, tests and docs',
          did: '198 strings in five languages, seven test files and a short module document.',
        },
      ],
    },
    {
      heading: 'Decisions',
      points: [
        {
          title: 'Here the back end declares what is editable',
          body: 'The generator sends a list of editable fields next to the HTML, each tied to an element id. The editor does not have to guess, which is the opposite choice from the email builder, where the HTML arrives unmarked.',
        },
        {
          title: 'AI edits replace the whole section list, as one undo step',
          body: 'The editor sends the message, the conversation so far, the visual style and the current blocks, and receives the full list back. That list replaces the old one in a single commit.',
        },
        {
          title: 'A sandboxed preview instead of a Shadow DOM',
          body: 'The canvas injects sanitised HTML. The responsive preview is an iframe with link navigation blocked, and the export loads the AI’s fonts with an import so it looks like the canvas.',
        },
        {
          title: 'From a browser prototype to server-side generation',
          body: 'In June the editor started with fixed tools and calls to the model from the browser. In September I rewrote it around free-form sections and wrote the guide that describes how generation should move to the back end.',
        },
        {
          title: 'The job socket authenticates with the user’s token',
          body: 'The socket used to be opened with a user id that the client stored and sent. It now sends the user’s token in the handshake and reconnects when the user changes. The server then takes the identity only from that token.',
        },
      ],
    },
    {
      heading: 'Problems I solved',
      points: [
        {
          title: 'The AI picked fonts the canvas did not have',
          body: 'Only about 40 fonts were preloaded, so when the model chose another the canvas showed a fallback while the preview and the published page loaded it. The canvas now injects the same font import the export uses.',
        },
        {
          title: 'The edit buttons broke after saving a text',
          body: 'The rich-text editor wrapped the text in a paragraph, and the node that carried the field id split in two when the section was parsed again. I unwrap that paragraph now, so the buttons survive a save.',
        },
        {
          title: 'Restoring a large landing failed',
          body: 'The response was cut off with a content-length mismatch. Restoring now makes two requests in parallel.',
        },
        {
          title: 'The bar hid the buttons of a full-width hero',
          body: 'Both sat in the same corner and the toolbar covered the “Change” button. The group of edit buttons now slides to the left of the toolbar when it would land under it, with tests.',
        },
        {
          title: 'The job socket trusted a user id sent by the client',
          body: 'That id came from the handoff and was stored in the browser, so a client could name any user. I changed the front end to send the user’s token in the handshake. The server then takes the identity only from the token.',
        },
      ],
    },
    {
      heading: 'Limits',
      paragraphs: [
        'About 700 of the lines I wrote are the first prototype and are no longer used. The tests are thin: seven files and about 34 cases, none for the socket, the store or the export. The old README is out of date, as the module’s own document admits.',
        'I cannot say whether the editor has reached customers; I am describing what the code does. I developed the module with the help of Claude Code. The recording runs locally with canned AI answers and a made-up landing: no credits are spent and nothing is saved.',
      ],
    },
  ],
  es: [
    {
      heading: 'Qué hace',
      paragraphs: [
        'Quien lo usa describe una landing en un chat y la IA la escribe como secciones de HTML más una lista de campos editables. El editor la muestra en un lienzo en vivo donde cada campo se puede editar en su sitio o cambiar pidiéndolo de nuevo. Tiene deshacer, vista previa de escritorio, tablet y móvil, y una exportación que coincide con lo que muestra el lienzo.',
      ],
    },
    {
      heading: 'Qué construí',
      paragraphs: [
        'Diseñé y construí el editor. Lo empecé el 16 de junio de 2026 con un primer prototipo en el navegador, que luego sustituí. El generador que escribe las páginas corre en el back; el editor es su cliente y todo lo que el usuario ve y edita.',
      ],
      scope: [
        {
          area: 'Página y builder',
          did: 'La página, la estructura del builder, la barra de vista previa y la barra de herramientas de sección.',
        },
        {
          area: 'Lienzo y overlays',
          did: 'El renderizador que muestra el HTML saneado de cada sección y pone controles de edición en cada campo que el generador marcó como editable.',
        },
        {
          area: 'Protocolo de jobs de IA',
          did: 'El cliente: lanzar un job, esperar un evento por socket, consultar periódicamente como respaldo y reemplazar la lista de secciones en un solo paso deshacible. Guardar una landing y restaurarla desde el back.',
        },
        {
          area: 'Chat y primera pantalla',
          did: 'El panel de chat, el loader de generación y la vista inicial donde empieza la página.',
        },
        {
          area: 'Modelo del documento',
          did: 'Aplicar un cambio a un solo campo por su id sobre una copia de la sección en un template, y gestionar grupos de tarjetas.',
        },
        {
          area: 'Exportación, saneado y fuentes',
          did: 'Saneado con DOMPurify, la exportación que coincide con el lienzo y la carga de las fuentes que elige la IA.',
        },
        {
          area: 'Store y sesión',
          did: 'El store de Zustand con un historial de cinco versiones y el lado receptor del traspaso de sesión.',
        },
        {
          area: 'Idiomas, tests y docs',
          did: '198 cadenas en cinco idiomas, siete ficheros de test y un documento breve del módulo.',
        },
      ],
    },
    {
      heading: 'Decisiones',
      points: [
        {
          title: 'Aquí el back declara qué es editable',
          body: 'El generador envía una lista de campos editables junto al HTML, cada uno ligado al id de un elemento. El editor no tiene que adivinar, que es la elección contraria a la del builder de emails, donde el HTML llega sin marcas.',
        },
        {
          title: 'Las ediciones de IA reemplazan la lista entera de secciones, en un solo paso de deshacer',
          body: 'El editor envía el mensaje, la conversación hasta ese momento, el estilo visual y los bloques actuales, y recibe la lista completa de vuelta. Esa lista sustituye a la anterior en un solo commit.',
        },
        {
          title: 'Una vista previa aislada en vez de un Shadow DOM',
          body: 'El lienzo inyecta HTML saneado. La vista previa responsive es un iframe con la navegación de enlaces bloqueada, y la exportación carga las fuentes de la IA con un import para que se vea como el lienzo.',
        },
        {
          title: 'De un prototipo en el navegador a la generación en servidor',
          body: 'En junio el editor empezó con herramientas fijas y llamadas al modelo desde el navegador. En septiembre lo reescribí en torno a secciones libres y escribí la guía que describe cómo debía pasar la generación al back.',
        },
        {
          title: 'El socket de jobs se autentica con el token del usuario',
          body: 'Antes el socket se abría con un id de usuario que el cliente guardaba y enviaba. Ahora envía el token del usuario en el handshake y se reconecta cuando cambia el usuario. El servidor toma entonces la identidad solo de ese token.',
        },
      ],
    },
    {
      heading: 'Problemas que resolví',
      points: [
        {
          title: 'La IA elegía fuentes que el lienzo no tenía',
          body: 'Solo había unas 40 fuentes precargadas, así que cuando el modelo elegía otra el lienzo mostraba una de respaldo mientras la vista previa y la página publicada sí la cargaban. Ahora el lienzo inyecta el mismo import de fuentes que usa la exportación.',
        },
        {
          title: 'Los botones de edición se rompían tras guardar un texto',
          body: 'El editor de texto enriquecido envolvía el texto en un párrafo, y el nodo que llevaba el id del campo se partía en dos al volver a analizar la sección. Ahora desenvuelvo ese párrafo, así que los botones sobreviven a un guardado.',
        },
        {
          title: 'Restaurar una landing grande fallaba',
          body: 'La respuesta se cortaba con un desajuste de content-length. Ahora restaurar hace dos peticiones en paralelo.',
        },
        {
          title: 'La barra tapaba los botones de un hero a ancho completo',
          body: 'Ambos ocupaban la misma esquina y la barra tapaba el botón «Cambiar». Ahora el grupo de botones de edición se desplaza a la izquierda de la barra cuando quedaría debajo, con tests.',
        },
        {
          title: 'El socket de jobs confiaba en un id de usuario enviado por el cliente',
          body: 'Ese id venía del traspaso y se guardaba en el navegador, así que un cliente podía nombrar a cualquier usuario. Cambié el front para enviar el token del usuario en el handshake. El servidor toma entonces la identidad solo del token.',
        },
      ],
    },
    {
      heading: 'Límites',
      paragraphs: [
        'Unas 700 de las líneas que escribí son el primer prototipo y ya no se usan. Los tests son escasos: siete ficheros y unos 34 casos, ninguno para el socket, el store ni la exportación. El README antiguo está desfasado, como admite el propio documento del módulo.',
        'No puedo decir si el editor ha llegado a clientes; describo lo que hace el código. Desarrollé el módulo con ayuda de Claude Code. La grabación se hace en local con respuestas de IA enlatadas y una landing inventada: no se gastan créditos y no se guarda nada.',
      ],
    },
  ],
};
