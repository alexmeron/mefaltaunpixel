import { DATA_TABLE_DEFAULTS, type DataTableEffect } from '../ui'

export interface PlaygroundProps {
  liquidSelection: boolean
  bulkMotion: boolean
  dragReorder: boolean
  tension: number
  viscosity: number
}

export const PLAYGROUND_DEFAULTS: PlaygroundProps = { ...DATA_TABLE_DEFAULTS }
export const EFFECTS: DataTableEffect[] = ['liquidSelection', 'bulkMotion', 'dragReorder']

/** Tension and viscosity only matter while the liquid selection is on. */
const relevant = (p: PlaygroundProps): Partial<PlaygroundProps> => {
  const { tension, viscosity, ...rest } = p
  return p.liquidSelection ? { ...rest, tension, viscosity } : rest
}

/** React code for the current playground. Only what differs from the global defaults is written. */
export function buildSnippet(p: PlaygroundProps, text: { tableLabel: string }) {
  const lines = Object.entries(relevant(p) as Record<string, unknown>)
    .filter(([k, v]) => v !== (PLAYGROUND_DEFAULTS as unknown as Record<string, unknown>)[k])
    .map(([k, v]) => `  ${k}={${String(v)}}`)
  return [
    `import { MagmaDataTable } from './components/MagmaDataTable'`,
    ``,
    `<MagmaDataTable`,
    `  label="${text.tableLabel}"`,
    `  rows={projects}`,
    `  columns={columns}`,
    `  bulkActions={bulkActions}`,
    `  onReorder={(ids) => setProjects(sortByIds(ids))}`,
    ...lines,
    `/>`,
  ].join('\n')
}

export const buildJson = (p: PlaygroundProps) => JSON.stringify(relevant(p), null, 2)
