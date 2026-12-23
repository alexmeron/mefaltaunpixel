import type { Language } from '../context/LanguageContext';

type Localized = Record<Language, string>;

export interface IndexEntry {
  id: string;
  title: string;
  role?: Localized;
  year?: Localized;
  /** What it is and, only when documented in the case study, what came out of it. */
  summary: Localized;
  /** Route of the case study, or an external URL. Entries without one are private. */
  href?: string;
}

const same = (value: string): Localized => ({ en: value, es: value });

export const WORK: IndexEntry[] = [
  {
    id: 'planibu',
    title: 'Planibú',
    role: { en: 'Co-founder & Product Designer', es: 'Cofundador y Product Designer' },
    year: same('2025–2026'),
    summary: {
      en: 'A marketplace connecting travelers with local hosts, taken from idea to launch. It brought in 100+ booking requests in its first three months. Launched as Waykout, it changed its name when it pivoted in 2026.',
      es: 'Un marketplace que conecta a viajeros con anfitriones locales, desde la idea hasta el lanzamiento. Consiguió más de 100 solicitudes de reserva en sus tres primeros meses. Se lanzó como Waykout y cambió de nombre al pivotar en 2026.',
    },
    href: '/project/planibu',
  },
  {
    id: 'magma',
    title: 'Magma',
    role: { en: 'Designer & Developer', es: 'Diseño y desarrollo' },
    year: same('2026'),
    summary: {
      en: 'A motion design system: 23 React components with liquid physics, each with its own interactive configurator.',
      es: 'Un sistema de diseño de motion: 23 componentes de React con física líquida, cada uno con su configurador interactivo.',
    },
    href: '/projects/magma',
  },
  {
    id: 'cella-medical',
    title: 'Cella Medical Solutions',
    role: same('Lead Product Designer'),
    year: same('2025–2026'),
    summary: {
      en: '3D surgical planning tools, and a multibrand design system built from scratch and shared by 3 products.',
      es: 'Herramientas de planificación quirúrgica 3D y un sistema de diseño multimarca creado desde cero que comparten 3 productos.',
    },
  },
];

export const SIDE_PROJECTS: IndexEntry[] = [
  {
    id: 'animal-rescue',
    title: 'Ayuda Incendios Madrid y Ávila 2025',
    role: same('Product Designer & Maker'),
    year: same('2025'),
    summary: {
      en: 'Matched offers of help with animals in need during the wildfires, on a site started by another volunteer. Nearly 3,000 offers of aid and 140+ cases resolved.',
      es: 'Cruzaba ofertas de ayuda con animales que la necesitaban durante los incendios, sobre una web iniciada por otro voluntario. Casi 3.000 anuncios de ayuda y más de 140 avisos resueltos.',
    },
    href: '/project/animal-rescue',
  },
  {
    id: 'gaztelugatxe-tracker',
    title: 'Gaztelugatxe Tickets Tracker',
    role: { en: 'Product Designer & Developer', es: 'Diseño y desarrollo' },
    year: same('2026'),
    summary: {
      en: 'Watches for cancelled tickets to San Juan de Gaztelugatxe, sends an alert and fills in the booking. It got me mine, and several other travelers theirs.',
      es: 'Vigila las entradas que se cancelan para San Juan de Gaztelugatxe, avisa y rellena la reserva. Con él conseguí las mías, y varias personas más las suyas.',
    },
    href: '/project/gaztelugatxe-tracker',
  },
];

export const FIGMA_PLUGINS: IndexEntry[] = [
  {
    id: 'variables-timeline',
    title: 'Variables Timeline',
    summary: {
      en: 'A change log for Figma variables: every update, author and value, inside your file.',
      es: 'Historial de cambios para variables de Figma: cada actualización, autor y valor, dentro de tu archivo.',
    },
    href: 'https://www.figma.com/community/plugin/1600155199369592947/variables-timeline',
  },
  {
    id: 'components-explorer',
    title: 'Components Explorer',
    summary: {
      en: 'Find all your components in one place and see where they’re used across your file.',
      es: 'Encuentra todos tus componentes en un solo lugar y mira dónde se usan en tu archivo.',
    },
    href: 'https://www.figma.com/community/plugin/1505449538275448157/components-explorer',
  },
];

export const FIGMA_FILES: IndexEntry[] = [
  {
    id: 'ui-flow',
    title: 'UI Flow Documentation Sample',
    summary: {
      en: 'How to annotate user flows and component behavior for a smoother handoff.',
      es: 'Cómo anotar flujos y comportamiento de componentes para facilitar el paso a desarrollo.',
    },
    href: 'https://www.figma.com/community/file/1643193230719352715/ui-flow-documentation-sample',
  },
  {
    id: 'component-documentation',
    title: 'Component Documentation Structure',
    summary: {
      en: 'A structure for documenting component libraries that are easy to understand and maintain.',
      es: 'Una estructura para documentar librerías de componentes fáciles de entender y mantener.',
    },
    href: 'https://www.figma.com/community/file/1643181196052145946/component-documentation-sample',
  },
  {
    id: 'infinite-modes',
    title: 'Infinite Variable Modes',
    summary: {
      en: 'Unlimited variable modes in Figma, without plan limits.',
      es: 'Modos de variables ilimitados en Figma, sin límites de plan.',
    },
    href: 'https://www.figma.com/community/file/1445434350337332622/infinite-variable-modes',
  },
  {
    id: 'icon-library',
    title: 'Icon Library with Variables',
    summary: {
      en: 'An entire icon library controlled with variables.',
      es: 'Una librería de iconos completa controlada con variables.',
    },
    href: 'https://www.figma.com/community/file/1445427402991631750',
  },
];
