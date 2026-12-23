import type { MotionMode } from '../../foundations/motionMode'
import type { ReactNode } from 'react'
import type { TabsParams, TabsPresetId, TabsVariant } from './tabsPhysics'
import type { WithNative } from '../_internal/props'

export interface TabItem {
  value: string
  label: ReactNode
}

/** The props of the component itself. `TabsProps` adds every attribute of the native `<div>`. */
export interface TabsOwnProps extends Partial<TabsParams> {
  /** Both edges move together: no stretch. Standard motion sets it. */
  rigid?: boolean
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  items: TabItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string, previous: string) => void
  variant?: TabsVariant
  /** Starting point of the motion; individual parameters override it. */
  preset?: TabsPresetId
  /** Brand accent for the indicator. */
  accent?: boolean
  /** Slow motion: the moves last 3.5x longer. */
  slow?: boolean
  'aria-label'?: string
  className?: string
}

/** `id`, `role`, `style`, `title`, `data-*`, `aria-*`, events and `ref` go to the root element. */
export type TabsProps = WithNative<TabsOwnProps, 'div'>
