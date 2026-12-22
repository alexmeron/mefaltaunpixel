import { createContext, useContext } from 'react'
import type { Popover } from '@base-ui/react/popover'

export interface InspectorContextValue {
  open: boolean
  actions: React.RefObject<Popover.Root.Actions | null>
}

export const InspectorContext = createContext<InspectorContextValue | null>(null)
export const useInspectorContext = () => useContext(InspectorContext)

/** On detail views, inspectors render as a regular panel inside this element instead of floating. */
export const PanelSlotContext = createContext<HTMLElement | null>(null)

export { MagmaRootContext } from '../ui/foundations/rootContext'
