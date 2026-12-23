/**
 * Global defaults of every MagmaDrawer that does not pass its own props. Single source of truth:
 * the gallery card and the detail page both read from here.
 */
export type MagmaDrawerVariant = 'magma' | 'soft' | 'flat'

export const DRAWER_DEFAULTS = {
  variant: 'magma' as MagmaDrawerVariant,
  /** The left edge of the surface bends like a liquid while it opens, closes and is dragged. Only in Magma. */
  liquidEdge: true,
  /** Drag the handle on the left edge to dismiss. Nothing else drags the drawer. */
  dragToDismiss: true,
  /** Dragging against the drawer meets elastic resistance. Only in Magma. */
  elasticResistance: true,
  /** Backdrop blurs in step with the drawer. Not in Flat. */
  backdropMotion: true,
  /** Content enters one section after another. Not in Flat. */
  stagger: true,
  /** The page behind slides and shrinks while the drawer is open. */
  pushContent: false,
  /** Maximum bulge of the liquid edge, in px. */
  amplitude: 24,
  /** 0 reacts instantly, 1 is thick and slow to respond. */
  viscosity: 0.45,
  stiffness: 140,
  damping: 12,
}

/** Which effects each variant supports. */
export const DRAWER_SUPPORT: Record<MagmaDrawerVariant, { liquidEdge: boolean; elasticResistance: boolean; backdropMotion: boolean; stagger: boolean }> = {
  magma: { liquidEdge: true, elasticResistance: true, backdropMotion: true, stagger: true },
  soft: { liquidEdge: false, elasticResistance: false, backdropMotion: true, stagger: true },
  flat: { liquidEdge: false, elasticResistance: false, backdropMotion: false, stagger: false },
}
