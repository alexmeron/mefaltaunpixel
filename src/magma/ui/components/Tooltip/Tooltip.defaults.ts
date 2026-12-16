/**
 * Global defaults of every MagmaTooltip that does not pass its own props. Single source of truth:
 * the gallery card, the detail page and its Variants all read from here.
 */
export type MagmaTooltipVariant = 'elastic' | 'liquid' | 'floating'
export type MagmaTooltipPreset = 'flat' | 'soft' | 'magma'

/** The motion half of a configuration: what a preset sets. */
export interface MagmaTooltipPhysics {
  preset: MagmaTooltipPreset
  /** ms */
  duration: number
  /** % */
  stretch: number
  /** % */
  viscosity: number
  /** % */
  elasticity: number
  /** % */
  arrowStretch: number
  /** % */
  magnetism: number
}

export const TOOLTIP_DEFAULTS = {
  variant: 'liquid' as MagmaTooltipVariant,
  preset: 'soft' as MagmaTooltipPreset,
  /** px between the tooltip and its trigger. */
  offset: 13,
  /** ms before the first tooltip opens. */
  delay: 180,
  duration: 300,
  stretch: 26,
  viscosity: 28,
  elasticity: 20,
  arrowStretch: 70,
  magnetism: 32,
  shared: true,
  accent: false,
}

/** [duration, stretch, viscosity, elasticity, arrowStretch, magnetism] of each preset, as in the reference. */
export const TOOLTIP_PRESETS: Record<MagmaTooltipPreset, MagmaTooltipPhysics> = {
  flat: { preset: 'flat', duration: 140, stretch: 0, viscosity: 0, elasticity: 0, arrowStretch: 0, magnetism: 0 },
  soft: { preset: 'soft', duration: 300, stretch: 26, viscosity: 28, elasticity: 20, arrowStretch: 70, magnetism: 32 },
  magma: { preset: 'magma', duration: 440, stretch: 55, viscosity: 48, elasticity: 38, arrowStretch: 100, magnetism: 55 },
}

const KEYS = ['duration', 'stretch', 'viscosity', 'elasticity', 'arrowStretch', 'magnetism'] as const

/** The preset a physics configuration equals, or null when it has been customised. */
export const matchTooltipPreset = (p: Omit<MagmaTooltipPhysics, 'preset'>): MagmaTooltipPreset | null =>
  (Object.keys(TOOLTIP_PRESETS) as MagmaTooltipPreset[]).find((id) => KEYS.every((k) => TOOLTIP_PRESETS[id][k] === p[k])) ?? null

export interface MagmaTooltipTool {
  icon: keyof typeof TOOLTIP_ICONS
  label: string
  /** Shortcut shown in the tooltip. */
  shortcut?: string
}

/** SVG paths (24 x 24) of the reference toolbar. */
export const TOOLTIP_ICONS = {
  move: 'M5 3l14 10-7 1-3 7z',
  frame: 'M8 3v18M16 3v18M3 8h18M3 16h18',
  square: 'M7 4h10a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3z',
  pen: 'M4 4l13 3 3 8-5 5-8-3zM4 4l8 8M15 20l5-5M15 13a2 2 0 11-4 0 2 2 0 014 0',
  text: 'M5 7V4h14v3M12 4v16M8 20h8',
  hand: 'M7 12V6a1.5 1.5 0 013 0v5-7a1.5 1.5 0 013 0v7-6a1.5 1.5 0 013 0v7-4a1.5 1.5 0 013 0v7a7 7 0 01-7 7h-1c-3 0-5-3-7-6l-1-2q0-3 3-1l1 1z',
  check: 'M4 12l5 5L20 6',
  archive: 'M3 4h18v4H3zM5 8v12h14V8M9 12h6',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',
  close: 'M6 6l12 12M18 6L6 18',
  comment: 'M5 4h14a2 2 0 012 2v10a2 2 0 01-2 2H10l-6 4v-4a2 2 0 01-2-2V6a2 2 0 013-2z',
} as const

/** The seven tools of the toolbar. The divider goes before the 6th. */
export const TOOLTIP_TOOLS: MagmaTooltipTool[] = [
  { icon: 'move', label: 'Move', shortcut: 'V' },
  { icon: 'frame', label: 'Frame', shortcut: 'F' },
  { icon: 'square', label: 'Rectangle', shortcut: 'R' },
  { icon: 'pen', label: 'Pen', shortcut: 'P' },
  { icon: 'text', label: 'Text', shortcut: 'T' },
  { icon: 'hand', label: 'Hand tool', shortcut: 'H' },
  { icon: 'comment', label: 'Add comment', shortcut: 'C' },
]
export const TOOLTIP_DIVIDERS = [5]

/** Slow-motion multiplier of the reference. */
export const TOOLTIP_SLOW = 3.5
