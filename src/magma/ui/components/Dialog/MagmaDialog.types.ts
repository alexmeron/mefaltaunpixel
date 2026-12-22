import type { MotionMode } from '../../foundations/motionMode'
import type { ReactNode } from 'react'
import type { MagmaDialogVariant } from './Dialog.defaults'

export interface MagmaDialogApi {
  /** Closes the dialog with its dismiss animation. */
  close: () => void
}

export interface MagmaDialogProps {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  /** The element that opens the dialog. It is also where Morph grows from. */
  trigger: ReactNode
  title: string
  description?: string
  /** Body of the dialog. A function receives `close`. */
  children?: ReactNode | ((api: MagmaDialogApi) => ReactNode)
  /** Row of actions at the bottom. A function receives `close`. */
  footer?: ReactNode | ((api: MagmaDialogApi) => ReactNode)
  closeLabel?: string
  variant?: MagmaDialogVariant
  stagger?: boolean
  elastic?: boolean
  backdropMotion?: boolean
  morph?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Element focused on open. Defaults to the first focusable one. */
  initialFocus?: React.RefObject<HTMLElement | null>
  className?: string
}
