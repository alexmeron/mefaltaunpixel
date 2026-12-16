import { Tooltip } from '@base-ui/react/tooltip'
import { useContext, type ReactNode } from 'react'
import { MagmaRootContext } from '../inspector'
import { Button, scope } from '../ui'
import styles from './SliderDetail.module.css'

interface IconTipProps {
  label: string
  onClick: () => void
  pressed?: boolean
  children: ReactNode
}

/** Icon-only Magma button with a tooltip. */
export function IconTip({ label, onClick, pressed, children }: IconTipProps) {
  const container = useContext(MagmaRootContext)
  return (
    <Tooltip.Root>
      <Tooltip.Trigger
        delay={150}
        render={<Button iconOnly variant="ghost" aria-label={label} aria-pressed={pressed} onClick={onClick}>{children}</Button>}
      />
      <Tooltip.Portal container={container ?? undefined}>
        <Tooltip.Positioner side="bottom" sideOffset={8} className={styles.tipPositioner}>
          <Tooltip.Popup className={`${scope.scope} ${styles.tip}`}>{label}</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}
