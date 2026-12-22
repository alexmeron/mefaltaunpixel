import type { MotionMode } from '../../foundations/motionMode'
import type { ReactNode, RefObject } from 'react'
import type { MagmaDrawerVariant } from './Drawer.defaults'

export interface MagmaDrawerApi {
  /** Closes the drawer with its dismiss animation. */
  close: () => void
}

export interface MagmaDrawerProps {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  /** The element that opens the drawer. */
  trigger: ReactNode
  title: string
  description?: string
  /** Scrollable body. A function receives `close`. */
  children?: ReactNode | ((api: MagmaDrawerApi) => ReactNode)
  /** Row of actions at the bottom. A function receives `close`. */
  footer?: ReactNode | ((api: MagmaDrawerApi) => ReactNode)
  closeLabel?: string
  variant?: MagmaDrawerVariant
  liquidEdge?: boolean
  dragToDismiss?: boolean
  elasticResistance?: boolean
  backdropMotion?: boolean
  stagger?: boolean
  pushContent?: boolean
  /** Element pushed by `pushContent`. Defaults to the page's <main>. */
  pushTarget?: RefObject<HTMLElement | null>
  amplitude?: number
  viscosity?: number
  stiffness?: number
  damping?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Element focused on open. Defaults to the first focusable one. */
  initialFocus?: RefObject<HTMLElement | null>
  className?: string
}
