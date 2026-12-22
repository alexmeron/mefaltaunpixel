import type { MotionMode } from '../../foundations/motionMode'
import type { ReactNode, RefObject } from 'react'
import type { MagmaDrawerVariant } from './Drawer.defaults'
import type { WithNative } from '../_internal/props'

export interface MagmaDrawerApi {
  /** Closes the drawer with its dismiss animation. */
  close: () => void
}

/** The props of the component itself. `MagmaDrawerProps` adds every attribute of the native `<div>`. */
export interface MagmaDrawerOwnProps {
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

/** `id`, `role`, `style`, `title`, `data-*`, `aria-*`, events and `ref` go to the drawer surface (the popup). The drag-to-close pointer events are the drawer's own. */
export type MagmaDrawerProps = WithNative<MagmaDrawerOwnProps, 'div'>
