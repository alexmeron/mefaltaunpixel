/**
 * Design tokens and documentation data for the Button, kept apart from the UI.
 * To document another component, add a sibling folder with its own tokens and views.
 */

export const SIZES = ['sm', 'md', 'lg'] as const;
export const STATES = ['Default', 'Hover', 'Pressed'] as const;
export const SIZE_LABELS = ['SM', 'MD', 'LG'];

export const PALETTE = [
  /* Darkened from the logo pink (#f6085a) so a white label reaches WCAG AA (4.72:1). */
  { name: 'Planibú', value: '#e5004f' },
  { name: 'Blue', value: '#0068e9' },
  { name: 'Clay', value: '#b94421' },
  { name: 'Violet', value: '#6846c9' },
  { name: 'Graphite', value: '#27282c' },
] as const;

/** A token is [semantic name, primitive name, value]. `Type` is [style token, size]. */
export type Token = readonly (string | number)[];
export const TOKEN_KEYS = ['Background', 'Label', 'Height', 'Padding', 'Radius', 'Gap', 'Icon', 'Type', 'Weight'] as const;
export type TokenKey = (typeof TOKEN_KEYS)[number];
export type TokenSet = Record<TokenKey, Token>;

const SIZE_SPEC = [
  { name: 'sm', height: 32, padding: 12, gap: 6, icon: 16, fontToken: 'font-size/sm', fontSize: 14 },
  { name: 'md', height: 40, padding: 16, gap: 8, icon: 20, fontToken: 'font-size/base', fontSize: 16 },
  { name: 'lg', height: 48, padding: 20, gap: 8, icon: 24, fontToken: 'font-size/base', fontSize: 16 },
];

const BACKGROUNDS: Token[] = [
  ['color/surface/brand', 'color/brand/600', '#0068e9'],
  ['color/surface/brand-hover', 'color/brand/700', '#0059c8'],
  ['color/surface/brand-pressed', 'color/brand/800', '#0049a3'],
];

/** One token set per size × state, indexed as size * 3 + state. */
export const TOKENS: TokenSet[] = SIZE_SPEC.flatMap((s) =>
  BACKGROUNDS.map((background) => ({
    Background: background,
    Label: ['color/text/on-brand', 'color/white', '#ffffff'],
    Height: [`size/control-${s.name}`, `sizing/${s.height}`, s.height],
    Padding: [`spacing/${s.padding}`, `sizing/${s.padding}`, s.padding],
    Radius: ['radius/md', 'sizing/6', 6],
    Gap: [`spacing/${s.gap}`, `sizing/${s.gap}`, s.gap],
    Icon: [`size/icon-${s.name}`, `sizing/${s.icon}`, s.icon],
    Type: [s.fontToken, s.fontSize],
    Weight: ['font-weight/medium', 500],
  })),
);

export const tokenSet = (size: number, state: number) => TOKENS[size * 3 + state];
/** Final value of a token. */
export const valueOf = (set: TokenSet, key: TokenKey) => set[key].at(-1) as string | number;

// ---- typography -----------------------------------------------------------

/** Text style used by each size: Small uses Body/Small Medium, the rest Body/Default Medium. */
export const typeName = (size: number) => (size === 0 ? 'Body/Small Medium' : 'Body/Default Medium');
export const typeVars = (size: number) => [
  'font-family/sans',
  `font-size/${size ? 'base' : 'sm'}`,
  'font-weight/medium',
  `line-height/${size ? 'base' : 'sm'}`,
];

/** Values of the typography CSS variables (declared on the explorer root). */
export const TYPE_VALUES: Record<string, string> = {
  '--font-family-sans': 'Inter,Arial,sans-serif',
  '--font-size-sm': '14px',
  '--font-size-base': '16px',
  '--line-height-sm': '20px',
  '--line-height-base': '24px',
  '--font-weight-medium': '500',
};

// ---- documentation ----------------------------------------------------------

export const TABS = ['Tokens', 'Anatomy', 'Playground', 'Code', 'Docs'] as const;
export const TAB_NOTES = [
  'Select a property to trace its Figma variables.',
  'Measurements reflect the selected button size.',
  'Default, hover and pressed states, from left to right on desktop.',
  'CSS example generated from the selected Figma bindings.',
  'Planibú examples · Selected states only',
];

export const DOC_TITLES = ['Component', 'Variants', 'Shape', 'Sizes', 'Usage rules', 'Accessibility', 'Code'];

export const SIZE_DESCRIPTIONS = [
  'Dense layouts, tables and filters.',
  'Default size for most actions.',
  'Prominent actions and mobile.',
];

/** Illustrative only: a sketch of the intended API, not a package Planibú ships. */
export const CODE_EXAMPLE = `// Illustrative example of the intended API
import { Button } from "@/components/ui/button";

<Button variant="primary" size="md">Save changes</Button>
<Button variant="primary" loading>Saving…</Button>
<Button variant="secondary" iconStart="copy">Duplicate</Button>
<Button variant="outline" iconStart="arrow-left-md">Back</Button>
<Button variant="danger" iconStart="trash-full">Delete</Button>
<Button variant="ghost" size="sm" disabled>Export</Button>
<Button variant="primary" shape="rounded">Start</Button>`;
