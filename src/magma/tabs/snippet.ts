import { TABS_PRESETS, type TabsParams, type TabsVariant } from '../ui'

export interface TabsPlayground {
  variant: TabsVariant
  accent: boolean
}

const KEYS = ['duration', 'adhesion', 'residue', 'release', 'neck', 'elasticity', 'amplitude', 'frequency', 'decay'] as const

/** React code for the current playground. Only what differs from the variant's Magma preset is written. */
export function buildSnippet(p: TabsPlayground, motion: TabsParams) {
  const base = TABS_PRESETS[p.variant].magma
  return [
    `import { Tabs } from './components/Tabs'`,
    ``,
    `<Tabs`,
    `  aria-label="Sections"`,
    `  variant="${p.variant}"`,
    ...(p.accent ? [`  accent`] : []),
    `  items={items}`,
    ...KEYS.filter((k) => motion[k] !== base[k]).map((k) => `  ${k}={${motion[k]}}`),
    `/>`,
  ].join('\n')
}

export const buildJson = (p: TabsPlayground, motion: TabsParams) =>
  JSON.stringify({ variant: p.variant, ...motion, accent: p.accent }, null, 2)
