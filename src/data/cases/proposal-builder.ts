// Long-form case for the proposal builder. Facts come from git history and blame on the
// builders' repository (measured on the integration branch, not the working tree). The API row
// comes from his commits merged on the API's develop branch.
// Not claimed anywhere: that the module is live for customers (unknown).
import type { L, Section } from '../works';

export const proposalBuilderCase: L<Section[]> = {
  en: [
    {
      heading: 'What it does',
      paragraphs: [
        'A sales rep composes a proposal from 17 block types, prices it with taxes and discounts, previews it, exports it as a PDF or a slide presentation and sends it by email from the chosen account. The customer opens a public preview where they can accept or reject it.',
      ],
    },
    {
      heading: 'What I built',
      paragraphs: [
        'I wrote the builder’s front end: the block editor, the priced products table, drafts with undo, the public preview, the PDF and slide exports and a single-block editor that runs inside an iframe. I started it on 29 June 2026 and kept building on it through December. I also worked in the NestJS API behind it, on the PDF the server generates and on the languages of the AI blocks.',
      ],
      scope: [
        {
          area: 'Editor and blocks',
          did: '17 custom Editor.js tools, each mounting a React component, and 16 block components. One set of components renders the editor, the read-only preview, the slide presentation and the iframe embed.',
        },
        {
          area: 'Products and pricing',
          did: 'The products table with quantities, flat and percentage discounts and stackable taxes, plus a bulk sync with the proposal-product endpoints.',
        },
        {
          area: 'Section catalogue and AI blocks',
          did: 'The block catalogue, read from an endpoint and merged with local icons and defaults, and the client that asks the AI to generate a block.',
        },
        {
          area: 'Saving, drafts and history',
          did: 'The page that loads and saves, local drafts with restore and discard, and undo and redo with keyboard shortcuts.',
        },
        {
          area: 'Preview and export',
          did: 'The public preview with accept and reject, a reveal.js slide presentation and a PDF export that gives each slide its own page.',
        },
        {
          area: 'API: PDF and languages',
          did: 'In the PDF the server generates with Puppeteer: print styles, page margins and a choice of sheet size (A4, legal or oficio; the size choice is merged on the development branch). In the blocks generated with AI: their fixed texts in the language chosen for the content.',
        },
        {
          area: 'Embed',
          did: 'A single-block editor inside an iframe, with an origin allow-list and a documented postMessage contract.',
        },
        {
          area: 'Languages',
          did: 'Five interface languages, with the language of a proposal’s content chosen separately from the interface language.',
        },
        {
          area: 'Docs and tooling',
          did: 'The module documentation, two skills that let an AI agent add blocks and widgets by following the existing pattern, and the testing convention in the repository’s CLAUDE.md.',
        },
      ],
    },
    {
      heading: 'Beyond the builder',
      items: [
        'Variables such as {contact_name} are resolved when rendering and never written back into the proposal.',
        'Image generation with AI next to block generation.',
        'In the main app, a four-step wizard that creates a proposal with AI and shows progress over Socket.IO, subscribing before the request so no event is lost.',
      ],
    },
    {
      heading: 'Decisions',
      points: [
        {
          title: 'One set of components for four surfaces',
          body: 'The editor, the read-only preview, the slide presentation and the iframe embed all use the same block components, through a static editor API. Nothing forks, at the price that every block has to work read-only.',
        },
        {
          title: 'Prices are derived, never stored',
          body: 'Subtotal, discount, tax and total are computed from the rows on every render by small pure functions, so a total cannot drift from the rows it adds up. Only the inputs are saved.',
        },
        {
          title: 'Drafts compared by content',
          body: 'A local draft is compared with the saved proposal after dropping the ids Editor.js generates and sorting keys. The first change event after loading is adopted as the baseline.',
        },
        {
          title: 'Regenerate only when it matters',
          body: 'The bulk sync asks the back end to regenerate only when a product was added or removed, not when a quantity, price or tax changes.',
        },
        {
          title: 'The embed trusts one origin',
          body: 'The single-block embed refuses to start without an allowed origin, checks the origin of every message it receives and posts only to that origin.',
        },
      ],
    },
    {
      heading: 'Problems I solved',
      points: [
        {
          title: 'A false “unsaved changes” on every load',
          body: 'Editor.js fires a change while it hydrates, generates an id for each block and reorders keys, so a freshly opened proposal looked edited. The baseline adoption and the content comparison above came out of it.',
        },
        {
          title: 'Taxes saved as null on AI-generated rows',
          body: 'The generator dropped the tax ids, so those rows travelled with taxes but no ids and were saved as null. I resolve the ids by name against the tax list, and a yellow toast now warns when products changed since the last save.',
        },
        {
          title: 'A PDF that cut blocks in half',
          body: 'The first export sliced one tall canvas at supposedly safe lines. Now each slide of the presentation is captured as its own page, so a block cannot straddle two. Each slide is rasterised at 3×, so I froze table widths before the capture, capped image loading at 8 seconds and worked around the scaling quirks of html2canvas and jsPDF.',
        },
        {
          title: 'Bullets and links missing in product descriptions',
          body: 'The CSS reset removed list, paragraph and link styles from the HTML descriptions. A small component restores them only inside its own container. It has four test cases.',
        },
      ],
    },
    {
      heading: 'Limits',
      paragraphs: [
        'The module has one test file, for product descriptions. Prices, the bulk sync, drafts and history have none, and I would add them before calling the builder finished. Saving is manual and the draft lives in the browser; there is no remote autosave. The accept and reject buttons in the editor header are a placeholder; the working flow is in the public preview.',
        'I cannot say whether the builder has reached customers; I am describing what the code does. From October onwards I developed it with the help of Claude Code. The recording runs locally on a made-up proposal and product list; no AI is called and nothing is saved.',
      ],
    },
  ],
  es: [
    {
      heading: 'Qué hace',
      paragraphs: [
        'Un comercial compone una propuesta con 17 tipos de bloque, la valora con impuestos y descuentos, la previsualiza, la exporta como PDF o como presentación y la envía por email desde la cuenta elegida. El cliente abre una vista previa pública donde puede aceptarla o rechazarla.',
      ],
    },
    {
      heading: 'Qué construí',
      paragraphs: [
        'Escribí el front end del constructor: el editor de bloques, la tabla de productos con precios, los borradores con deshacer, la vista previa pública, las exportaciones a PDF y a presentación y un editor de un solo bloque que corre dentro de un iframe. Lo empecé el 29 de junio de 2026 y seguí construyendo sobre él hasta diciembre. También trabajé en la API en NestJS que hay detrás, en el PDF que genera el servidor y en los idiomas de los bloques con IA.',
      ],
      scope: [
        {
          area: 'Editor y bloques',
          did: '17 herramientas propias de Editor.js, cada una monta un componente React, y 16 componentes de bloque. Un único conjunto de componentes pinta el editor, la vista previa de solo lectura, la presentación y el embed en iframe.',
        },
        {
          area: 'Productos y precios',
          did: 'La tabla de productos con cantidades, descuentos fijos y en porcentaje e impuestos acumulables, y una sincronización en lote con los endpoints de productos de la propuesta.',
        },
        {
          area: 'Catálogo de secciones y bloques con IA',
          did: 'El catálogo de bloques, leído de un endpoint y combinado con iconos y valores por defecto locales, y el cliente que pide a la IA generar un bloque.',
        },
        {
          area: 'Guardado, borradores e historial',
          did: 'La página que carga y guarda, borradores locales con restaurar y descartar, y deshacer y rehacer con atajos de teclado.',
        },
        {
          area: 'Vista previa y exportación',
          did: 'La vista previa pública con aceptar y rechazar, una presentación con reveal.js y una exportación a PDF que da su propia página a cada diapositiva.',
        },
        {
          area: 'API: PDF e idiomas',
          did: 'En el PDF que el servidor genera con Puppeteer: estilos de impresión, márgenes de página y tamaño de hoja a elegir (A4, legal u oficio; la elección de tamaño está integrada en la rama de desarrollo). En los bloques generados con IA: sus textos fijos en el idioma elegido para el contenido.',
        },
        {
          area: 'Embed',
          did: 'Un editor de un solo bloque dentro de un iframe, con lista de orígenes permitidos y un contrato de postMessage documentado.',
        },
        {
          area: 'Idiomas',
          did: 'Cinco idiomas de interfaz, con el idioma del contenido de la propuesta elegido aparte del de la interfaz.',
        },
        {
          area: 'Docs y herramientas',
          did: 'La documentación del módulo, dos skills para que un agente de IA añada bloques y widgets siguiendo el patrón existente, y la convención de tests del CLAUDE.md del repositorio.',
        },
      ],
    },
    {
      heading: 'Más allá del constructor',
      items: [
        'Variables como {contact_name} que se resuelven al renderizar y nunca se escriben de vuelta en la propuesta.',
        'Generación de imágenes con IA junto a la de bloques.',
        'En la aplicación principal, un asistente de cuatro pasos que crea una propuesta con IA y muestra el progreso por Socket.IO, suscribiéndose antes de la petición para no perder eventos.',
      ],
    },
    {
      heading: 'Decisiones',
      points: [
        {
          title: 'Un solo conjunto de componentes para cuatro superficies',
          body: 'El editor, la vista previa de solo lectura, la presentación y el embed en iframe usan los mismos componentes de bloque, a través de una API de editor estática. Nada se bifurca, a costa de que cada bloque tenga que funcionar en solo lectura.',
        },
        {
          title: 'Los precios se derivan, nunca se guardan',
          body: 'Subtotal, descuento, impuesto y total se calculan a partir de las filas en cada render con pequeñas funciones puras, así que un total no puede desviarse de las filas que suma. Solo se guardan las entradas.',
        },
        {
          title: 'Borradores comparados por contenido',
          body: 'Un borrador local se compara con la propuesta guardada tras quitar los ids que genera Editor.js y ordenar las claves. El primer evento de cambio tras cargar se adopta como línea base.',
        },
        {
          title: 'Regenerar solo cuando importa',
          body: 'La sincronización en lote pide al back regenerar solo cuando se añadió o quitó un producto, no cuando cambia una cantidad, un precio o un impuesto.',
        },
        {
          title: 'El embed confía en un solo origen',
          body: 'El embed de un bloque se niega a arrancar sin un origen permitido, comprueba el origen de cada mensaje que recibe y solo publica hacia ese origen.',
        },
      ],
    },
    {
      heading: 'Problemas que resolví',
      points: [
        {
          title: 'Un falso «cambios sin guardar» en cada carga',
          body: 'Editor.js dispara un cambio mientras se hidrata, genera un id por bloque y reordena claves, así que una propuesta recién abierta parecía editada. De ahí salieron la línea base y la comparación por contenido de arriba.',
        },
        {
          title: 'Impuestos guardados como null en filas generadas con IA',
          body: 'El generador descartaba los ids de impuesto, así que esas filas viajaban con impuestos pero sin ids y se guardaban como null. Resuelvo los ids por nombre contra la lista de impuestos, y un aviso amarillo advierte ahora si los productos cambiaron desde el último guardado.',
        },
        {
          title: 'Un PDF que partía bloques por la mitad',
          body: 'La primera exportación cortaba un lienzo muy alto por líneas supuestamente seguras. Ahora cada diapositiva de la presentación se captura como su propia página, así que un bloque no puede quedar a caballo entre dos. Cada diapositiva se rasteriza a 3×, de modo que congelé los anchos de tabla antes de la captura, limité la carga de imágenes a 8 segundos y esquivé las rarezas de escala de html2canvas y jsPDF.',
        },
        {
          title: 'Viñetas y enlaces que desaparecían en las descripciones de producto',
          body: 'El reset de CSS quitaba los estilos de listas, párrafos y enlaces de las descripciones en HTML. Un componente pequeño los restaura solo dentro de su propio contenedor. Tiene cuatro casos de test.',
        },
      ],
    },
    {
      heading: 'Límites',
      paragraphs: [
        'El módulo tiene un solo fichero de test, el de las descripciones de producto. Los precios, la sincronización en lote, los borradores y el historial no tienen ninguno, y los añadiría antes de dar el constructor por terminado. El guardado es manual y el borrador vive en el navegador; no hay autoguardado remoto. Los botones de aceptar y rechazar de la cabecera del editor son un marcador; el flujo que funciona está en la vista previa pública.',
        'No puedo decir si el constructor ha llegado a clientes; describo lo que hace el código. Desde octubre lo desarrollé con ayuda de Claude Code. La grabación se hace en local sobre una propuesta y un listado de productos inventados; no se llama a ninguna IA y no se guarda nada.',
      ],
    },
  ],
};
