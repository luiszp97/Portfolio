// Own projects: apps and tools Luis built for himself (not client or employer work).
// Rules: every claim below was checked against the project's own source or docs; no counts of
// lines, commits or tests, no "in production" or "used by" claims, no links until he supplies them.
// Screenshots live in src/assets/projects/<slug>/ and show invented data only.

import type { Tag } from './tags';
import type { L } from './works';

export interface ProjectShot {
  /** File name inside src/assets/projects/<slug>/, one per language when the interface has both. */
  file: string | L<string>;
  /** The same screen at phone width, for small screens where the wide one would be unreadable. */
  narrow?: L<string>;
  alt: L<string>;
}

export interface Project {
  slug: string;
  year: string;
  /** What it is, for the meta line: "Android app", "macOS menu-bar app"... */
  kind: L<string>;
  /** Product name; not translated. */
  title: string;
  /** What kind of thing it is; shown as plain text, never a filter. */
  tags: Tag[];
  stack: string | L<string>;
  lede: L<string>;
  /** Two or three specifics a reader can check. */
  points: L<string[]>;
  /** `phone`: tall screens shown side by side. `window`: one desktop window at its logical size. */
  frame: 'phone' | 'window';
  /** Takes the wide slot of its row in the grid. */
  wide?: boolean;
  shots: ProjectShot[];
}

