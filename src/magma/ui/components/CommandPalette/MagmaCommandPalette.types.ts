import type { MotionMode } from '../../foundations/motionMode'
import type { MagmaCommand, MagmaCommandPaletteLabels } from './CommandPalette.defaults'

export interface MagmaCommandPaletteProps {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  commands: MagmaCommand[]
  labels: MagmaCommandPaletteLabels
  /** Liquid selection, in the Select's units. Default: its Soft preset. */
  duration?: number
  stretch?: number
  viscosity?: number
  elasticity?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Opens and closes with Cmd/Ctrl + K from anywhere in the page. */
  shortcut?: boolean
  /** Called when a command is activated, with Enter or a click. */
  onExecute?: (command: MagmaCommand) => void
  /** Tighter spacing, for containers that cannot hold the full height (the gallery card). */
  compact?: boolean
  className?: string
}
