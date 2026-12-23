import type { MotionMode } from '../../foundations/motionMode'
import type { MagmaCommand, MagmaCommandPaletteLabels } from './CommandPalette.defaults'
import type { WithNative } from '../_internal/props'

/** The props of the component itself. `MagmaCommandPaletteProps` adds every attribute of the native `<div>`. */
export interface MagmaCommandPaletteOwnProps {
  /**
   * `magma` (the default) or `standard`. In standard the hovered row gets a plain rounded bar that slides between rows,
   * with no curvature, and the icons use their calm physics. Falls back to the nearest MotionProvider.
   */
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

/** `id`, `role`, `style`, `title`, `data-*`, `aria-*`, events and `ref` go to the root element. */
export type MagmaCommandPaletteProps = WithNative<MagmaCommandPaletteOwnProps, 'div'>