export const projects: Project[] = [
  {
    slug: 'talkscript',
    year: '2026',
    kind: { en: 'Chrome extension and web panel', es: 'Extensión de Chrome y panel web' },
    title: 'Talkscript',
    tags: ['ai', 'automation', 'extension'],
    stack: {
      en: 'TypeScript, no framework · Manifest V3 · IndexedDB · Supabase · AssemblyAI · Jira API',
      es: 'TypeScript sin framework · Manifest V3 · IndexedDB · Supabase · AssemblyAI · API de Jira',
    },
    lede: {
      en: 'Records a Google Meet call without a bot, tells the speakers apart, and turns the call into a summary and a list of tasks that I confirm and send to Jira.',
      es: 'Graba una reunión de Google Meet sin bot, separa a quienes hablan y la convierte en un resumen y una lista de tareas que confirmo y envío a Jira.',
    },
    points: {
      en: [
        'The extension mixes the audio of the tab with my microphone. The recording is kept in the browser and the only service it is sent to is AssemblyAI, for transcription; the database stores the text, never the audio.',
        'When the conversation makes it clear, a task arrives with its owner and the sentence it came from, shown only if it really is in the transcript. Nothing goes to Jira on its own: I confirm the tasks and then send them.',
        'The AI and Jira keys are stored in the extension: the panel can replace them but not read them back, and only requests from the panel’s origin get an answer. In the database, row-level security limits each account to its own meetings.',
      ],
      es: [
        'La extensión mezcla el audio de la pestaña con mi micrófono. La grabación se guarda en el navegador y el único servicio al que se envía es AssemblyAI, para transcribirla; la base de datos guarda el texto, nunca el audio.',
        'Cuando la conversación lo deja claro, la tarea llega con su responsable y la frase de la que salió, que solo se muestra si de verdad está en la transcripción. Nada va a Jira por su cuenta: confirmo las tareas y después las envío.',
        'Las claves de IA y de Jira se guardan en la extensión: el panel puede cambiarlas pero no leerlas, y solo se responde a las peticiones que vienen del origen del panel. En la base de datos, la seguridad por filas limita cada cuenta a sus propias reuniones.',
      ],
    },
    frame: 'window',
    shots: [
      {
        file: { en: 'panel.en.png', es: 'panel.es.png' },
        narrow: { en: 'panel-narrow.en.png', es: 'panel-narrow.es.png' },
        alt: {
          en: 'The Talkscript panel open on a meeting with tasks to confirm. Each task shows the minute, the highlighted sentence it came from, its owner, a due date and buttons to confirm or discard it. The data is invented.',
          es: 'El panel de Talkscript abierto en una reunión con tareas por confirmar. Cada tarea muestra el minuto, la frase resaltada de la que salió, su responsable, una fecha límite y botones para confirmarla o descartarla. Los datos son inventados.',
        },
      },
      {
        file: { en: 'popup.en.png', es: 'popup.es.png' },
        alt: {
          en: 'The Talkscript extension window while it records: a timer at 12:47, buttons to pause and finish, the summary language, and links to the AI settings and the Jira connection.',
          es: 'La ventana de la extensión Talkscript mientras graba: un contador en 12:47, botones para pausar y finalizar, el idioma del resumen y accesos a los ajustes de IA y a la conexión con Jira.',
        },
      },
    ],
  },
  {
    slug: 'presupuestos',
    year: '2026',
    kind: { en: 'Android app', es: 'App Android' },
    title: 'Presupuestos',
    tags: ['mobile', 'finance'],
    stack: 'Kotlin · Jetpack Compose · Room · WorkManager',
    lede: {
      en: 'A budgeting app for my phone: accounts, budgets, debts and a savings plan for each half-month.',
      es: 'Una app de presupuestos para mi móvil: cuentas, presupuestos, deudas y un plan de ahorro para cada quincena.',
    },
    points: {
      en: [
        'Plans money by half-month, the 1st to the 15th and the 16th to month end. Planned savings are the last thing a period consumes, and what is left over sweeps into savings when the period closes.',
        'Everything stays on the phone, in a Room database with no backend, and exports to and imports from a JSON backup.',
        'A home-screen widget shows the balance of each account, and a scheduled reminder asks me to plan the next period.',
        'The rules (periods, savings, statistics, plans) live in plain Kotlin with their own unit tests.',
      ],
      es: [
        'Planifica el dinero por quincenas, del 1 al 15 y del 16 a fin de mes. El ahorro planificado es lo último que consume una quincena, y lo que sobra pasa al ahorro al cerrarla.',
        'Todo se queda en el móvil, en una base Room sin backend, y se exporta e importa como copia JSON.',
        'Un widget en la pantalla de inicio muestra el saldo de cada cuenta, y un recordatorio programado me pide planificar la quincena siguiente.',
        'Las reglas (periodos, ahorro, estadísticas, planes) viven en Kotlin puro con sus propios tests unitarios.',
      ],
    },
    frame: 'phone',
    wide: true,
    shots: [
      {
        file: '01-home.png',
        alt: {
          en: 'Summary screen: total balance and savings, five accounts each with a bar for what left the account this half-month, and income and expenses for the month. Interface in Spanish.',
          es: 'Pantalla de resumen: saldo total y ahorro, cinco cuentas con una barra de lo que ha salido de cada una esta quincena, e ingresos y gastos del mes.',
        },
      },
      {
        file: '02-budgets.png',
        alt: {
          en: 'Budgets screen: total in progress with what is spent and what remains, the half-month plan marked as planned, and budget cards with progress bars. Interface in Spanish.',
          es: 'Pantalla de presupuestos: total en curso con lo gastado y lo que queda, la planificación quincenal marcada como planificada y tarjetas de presupuestos con barras de progreso.',
        },
      },
      {
        file: '03-plan.png',
        alt: {
          en: 'Half-month plan screen for 16 to 31 December: planned spending broken down by type, planned savings, what is spent and left, and an editable amount for each budget. Interface in Spanish.',
          es: 'Pantalla de planificación quincenal del 16 al 31 de diciembre: gasto planificado desglosado por tipo, ahorro planificado, lo gastado y lo que queda, y un monto editable para cada presupuesto.',
        },
      },
      {
        file: '04-stats.png',
        alt: {
          en: 'Statistics screen: total spent with the change against the previous month and a month-end projection, then a donut chart of spending by category with a ranked list. Interface in Spanish.',
          es: 'Pantalla de estadísticas: total gastado con el cambio respecto al mes anterior y una proyección a fin de mes, y un gráfico de anillo del gasto por categoría con una lista ordenada.',
        },
      },
    ],
  },
  {
    slug: 'quickrun',
    year: '2026',
    kind: { en: 'macOS app', es: 'App de macOS' },
    title: 'QuickRun',
    tags: ['automation', 'security'],
    stack: 'Swift · SwiftUI · CryptoKit · Keychain',
    lede: {
      en: 'A launcher for the terminal commands I repeat: saved commands and multi-step chains that open in Terminal or iTerm2.',
      es: 'Un lanzador de los comandos de terminal que repito: comandos guardados y cadenas de varios pasos que se abren en Terminal o iTerm2.',
    },
    points: {
      en: [
        'The command list can hold secrets, so it is encrypted with AES-256-GCM, the key lives in the Keychain, and adding, editing or approving a command asks for Touch ID.',
        'I wrote down a security review of it: code injection into the app, plain-text files, a race in the identity check. Each finding was fixed and checked by a test or by a check on the signed binary.',
        'No network, no third-party dependencies, Hardened Runtime. A process monitor reads only my own processes and masks tokens and passwords in their arguments.',
      ],
      es: [
        'La lista de comandos puede contener secretos, así que se cifra con AES-256-GCM, la clave vive en el Llavero y añadir, editar o aprobar un comando pide Touch ID.',
        'Escribí una revisión de seguridad: inyección de código en la app, ficheros en texto plano, una carrera en la verificación de identidad. Cada hallazgo se corrigió y se comprobó con un test o con una comprobación sobre el binario firmado.',
        'Sin red, sin dependencias de terceros, con Hardened Runtime. Un monitor de procesos lee solo mis propios procesos y enmascara tokens y contraseñas en sus argumentos.',
      ],
    },
    frame: 'window',
    shots: [
      {
        file: 'list.png',
        alt: {
          en: 'The QuickRun window: saved commands grouped in two folders, chains showing each of their steps, a status line on the ones that are running, and Commands and Running tabs. Interface in Spanish.',
          es: 'La ventana de QuickRun: comandos guardados en dos carpetas, cadenas que muestran cada uno de sus pasos, una línea de estado en los que están en marcha y las pestañas Comandos y En ejecución.',
        },
      },
    ],
  },
  {
    slug: 'copytoclipboard',
    year: '2026',
    kind: { en: 'macOS menu-bar app', es: 'App de barra de menús de macOS' },
    title: 'CopyToClipboard',
    tags: ['productivity', 'security'],
    stack: 'Swift · SwiftUI · AppKit',
    lede: {
      en: 'Clipboard history for the Mac, like Win+V on Windows: press ⌃⌘V and click an item to paste it where the cursor is.',
      es: 'Historial del portapapeles para el Mac, como Win+V en Windows: pulso ⌃⌘V y hago clic en un elemento para pegarlo donde está el cursor.',
    },
    points: {
      en: [
        'Passwords and keys are spotted, whether the password manager flags them or they only look like one (API keys, JWT tokens, private keys). They show as dots, stay in memory only and expire after five minutes.',
        'No network by default and no third-party code. History files are readable only by my user, and normal items expire after 24 hours unless I pin them.',
        'Search, pinning, ⌘1 to ⌘9 to paste directly, and a list of apps whose copies are never stored.',
      ],
      es: [
        'Detecta contraseñas y claves, tanto si el gestor las marca como si solo lo parecen (claves de API, tokens JWT, claves privadas). Se muestran como puntos, viven solo en memoria y caducan a los cinco minutos.',
        'Sin red por defecto y sin código de terceros. Los ficheros del historial solo los lee mi usuario, y los elementos normales caducan a las 24 horas salvo que los fije.',
        'Búsqueda, fijado, ⌘1 a ⌘9 para pegar directamente y una lista de apps cuyas copias nunca se guardan.',
      ],
    },
    frame: 'window',
    shots: [
      {
        file: 'panel.png',
        alt: {
          en: 'The CopyToClipboard history panel: a search field and a list of copied items, with a pinned note, a hidden sensitive item shown as dots, a selected command, a colour code, a link, an image thumbnail and a two-line SQL query, each with its source app and age. Interface in Spanish.',
          es: 'El panel de historial de CopyToClipboard: un campo de búsqueda y una lista de elementos copiados, con una nota fijada, un dato sensible oculto como puntos, un comando seleccionado, un código de color, un enlace, la miniatura de una imagen y una consulta SQL de dos líneas, cada uno con su app de origen y su antigüedad.',
        },
      },
    ],
  },
  {
    slug: 'kill-ports',
    year: '2026',
    kind: { en: 'macOS menu-bar app', es: 'App de barra de menús de macOS' },
    title: 'Kill Ports',
    tags: ['devtool'],
    stack: 'Rust · egui · libproc',
    lede: {
      en: 'Lists the ports in use with the process that holds each one, and stops it safely.',
      es: 'Lista los puertos en uso con el proceso que ocupa cada uno y permite detenerlo de forma segura.',
    },
    points: {
      en: [
        'System processes are protected. The policy fails closed: anything whose executable cannot be verified cannot be stopped.',
        'Just before sending the signal it reads the process again and checks the PID, the start time and the owner, so a recycled PID is never killed.',
        'No admin rights, and it refuses to start as root. The unsafe code in the project is confined to one module.',
      ],
      es: [
        'Los procesos del sistema están protegidos. La política falla cerrada: si no se puede verificar su ejecutable, no se puede detener.',
        'Justo antes de enviar la señal vuelve a leer el proceso y comprueba el PID, la hora de arranque y el propietario, así que nunca se mata un PID reutilizado.',
        'Sin permisos de administrador, y se niega a arrancar como root. El código unsafe del proyecto está confinado a un solo módulo.',
      ],
    },
    frame: 'window',
    wide: true,
    shots: [
      {
        file: 'window.png',
        alt: {
          en: 'The Kill Ports window: a table of ports in use with protocol, access (local only or network), process and PID, a Stop button on each user process and Protected in its place on system processes. Interface in Spanish.',
          es: 'La ventana de Kill Ports: una tabla de puertos en uso con protocolo, acceso (solo local o red), proceso y PID, un botón Detener en cada proceso del usuario y Protegido en su lugar en los procesos del sistema.',
        },
      },
    ],
  },
  {
    slug: 'ipflag',
    year: '2026',
    kind: { en: 'macOS menu-bar app', es: 'App de barra de menús de macOS' },
    title: 'IPFlag',
    tags: ['security', 'network'],
    stack: 'Rust · pf firewall · privileged helper',
    lede: {
      en: 'Shows the flag of the country your connection exits from, and works as a kill switch for a VPN.',
      es: 'Muestra la bandera del país por el que sale tu conexión y funciona como kill switch para una VPN.',
    },
    points: {
      en: [
        'Two binaries: the menu-bar app runs as me, and a minimal helper runs as root and only drives the firewall. The helper links no interface and no network client.',
        'The helper accepts VPN destinations only from a root-owned policy file, so a process of mine cannot open the firewall to a destination of its choosing.',
        'Everything that reaches the helper is validated (address, port, protocol, interface name) before it can end up in a firewall rule.',
      ],
      es: [
        'Dos binarios: la app de barra de menús corre como mi usuario y un helper mínimo corre como root y solo gobierna el firewall. El helper no enlaza interfaz ni cliente de red.',
        'El helper acepta destinos de VPN solo desde un archivo de política propiedad de root, así que un proceso mío no puede abrir el firewall hacia un destino que elija.',
        'Todo lo que llega al helper se valida (dirección, puerto, protocolo, nombre de interfaz) antes de poder acabar en una regla del firewall.',
      ],
    },
    frame: 'window',
    shots: [
      {
        file: 'menu.png',
        alt: {
          en: 'The IPFlag menu: the flag and name of the country, then city, IP address, provider and time zone, then the firewall state shown as kill switch armed, the option to cut if the IP or location changes, the VPN destination and options to reinstall, refresh or quit. The values shown are invented. Interface in Spanish.',
          es: 'El menú de IPFlag: la bandera y el nombre del país, luego ciudad, dirección IP, proveedor y zona horaria, luego el estado del cortafuegos como kill switch armado, la opción de cortar si cambia la IP o la ubicación, el destino de la VPN y opciones para desinstalar, actualizar o salir. Los valores mostrados son inventados.',
        },
      },
    ],
  },
  {
    slug: 'ram-saver',
    year: '2026',
    kind: { en: 'Browser extension', es: 'Extensión de navegador' },
    title: 'RAM Saver',
    tags: ['extension', 'performance'],
    stack: 'JavaScript · Manifest V3 · Python native helper',
    lede: {
      en: 'Suspends inactive tabs in Brave and shows how much memory the browser itself uses, as a percentage in the toolbar icon.',
      es: 'Suspende las pestañas inactivas en Brave y muestra cuánta memoria usa el propio navegador, como porcentaje en el icono de la barra.',
    },
    points: {
      en: [
        'Stable Brave does not let an extension read its own memory use, so a small native-messaging helper adds up the resident memory of Brave’s processes and the extension draws it in the icon.',
        'It never touches the active tab, pinned tabs, tabs playing audio, internal pages or domains on a protected list.',
        'Clearing the cache leaves cookies, passwords and history alone, so it never signs me out.',
      ],
      es: [
        'Brave estable no deja que una extensión lea su propio uso de memoria, así que un pequeño helper de mensajería nativa suma la memoria residente de los procesos de Brave y la extensión la dibuja en el icono.',
        'Nunca toca la pestaña activa, las ancladas, las que reproducen audio, las páginas internas ni los dominios de una lista protegida.',
        'Limpiar la caché deja en paz cookies, contraseñas e historial, así que nunca cierra mis sesiones.',
      ],
    },
    frame: 'window',
    shots: [
      {
        file: 'popup-light.png',
        alt: {
          en: 'The RAM Saver popup: Brave memory at 2.9 GB, 18 percent, a button to suspend inactive tabs, a button to clear the cache, and the automatic-control settings. Interface in Spanish.',
          es: 'El popup de RAM Saver: memoria de Brave en 2,9 GB, 18 %, un botón para suspender pestañas inactivas, otro para limpiar la caché y los ajustes del control automático.',
        },
      },
    ],
  },
];
