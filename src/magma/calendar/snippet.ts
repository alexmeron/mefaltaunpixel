import { CALENDAR_DEFAULTS, type CalendarBehaviour, type CalendarMode } from '../ui'

export interface PlaygroundProps {
  mode: CalendarMode
  organicConnections: boolean
  weekTransfer: boolean
  liquidIndicator: boolean
  dragToSelect: boolean
  monthTransition: boolean
  variation: number
  tension: number
  viscosity: number
  slowMotion: boolean
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = { ...CALENDAR_DEFAULTS }

/** Which behaviours each mode has: the inspector and the code only show what applies. */
export const BEHAVIOURS: Record<CalendarMode, CalendarBehaviour[]> = {
  range: ['organicConnections', 'weekTransfer', 'dragToSelect', 'monthTransition'],
  single: ['liquidIndicator', 'monthTransition'],
}

/** The props that matter for the current mode. */
export function relevant(p: PlaygroundProps): Partial<PlaygroundProps> {
  const out: Partial<PlaygroundProps> = { mode: p.mode }
  for (const k of BEHAVIOURS[p.mode]) out[k] = p[k]
  if (p.mode === 'range' && p.organicConnections) out.variation = p.variation
  out.tension = p.tension
  out.viscosity = p.viscosity
  if (p.slowMotion) out.slowMotion = true
  return out
}

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps) {
  const defaults = PLAYGROUND_DEFAULTS as unknown as Record<string, unknown>
  const lines = Object.entries(relevant(p) as Record<string, unknown>)
    .filter(([k, v]) => v !== defaults[k])
    .map(([k, v]) => (typeof v === 'string' ? `  ${k}="${v}"` : v === true ? `  ${k}` : `  ${k}={${String(v)}}`))
  return [
    `import { MagmaCalendar } from './components/MagmaCalendar'`,
    ``,
    lines.length ? `<MagmaCalendar` : `<MagmaCalendar />`,
    ...(lines.length ? [...lines, `  onChange={({ start, end }) => setDates({ start, end })}`, `/>`] : []),
  ].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(relevant(p), null, 2)
