import { lazy, Suspense, useRef } from 'react'
import type { GummyLive } from '../gummy/GummyScene'
import { Slider, scope } from '../ui'
import styles from './Scenes.module.css'

const GummyScene = lazy(() => import('../gummy/GummyScene'))

/** The gummy bear on the left, three sliders on the right: how transparent it is, how it turns, its colour. */
export function BearSlider() {
  const live = useRef<GummyLive>({ scale: 100, rotation: 15, squish: 0, transparency: 65, roughness: 22, hue: 15 })
  const invalidate = useRef<(() => void) | null>(null)
  return (
    <div className={styles.bearRow}>
      <div className={styles.bear} role="img" aria-label="Gummy bear">
        <Suspense fallback={null}><GummyScene live={live} invalidateRef={invalidate} background="#1c1c20" /></Suspense>
      </div>
      <div className={`${scope.scope} ${styles.bearSlider}`}>
        <Slider
          label="Transparency" unit="%" defaultValue={65}
          onValueChange={(v) => { live.current.transparency = v as number; invalidate.current?.() }}
        />
        <Slider
          variant="bipolar" label="Rotation" unit="°" min={-180} max={180} step={1} defaultValue={15}
          onValueChange={(v) => { live.current.rotation = v as number; invalidate.current?.() }}
        />
        <Slider
          label="Hue" unit="°" min={0} max={360} step={1} defaultValue={15}
          onValueChange={(v) => { live.current.hue = v as number; invalidate.current?.() }}
        />
      </div>
    </div>
  )
}
