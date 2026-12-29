// What kind of thing each project is. One short vocabulary shared by the three groups of projects;
// the tags only inform, they do not filter. The stack is a separate line.

import type { L } from './works';

export const tagNames = {
  ai: { en: 'AI', es: 'IA' },
  automation: { en: 'Automation', es: 'Automatización' },
  builder: { en: 'Builder', es: 'Builder' },
  devtool: { en: 'Dev tool', es: 'Herramienta de desarrollo' },
  editor: { en: 'Editor', es: 'Editor' },
  extension: { en: 'Browser extension', es: 'Extensión' },
  finance: { en: 'Finance', es: 'Finanzas' },
  library: { en: 'UI library', es: 'Librería UI' },
  mobile: { en: 'Mobile app', es: 'App móvil' },
  network: { en: 'Network', es: 'Red' },
  performance: { en: 'Performance', es: 'Rendimiento' },
  productivity: { en: 'Productivity', es: 'Productividad' },
  security: { en: 'Security', es: 'Seguridad' },
  signing: { en: 'Signing flow', es: 'Flujo de firma' },
  website: { en: 'Website', es: 'Sitio web' },
} satisfies Record<string, L<string>>;

export type Tag = keyof typeof tagNames;
