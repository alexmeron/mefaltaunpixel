import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from 'react'
import { InspectorPanel, InspectorSection } from '../inspector'
import { MagmaSelect, scope } from '../ui'
import type { MagmaSelectOption } from '../ui'
import type { GummyLive } from './GummyScene'
import type { GummyAccessory, GummyExtra, GummyMaterialId } from './gummyExtraState'
import styles from './GummyLab.module.css'

// The same scene as the Gummy Lab, loaded from the same lazy chunk.
const GummyScene = lazy(() => import('./GummyScene'))

/** The Gummy Lab's initial state. The bear starts exactly as in the Slider demo. */
const LIVE: GummyLive = { scale: 100, rotation: 15, squish: 0, transparency: 65, roughness: 22, hue: 15 }

// Flavours set an initial tint; the Colour select can then override it.
const FLAVORS: Record<string, { en: string; color: string }> = {
  orange: { en: 'Orange', color: 'magma' },
  strawberry: { en: 'Strawberry', color: 'ember' },
  lemon: { en: 'Lemon', color: 'lemon' },
  apple: { en: 'Apple', color: 'apple' },
  grape: { en: 'Grape', color: 'iris' },
  raspberry: { en: 'Raspberry', color: 'raspberry' },
  mint: { en: 'Mint', color: 'sage' },
  blueberry: { en: 'Blueberry', color: 'ocean' },
  peach: { en: 'Peach', color: 'amber' },
  cherry: { en: 'Cherry', color: 'cherry' },
}

// Tint of each colour option: [hue, saturation, lightness]. Magma is the original bear.
const COLORS: { value: string; en: string; hex: string; group: 'warm' | 'cool' | 'neutral'; hsl: [number, number, number] }[] = [
  { value: 'magma', en: 'Magma', hex: '#ff602c', group: 'warm', hsl: [15, 1, 0.57] },
  { value: 'ember', en: 'Ember', hex: '#e64754', group: 'warm', hsl: [355, 0.8, 0.55] },
  { value: 'amber', en: 'Amber', hex: '#edb349', group: 'warm', hsl: [40, 0.9, 0.55] },
  { value: 'lemon', en: 'Lemon', hex: '#e6d83c', group: 'warm', hsl: [56, 0.85, 0.52] },
  { value: 'raspberry', en: 'Raspberry', hex: '#d63a78', group: 'warm', hsl: [338, 0.7, 0.52] },
  { value: 'cherry', en: 'Cherry', hex: '#b8192e', group: 'warm', hsl: [351, 0.8, 0.42] },
  { value: 'sage', en: 'Sage', hex: '#82b69a', group: 'cool', hsl: [150, 0.45, 0.55] },
  { value: 'apple', en: 'Apple', hex: '#7ccb4a', group: 'cool', hsl: [100, 0.6, 0.5] },
  { value: 'ocean', en: 'Ocean', hex: '#558eee', group: 'cool', hsl: [219, 0.8, 0.62] },
  { value: 'iris', en: 'Iris', hex: '#a887ea', group: 'cool', hsl: [263, 0.7, 0.7] },
  { value: 'glacier', en: 'Glacier', hex: '#7ad7de', group: 'cool', hsl: [185, 0.6, 0.65] },
  { value: 'graphite', en: 'Graphite', hex: '#96969f', group: 'neutral', hsl: [240, 0.04, 0.6] },
  { value: 'pearl', en: 'Pearl', hex: '#e4e1d9', group: 'neutral', hsl: [45, 0.15, 0.88] },
  { value: 'basalt', en: 'Basalt', hex: '#555661', group: 'neutral', hsl: [235, 0.08, 0.36] },
]

const copy = {
  en: {
    title: 'Gummy Friends', desc: 'Dress up the gummy: pick its material, flavour, colour and accessories.', panel: 'Customise',
    viewer: 'Interactive 3D gummy bear. Drag to rotate.', noGl: '3D preview is not available on this device.', loading: 'Loading…',
    material: 'Material', flavor: 'Flavor', color: 'Color', accessories: 'Accessories', pickAccessories: 'Pick accessories',
    materials: { gelatin: 'Gelatin', sugar: 'Sugar', caramel: 'Caramel', chocolate: 'Chocolate' },
    accessory: { glasses: 'Glasses', cap: 'Cap', bow: 'Bow tie' },
    groups: { warm: 'Warm', cool: 'Cool', neutral: 'Neutral' }, search: 'Search…', empty: 'No results found', clear: 'Clear selection',
  },
} as const

const subscribeTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}
const readTheme = () => document.documentElement.getAttribute('data-theme') ?? 'light'

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}
const wrap = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180
const colorOf = (id: string) => COLORS.find((c) => c.value === id) ?? COLORS[0]

const INITIAL = { material: 'gelatin' as GummyMaterialId, flavor: 'orange', color: 'magma', accessories: [] as GummyAccessory[] }

