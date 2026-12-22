import type { MotionMode } from '../../foundations/motionMode'
import type { ReactNode } from 'react'
import type { MagmaTooltipPreset, MagmaTooltipTool, MagmaTooltipVariant } from './Tooltip.defaults'
import type { TooltipGroup } from './tooltipEngine'
import type { WithNative } from '../_internal/props'

/** The props of the component itself. `MagmaTooltipProps` adds every attribute of the native `<div>`. */
export interface MagmaTooltipOwnProps {
  /** `magma` (liquid physics, the default) or `standard` (plain behaviour, smooth transitions). Falls back to the nearest MotionProvider. */
  motion?: MotionMode
  variant?: MagmaTooltipVariant
  /** Toolbar tools. Defaults to the eight of the reference. */
  tools?: MagmaTooltipTool[]
  /** Accessible name of the toolbar. */
  'aria-label'?: string
  preset?: MagmaTooltipPreset
  /** px between tooltip and trigger. */
  offset?: number
  /** ms before the first tooltip opens. */
  delay?: number
  duration?: number
  stretch?: number
  viscosity?: number
  elasticity?: number
  arrowStretch?: number
  magnetism?: number
  /** One tooltip travels between triggers instead of each opening its own. */
  shared?: boolean
  /** Orange tooltip. Off by default. */
  accent?: boolean
  /** `sm` is the compact bar of the gallery card. */
  size?: 'sm' | 'md'
  /** Slow motion, to inspect the animation. */
  slow?: boolean
  /** Toolbars in one group can be driven together. A lone toolbar needs none. */
  group?: TooltipGroup
  /** Makes the tools plain actions: `onToolSelect` runs on click and no tool stays pressed (the bulk bar of the data table). */
  onToolSelect?: (index: number) => void
  /** Indexes of the tools preceded by a divider. */
  dividers?: number[]
  /** Rendered inside the bar before the tools, followed by a divider. */
  leading?: ReactNode
  className?: string
}

/** `id`, `role`, `style`, `title`, `data-*`, `aria-*`, events and `ref` go to the root element. */
export type MagmaTooltipProps = WithNative<MagmaTooltipOwnProps, 'div'>
