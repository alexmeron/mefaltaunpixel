import { useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useCardLoop } from '../cardLoop'
import { tokens } from '../ui'
import { Film } from './Film'
import { SCENES, type Scene } from './scenes'
import styles from './Showcase.module.css'

/** One scene: the real component, played by the same scripted user gestures as its gallery card. */
function Stage({ scene, theme, scale }: { scene: Scene; theme: 'light' | 'dark'; scale: number }) {
  const card = useRef<HTMLDivElement>(null)
  useCardLoop(scene.id, card, 0, true)
  return (
    <div className={`${tokens.tokens} ${styles.stage}`} data-mg-theme={theme}>
      {/* Pointer events off: a real cursor over the stage would pause the scripted one. */}
      <div ref={card} className={styles.card} style={{ width: scene.width, zoom: scale }}>
        <div data-stage className={styles.inner}>{scene.node}</div>
      </div>
    </div>
  )
}

/**
 * Recording showcase. /showcase lists the options; /showcase?scene=slider&theme=light plays one component on a bare
 * stage; /showcase?film=1 plays the whole directed presentation (Space to start, R to restart).
 * Extra: scale=1.5 enlarges a single scene (CSS zoom). For a sharper video, prefer zooming the browser instead.
 */
export function ShowcasePage() {
  const [params] = useSearchParams()
  const scene = SCENES.find((s) => s.id === params.get('scene'))
  const themeParam = params.get('theme')

  if (params.has('film')) {
    const theme = themeParam === 'light' ? 'light' : themeParam === 'alternate' ? 'alternate' : 'dark'
    return <Film key={`${theme}-${params.has('autoplay')}`} autoplay={params.has('autoplay')} />
  }

  const theme = themeParam === 'light' ? 'light' : 'dark'
  const scale = Math.min(4, Math.max(0.5, Number(params.get('scale')) || 1))

  if (!scene) {
    return (
      <main className={`${tokens.tokens} ${styles.menu}`} data-mg-theme="dark">
        <h1>Magma showcase</h1>
        <p>Pick a scene, or play the whole presentation. Add <code>&amp;theme=light</code> or <code>&amp;scale=1.5</code> to the URL.</p>
        <ul>
          <li>
            <strong>Presentation</strong>
            <a href="/showcase?film=1&theme=dark">Dark</a>
            <a href="/showcase?film=1&theme=light">Light</a>
            <a href="/showcase?film=1&theme=alternate">Alternate</a>
          </li>
          {SCENES.map((s) => (
            <li key={s.id}>
              <strong>{s.name}</strong>
              <a href={`/showcase?scene=${s.id}&theme=dark`}>Dark</a>
              <a href={`/showcase?scene=${s.id}&theme=light`}>Light</a>
            </li>
          ))}
        </ul>
      </main>
    )
  }
  return <Stage key={`${scene.id}-${theme}`} scene={scene} theme={theme} scale={scale} />
}
