import { Popover } from '@base-ui/react/popover'
import { SlidersHorizontal } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useContext, useRef, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { scope } from '../ui'
import { InspectorContext, MagmaRootContext, PanelSlotContext, useInspectorContext } from './context'
import { InspectorHeader, InspectorPanel } from './InspectorParts'
import styles from './Inspector.module.css'

interface InspectorRootProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The demo card. Presses and focus inside it never dismiss the inspector. */
  cardRef: RefObject<HTMLElement | null>
  children: ReactNode
}

/** Owns the open state of one inspector and wires dismissal rules. */
export function InspectorRoot({ open, onOpenChange, cardRef, children }: InspectorRootProps) {
  const actions = useRef<Popover.Root.Actions | null>(null)

  return (
    <InspectorContext.Provider value={{ open, actions }}>
      <Popover.Root
        open={open}
        modal={false}
        actionsRef={actions}
        onOpenChange={(next, details) => {
          if (!next) {
            const card = cardRef.current
            const target = details.event?.target as Node | null
            // The demo stays interactive: ignore presses on it.
            if (details.reason === 'outside-press' && target && card?.contains(target)) return details.cancel()
            if (details.reason === 'focus-out') {
              const related = (details.event as FocusEvent).relatedTarget as Node | null
              if (!related || card?.contains(related)) return details.cancel()
            }
            // Let Motion finish the exit before the popup leaves the DOM.
            details.preventUnmountOnClose()
          }
          onOpenChange(next)
        }}
      >
        {children}
      </Popover.Root>
    </InspectorContext.Provider>
  )
}

/** Settings button for the top-right corner of a card. */
export function InspectorTrigger({ className, label }: { className?: string; label: string }) {
  return (
    <Popover.Trigger className={className} aria-label={label} title={label}>
      <SlidersHorizontal size={15} />
    </Popover.Trigger>
  )
}

const HIDDEN = { opacity: 0, scale: 0.96, y: -6 }
const VISIBLE = { opacity: 1, scale: 1, y: 0 }

interface InspectorProps {
  title: string
  onReset: () => void
  children: ReactNode
}

/** The floating panel. Rendered by a demo; positioned against the card's trigger. */
export function Inspector({ title, onReset, children }: InspectorProps) {
  const ctx = useInspectorContext()
  const container = useContext(MagmaRootContext)
  const slot = useContext(PanelSlotContext)
  const reduced = useReducedMotion()
  if (slot) return createPortal(<InspectorPanel title={title} onReset={onReset}>{children}</InspectorPanel>, slot)
  if (!ctx) return null
  const { open, actions } = ctx

  return (
    <Popover.Portal container={container ?? undefined}>
      <Popover.Positioner className={styles.positioner} side="right" align="start" sideOffset={14} collisionPadding={12}>
        <Popover.Popup
          className={`${scope.scope} ${styles.popup}`}
          aria-label={`${title} properties`}
          render={
            <motion.div
              initial={reduced ? { opacity: 0 } : HIDDEN}
              animate={open ? VISIBLE : reduced ? { opacity: 0 } : HIDDEN}
              transition={
                reduced
                  ? { duration: 0 }
                  : open
                    ? { type: 'spring', visualDuration: 0.25, bounce: 0.12 }
                    : { duration: 0.14, ease: [0.22, 1, 0.36, 1] }
              }
              style={{ transformOrigin: 'var(--transform-origin, top left)' }}
              onAnimationComplete={() => {
                if (!open) actions.current?.unmount()
              }}
            />
          }
        >
          <InspectorHeader title={title} onReset={onReset} onClose={() => actions.current?.close()} />
          {children}
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  )
}
