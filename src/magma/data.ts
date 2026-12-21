export type MagmaSize = 'sm' | 'wide' | 'tall' | 'large' | 'quad';

export interface MagmaComponent {
  id: string;
  index: string;
  name: string;
  size: MagmaSize;
  /** Route of the component's detail view. */
  detail: string;
}

const items: [string, MagmaSize][] = [
  ['Button', 'sm'],
  ['Drawer', 'sm'],
  ['Checkbox', 'sm'],
  ['Switch', 'sm'],
  ['Slider', 'wide'],
  ['Select', 'sm'],
  ['Tabs', 'wide'],
  ['Table', 'large'],
  ['Tooltip', 'sm'],
  ['Calendar', 'tall'],
  ['Activity', 'wide'],
  ['Dialog', 'sm'],
  ['Progress', 'sm'],
  ['Toast', 'sm'],
  ['Input', 'sm'],
  ['Spinner', 'sm'],
  ['Stepper', 'sm'],
  ['Rating', 'sm'],
  ['File Upload', 'sm'],
  ['Animated Icons', 'sm'],
  ['Command Palette', 'quad'],
  ['Pagination', 'sm'],
  ['Avatar', 'sm'],
];

export const MAGMA_COMPONENTS: MagmaComponent[] = items.map(([name, size], i) => ({
  id: name.toLowerCase().replace(/\s+/g, '-'),
  index: String(i + 1).padStart(2, '0'),
  name,
  size,
  detail: `/projects/magma/${name.toLowerCase().replace(/\s+/g, '-')}`,
}));
