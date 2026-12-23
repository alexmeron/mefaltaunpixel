import { PAGINATION_DEFAULTS as D, type MagmaPaginationVariant, type MotionMode } from '../ui'

export interface PlaygroundProps {
  variant: MagmaPaginationVariant
  motion: MotionMode
  total: number
  page: number
  duration: number
  stretch: number
  viscosity: number
  elasticity: number
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = {
  variant: D.variant, motion: 'magma', total: D.total, page: D.page, duration: D.duration[D.variant], stretch: D.stretch, viscosity: D.viscosity, elasticity: D.elasticity,
}

/** The stretch settings only act on the complete list in liquid motion. */
const relevant = (p: PlaygroundProps): Partial<PlaygroundProps> => {
  if (p.variant === 'complete' && p.motion === 'magma') return p
  const { stretch, viscosity, elasticity, ...rest } = p
  void stretch; void viscosity; void elasticity
  return rest
}

/** React code for the current playground. Only what differs from the defaults is written. */
export function buildSnippet(p: PlaygroundProps) {
  const r = relevant(p) as Record<string, string | number>
  const base = { ...PLAYGROUND_DEFAULTS, duration: D.duration[p.variant] } as unknown as Record<string, string | number>
  const lines = Object.entries(r)
    .filter(([k, v]) => k !== 'page' && v !== base[k])
    .map(([k, v]) => (typeof v === 'string' ? `  ${k}="${v}"` : `  ${k}={${v}}`))
  return [
    `import { MagmaPagination } from './components/MagmaPagination'`,
    ``,
    `<MagmaPagination`,
    `  labels={labels}`,
    `  defaultPage={${p.page}}`,
    ...lines,
    `/>`,
  ].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(relevant(p), null, 2)
