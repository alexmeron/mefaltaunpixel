import type { ReactNode } from 'react'
import type { TabsParams, TabsPresetId, TabsVariant } from './tabsPhysics'

export interface TabItem {
  value: string
  label: ReactNode
}

export interface TabsProps extends Partial<TabsParams> {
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
