import type { ReactNode } from 'react'
import { ButtonDemo } from '../demos/ButtonDemo'
import { CalendarDemo } from '../demos/CalendarDemo'
import { ProgressDemo } from '../demos/ProgressDemo'
import { StepperDemo } from '../demos/StepperDemo'
import { TableDemo } from '../demos/TableDemo'
import { TooltipDemo } from '../demos/TooltipDemo'
import { BearSlider } from './BearSlider'
import { TOOLTIP_TOOLS, Tabs, scope } from '../ui'

const TABS = ['Overview', 'Activity', 'Settings', 'More'].map((label, i) => ({ value: String(i), label }))


export interface Scene {
  /** Also the id of the scripted gesture loop that plays it. */
  id: string
  name: string
  tagline: string
  width: number
  /** How long the component stays on screen, in ms. Each is timed to end right after one full lap of its gestures. */
  hold: number
  /** Wait before its gestures start, on top of the loop's own 0.3 s. Pointer-driven ones wait for the entrance to settle. */
  start: number
  /** Whether the entrance blurs it (heavy over a 3D canvas). */
  blur?: boolean
  /** Where the component comes from when it enters (it leaves turning the other way). */
  from: { x: number; y: number; rotate: number; scale: number }
  node: ReactNode
}

/** The loop itself waits 0.3 s before it starts (it watches for the scene to be on screen). */
const LOOP_WAIT = 300
const TOOLS = TOOLTIP_TOOLS.length

export const SCENES: Scene[] = [
  {
    id: 'slider', name: 'Slider', tagline: 'Liquid thumbs that stretch with your hand.', width: 900, start: 500, hold: 500 + LOOP_WAIT + 7268 + 500, blur: false,
    from: { x: -160, y: 50, rotate: -18, scale: 0.7 },
    node: <BearSlider />,
  },
  {
    id: 'tabs', name: 'Tabs', tagline: 'The indicator flows from one tab to the next.', width: 520, start: 0, hold: LOOP_WAIT + 3300 + 100,
    from: { x: 0, y: 120, rotate: 9, scale: 0.8 },
    node: <div className={scope.scope}><Tabs aria-label="Tabs" variant="pill" items={TABS} defaultValue="0" /></div>,
  },
  {
    id: 'button', name: 'Button', tagline: 'Progress that rises like a liquid, then confirms.', width: 360, start: 0, hold: LOOP_WAIT + 7500 + 300 - 400,
    from: { x: 0, y: 0, rotate: -35, scale: 0.4 },
    node: <ButtonDemo />,
  },
  {
    id: 'calendar', name: 'Calendar', tagline: 'Ranges connect like drops of water, month after month.', width: 420, start: 300, hold: 300 + LOOP_WAIT + 9300 + 300,
    from: { x: 170, y: 40, rotate: 14, scale: 0.8 },
    node: <CalendarDemo />,
  },
  {
    id: 'table', name: 'Data Table', tagline: 'Tooltips, selection that pools, rows you can move.', width: 880, start: 500, hold: 500 + LOOP_WAIT + 8312 + 400,
    from: { x: 0, y: 140, rotate: -4, scale: 0.85 },
    node: <TableDemo />,
  },
  {
    id: 'tooltip', name: 'Tooltip', tagline: 'One liquid bubble that follows you across the toolbar.', width: 480, start: 500, hold: 500 + LOOP_WAIT + (TOOLS * 850 - 100) + 700 + 500,
    from: { x: -150, y: -60, rotate: 12, scale: 0.75 },
    node: <TooltipDemo />,
  },
  {
    id: 'progress', name: 'Progress', tagline: 'A liquid edge that waves while it advances, then turns green.', width: 360, start: 0, hold: 8500,
    from: { x: 0, y: 0, rotate: 8, scale: 0.55 },
    node: <ProgressDemo once />,
  },
  {
    id: 'stepper', name: 'Stepper', tagline: 'Digits that roll. Hold to count.', width: 360, start: 0, hold: LOOP_WAIT + 6050 + 400,
    from: { x: 0, y: -120, rotate: -10, scale: 0.7 },
    node: <StepperDemo />,
  },
]
