import { useLayoutEffect, useRef, useState } from 'react'
import { animate } from 'motion'
import { useLanguage } from '../../context/LanguageContext'
import { Button, MagmaDrawer, Slider, Switch, scope } from '../ui'
import type { MagmaDrawerProps } from '../ui'
import { drawerText } from './copy'
import styles from './DrawerDetail.module.css'

const THEMES = ['light', 'dark', 'system'] as const
const ACCENTS = ['#dedee2', '#ff602c', '#86b99e', '#7297e9', '#ac8bdf']
const INITIAL = { theme: 'dark' as (typeof THEMES)[number], accent: 0, scale: 100, compact: false, animations: true }
type Prefs = typeof INITIAL

/** Theme options. The selection border is liquid: its leading edge runs ahead and the trailing one follows, so it stretches between options. */
function ThemePicker<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  const box = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLSpanElement>(null)
  const edges = useRef<{ l: number; r: number } | null>(null)
  const anims = useRef<{ stop: () => void }[]>([])
  useLayoutEffect(() => {
    const el = box.current?.querySelector<HTMLElement>('[aria-checked="true"]')
    const rg = ring.current
    if (!el || !rg) return
    const to = { l: el.offsetLeft, r: el.offsetLeft + el.offsetWidth }
    const from = edges.current
    const paint = () => { const e = edges.current!; rg.style.left = `${e.l}px`; rg.style.width = `${Math.max(0, e.r - e.l)}px` }
    anims.current.forEach((a) => a.stop())
    if (!from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { edges.current = to; paint(); return }
    const right = to.l > from.l
    const run = (key: 'l' | 'r', lead: boolean) => animate(from[key], to[key], {
      type: 'spring', stiffness: lead ? 420 : 240, damping: lead ? 30 : 24,
      onUpdate: (v) => { edges.current![key] = v; paint() },
    })
    edges.current = { ...from }
    anims.current = [run('r', right), run('l', !right)]
  }, [value])
  return (
    <div ref={box} className={styles.themes} role="radiogroup" aria-label={label}>
      <span ref={ring} className={styles.ring} aria-hidden />
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={value === o.value} className={styles.theme} data-theme-option={o.value} onClick={() => onChange(o.value)}>
          <span className={styles.thumb} />{o.label}
        </button>
      ))}
    </div>
  )
}

type Effects = Omit<MagmaDrawerProps, 'trigger' | 'title' | 'description' | 'children' | 'footer' | 'closeLabel'>

/** The reference example: "Appearance settings". Saving remembers the preferences; cancelling restores them. */
export function AppearanceDrawer({ onSaved, ...effects }: Effects & { onSaved?: (message: string) => void }) {
  const t = drawerText(useLanguage().language)
  const [saved, setSaved] = useState<Prefs>(INITIAL)
  const [draft, setDraft] = useState<Prefs>(INITIAL)
  const patch = (next: Partial<Prefs>) => setDraft((d) => ({ ...d, ...next }))
  return (
    <div className={scope.scope}>
      <MagmaDrawer
        {...effects}
        trigger={<Button variant="primary" onClick={() => setDraft(saved)}>{t.open}</Button>}
        title={t.title} description={t.description} closeLabel={t.closeLabel}
        footer={({ close }) => (
          <>
            <Button variant="secondary" onClick={close}>{t.cancel}</Button>
            <Button variant="primary" onClick={() => { setSaved(draft); onSaved?.(t.saved); close() }}>{t.save}</Button>
          </>
        )}
      >
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>{t.theme}</h3>
          <ThemePicker label={t.theme} value={draft.theme} options={THEMES.map((k) => ({ value: k, label: t.themes[k] }))} onChange={(theme) => patch({ theme })} />
        </section>
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>{t.accent}</h3>
          <div className={styles.colors} role="radiogroup" aria-label={t.accent}>
            {ACCENTS.map((c, i) => (
              <button key={c} type="button" role="radio" aria-checked={draft.accent === i} aria-label={t.accents[i]} className={styles.swatch} style={{ ['--c' as string]: c }} onClick={() => patch({ accent: i })} />
            ))}
          </div>
        </section>
        <section className={styles.section}>
          <Slider label={t.scale} min={80} max={120} step={5} unit="%" value={draft.scale} onValueChange={(scale) => patch({ scale })} />
        </section>
        <section className={styles.section}>
          <div className={styles.setting}><span>{t.compact}</span><Switch size="lg" aria-label={t.compact} checked={draft.compact} onCheckedChange={(compact) => patch({ compact })} /></div>
          <div className={styles.setting}><span>{t.animations}</span><Switch size="lg" aria-label={t.animations} checked={draft.animations} onCheckedChange={(animations) => patch({ animations })} /></div>
        </section>
      </MagmaDrawer>
    </div>
  )
}
