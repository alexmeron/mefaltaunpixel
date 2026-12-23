import { TABS_PRESETS, type MotionMode, type TabsParams, type TabsVariant } from '../ui'

export interface TabsPlayground {
  variant: TabsVariant
  accent: boolean
  motion: MotionMode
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
    ...(p.motion === 'standard' ? [`  motion="standard"`] : []),
    `  items={items}`,
    // The liquid values mean nothing in standard motion.
    ...(p.motion === 'standard' ? [] : KEYS).filter((k) => motion[k] !== base[k]).map((k) => `  ${k}={${motion[k]}}`),
    `/>`,
  ].join('\n')
}

export const buildJson = (p: TabsPlayground, motion: TabsParams) =>
  JSON.stringify(p.motion === 'standard' ? { variant: p.variant, motion: p.motion, accent: p.accent } : { variant: p.variant, ...motion, accent: p.accent }, null, 2)
