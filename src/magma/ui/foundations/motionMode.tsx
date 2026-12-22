import { createContext, useContext, type ReactNode } from 'react'

/**
 * How a component moves.
 * - `magma`: liquid physics, springs and bulges. The default.
 * - `standard`: plain behaviour with smooth eased transitions and no physics.
 * A component takes its own `motion` prop first, then the nearest MotionProvider, then `magma`.
 */
export type MotionMode = 'magma' | 'standard'

const MotionContext = createContext<MotionMode>('magma')

/** Sets the motion mode of every Magma component below it. */
export function MotionProvider({ mode, children }: { mode: MotionMode; children: ReactNode }) {
  return <MotionContext.Provider value={mode}>{children}</MotionContext.Provider>
}

/** The effective mode for a component: its own prop, else the provider's. */
export function useMotionMode(override?: MotionMode): MotionMode {
  const inherited = useContext(MotionContext)
  return override ?? inherited
}

/**
 * What `standard` changes in each component: the props that switch its physics off.
 * A prop the caller passes explicitly always wins. Add a component here to give it a standard mode.
 */
export const STANDARD_MOTION = {
  checkbox: { preset: 'flat' },
  select: { preset: 'flat' },
  tooltip: { preset: 'flat' },
  dialog: { variant: 'flat' },
  drawer: { variant: 'flat' },
  tabs: { preset: 'silk', elasticity: 0, residue: 0, adhesion: 0, amplitude: 0, rigid: true },
  slider: { liquid: false, rubberBanding: false, animatedNumbers: false },
  switch: { amplitude: 0, viscosity: 0, adhesion: 0, impact: 0 },
  progress: { fluidity: 0, amplitude: 0, bodyMotion: false },
  dataTable: { liquidSelection: false, bulkMotion: false },
  pagination: { stretch: 0, viscosity: 0, elasticity: 0 },
  commandPalette: { stretch: 0, viscosity: 0, elasticity: 0 },
  rating: { elasticity: 0, damping: 34 },
  calendar: { organicConnections: false, weekTransfer: false, liquidIndicator: false, viscosity: 100 },
} as const satisfies Record<string, Record<string, string | number | boolean>>

export type StandardMotionKey = keyof typeof STANDARD_MOTION

/** Applies the motion mode to a component's props: strips `motion` and, in standard mode, fills in the overrides. */
export function useMotionProps<T extends { motion?: MotionMode }>(component: StandardMotionKey, props: T): T {
  const mode = useMotionMode(props.motion)
  const { motion: _motion, ...rest } = props
  void _motion
  if (mode !== 'standard') return rest as T
  const next: Record<string, unknown> = { ...rest }
  for (const [key, value] of Object.entries(STANDARD_MOTION[component])) if (next[key] === undefined) next[key] = value
  return next as T
}