/** The Gummy Lab's bear, dressed with four real Magma Selects. */
export function GummyFriends() {
  
  const lang = 'en'
  const t = copy[lang]
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => 'light')

  const [state, setState] = useState(INITIAL)
  const [resetKey, setResetKey] = useState(0)
  const [rotation, setRotation] = useState(LIVE.rotation)
  const [near, setNear] = useState(false)
  const [webgl] = useState(() => (typeof document === 'undefined' ? true : hasWebGL()))
  const [background, setBackground] = useState('#1a1a1c')
  const rootRef = useRef<HTMLElement>(null)
  const viewerRef = useRef<HTMLDivElement>(null)

  const live = useRef<GummyLive>({ ...LIVE })
  const invalidateRef = useRef<(() => void) | null>(null)
  const extra = useRef<GummyExtra>({ material: 'gelatin', tint: { h: 15, s: 1, l: 0.57 }, accessories: [], kick: 0 })

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '300px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (viewerRef.current) setBackground(getComputedStyle(viewerRef.current).backgroundColor)
  }, [theme])

  // Real-time: the refs are what the scene reads each frame.
  const first = useRef(true)
  useEffect(() => {
    const [h, s, l] = colorOf(state.color).hsl
    extra.current.material = state.material
    extra.current.tint = { h, s, l }
    extra.current.accessories = state.accessories
    if (!first.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) extra.current.kick = 1
    first.current = false
    invalidateRef.current?.()
  }, [state])
  useEffect(() => { live.current.rotation = rotation; invalidateRef.current?.() }, [rotation])

  const drag = useRef<{ id: number; x: number; rotation: number } | null>(null)
  const onDown = (e: PointerEvent<HTMLDivElement>) => { drag.current = { id: e.pointerId, x: e.clientX, rotation }; e.currentTarget.setPointerCapture(e.pointerId) }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (d && d.id === e.pointerId) setRotation(Math.round(wrap(d.rotation + (e.clientX - d.x) * 0.6)))
  }
  const onUp = (e: PointerEvent<HTMLDivElement>) => { if (drag.current?.id === e.pointerId) drag.current = null }

  const reset = () => { setState(INITIAL); setRotation(LIVE.rotation); setResetKey((k) => k + 1) }

  const flavorOptions: MagmaSelectOption[] = Object.entries(FLAVORS).map(([value, f]) => ({ value, label: f[lang], color: colorOf(f.color).hex }))
  const colorOptions: MagmaSelectOption[] = COLORS.map((c) => ({ value: c.value, label: c[lang], color: c.hex, group: t.groups[c.group] }))
  const materialColors = { gelatin: '#ff8a5c', sugar: '#f2efe9', caramel: '#c8802e', chocolate: '#5a3825' }
  const materialOptions: MagmaSelectOption[] = (Object.keys(t.materials) as GummyMaterialId[]).map((m) => ({ value: m, label: t.materials[m], color: materialColors[m] }))
  const accessoryColors = { glasses: '#16161a', cap: '#2f4b9a', bow: '#e8e6e1' }
  const accessoryOptions: MagmaSelectOption[] = (Object.keys(t.accessory) as GummyAccessory[]).map((a) => ({ value: a, label: t.accessory[a], color: accessoryColors[a] }))
  const text = { emptyLabel: t.empty, clearLabel: t.clear, searchPlaceholder: t.search }

  return (
    <section ref={rootRef} className={styles.section} aria-labelledby="friends-title">
      <header className={styles.head}>
        <h3 id="friends-title" className={styles.title}>{t.title}</h3>
        <p className={styles.desc}>{t.desc}</p>
      </header>

      <div className={styles.layout}>
        <div
          ref={viewerRef} className={styles.viewer} role="img" aria-label={t.viewer}
          onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
        >
          {!webgl ? <p className={styles.note}>{t.noGl}</p> : near ? (
            <Suspense fallback={<p className={styles.note}>{t.loading}</p>}>
              <GummyScene live={live} invalidateRef={invalidateRef} background={background} extra={extra} />
            </Suspense>
          ) : null}
        </div>

        <InspectorPanel title={t.panel} onReset={reset}>
          <InspectorSection>
            <div className={scope.scope} style={{ display: 'grid', gap: 14 }}>
              <MagmaSelect key={`m${resetKey}`} {...text} label={t.material} options={materialOptions} value={state.material}
                onValueChange={(v) => setState((s) => ({ ...s, material: v as GummyMaterialId }))} />
              <MagmaSelect key={`f${resetKey}`} {...text} variant="searchable" label={t.flavor} options={flavorOptions} value={state.flavor}
                onValueChange={(v) => setState((s) => ({ ...s, flavor: v as string, color: FLAVORS[v as string]?.color ?? s.color }))} />
              <MagmaSelect key={`c${resetKey}`} {...text} variant="grouped" label={t.color} options={colorOptions} value={state.color}
                onValueChange={(v) => setState((s) => ({ ...s, color: v as string }))} />
              <MagmaSelect key={`a${resetKey}`} {...text} variant="multiple" label={t.accessories} placeholder={t.pickAccessories} options={accessoryOptions} value={state.accessories}
                onValueChange={(v) => setState((s) => ({ ...s, accessories: v as GummyAccessory[] }))} />
            </div>
          </InspectorSection>
        </InspectorPanel>
      </div>
    </section>
  )}
