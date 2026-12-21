import { useEffect, useRef, useState } from 'react'
import { ACTIVITY_VARIANTS, MagmaActivity, scope } from '../ui'

/** Gallery card: Activity alone, collapsed, Swarm, Monochrome. No inspector. The card's loop walks the formations. */
export function ActivityDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  useEffect(() => {
    const el = ref.current
    const next = () => setI((n) => (n + 1) % ACTIVITY_VARIANTS.length)
    el?.addEventListener('activity-next', next)
    return () => el?.removeEventListener('activity-next', next)
  }, [])
  return (
    <div ref={ref} className={scope.scope} style={{ width: '100%', display: 'grid', justifyItems: 'center' }}>
      <MagmaActivity variant={ACTIVITY_VARIANTS[i]} />
    </div>
  )
}
