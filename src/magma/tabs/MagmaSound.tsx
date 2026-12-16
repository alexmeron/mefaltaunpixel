import { Slider as BaseSlider } from '@base-ui/react/slider'
import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Button, Slider, Tabs, scope } from '../ui'
import type { TabsProps } from '../ui'
import styles from './MagmaSound.module.css'

interface Song { name: string; colors: [string, string, string]; notes: number[]; lyrics: string[] }

const SONGS: Song[] = [
  { name: 'Afterglow', colors: ['#39162b', '#ed4625', '#ffbd71'], notes: [220, 261.63, 329.63, 392, 440, 523.25], lyrics: ['The last light on the avenue', 'A quiet little shade of blue', 'I hear the city breathing slow', 'We follow where the shadows go', 'A trace of summer on your skin', 'The night is gently settling in', 'Nothing left for us to know', 'Just the warmth of afterglow'] },
  { name: 'Deep Water', colors: ['#07182c', '#215bb5', '#76e5de'], notes: [146.83, 174.61, 220, 293.66, 349.23, 440], lyrics: ['Underneath the silver tide', 'We let the world go passing by', 'Every sound dissolves in blue', 'Every wave returns to you', 'There is no need to hurry now', 'The ocean shows us gently how', 'To drift beyond the fading shore', 'And find a little stillness more'] },
  { name: 'Slow Orbit', colors: ['#241735', '#7547c6', '#eda9ef'], notes: [164.81, 196, 246.94, 329.63, 392, 493.88], lyrics: ['A little further from the ground', 'Our silent circles turning round', 'The stars are scattered on the floor', 'We leave our names beside the door', 'A weightless moment passing through', 'A distant sun in shades of blue', 'Another turn around the light', 'Another orbit through the night'] },
]
const LENGTH = 48
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const time = (s: number) => `0:${String(Math.floor(s)).padStart(2, '0')}`

/** The reference's cover(): generative artwork on a canvas. */
function paintCover(canvas: HTMLCanvasElement, index: number) {
  const c = canvas.getContext('2d')
  if (!c) return
  const colors = SONGS[index].colors
  canvas.width = canvas.height = 450
  c.fillStyle = colors[0]; c.fillRect(0, 0, 450, 450)
  c.save(); c.translate(225, 225); c.rotate(-0.65 + index * 0.5)
  for (let i = 0; i < 80; i++) {
    c.beginPath()
    const r = 245 - i * 2.7
    for (let j = 0; j <= 300; j++) {
      const a = (j / 300) * Math.PI * 2
      const radius = r * (1 + 0.19 * Math.sin(3 * a + i * 0.035) + 0.08 * Math.sin(5 * a - i * 0.02))
      const x = Math.cos(a) * radius, y = Math.sin(a) * radius * 0.76
      if (j) c.lineTo(x, y); else c.moveTo(x, y)
    }
    c.closePath()
    const g = c.createLinearGradient(-r, -r, r, r)
    g.addColorStop(0, colors[0]); g.addColorStop(0.45, colors[1]); g.addColorStop(0.82, colors[2]); g.addColorStop(1, colors[1])
    c.fillStyle = g; c.fill()
    c.strokeStyle = 'rgba(255,255,255,.09)'; c.lineWidth = 0.8; c.stroke()
    c.rotate(0.013)
  }
  c.restore()
  const data = c.getImageData(0, 0, 450, 450)
  for (let i = 0; i < data.data.length; i += 4) { const n = (Math.random() - 0.5) * 16; for (let j = 0; j < 3; j++) data.data[i + j] += n }
  c.putImageData(data, 0, 0)
}

function Cover({ index, className }: { index: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => { if (ref.current) paintCover(ref.current, index) }, [index])
  return <canvas ref={ref} className={className} aria-hidden />
}

/** The reference's synth(): 48 seconds of generated music. */
function synth(audio: AudioContext, index: number) {
  const sr = 22050, buffer = audio.createBuffer(1, sr * LENGTH, sr), data = buffer.getChannelData(0), notes = SONGS[index].notes
  const sequence = [0, 2, 3, 1, 4, 2, 5, 3, 0, 1, 3, 2, 4, 3, 2, 1]
  for (let i = 0; i < data.length; i++) {
    const t = i / sr, n = Math.floor(t / 0.75), u = t % 0.75
    const freq = notes[sequence[(n + index * 3) % 16]]
    const env = Math.min(1, u * 22) * Math.exp(-u * 3.1)
    const lead = Math.sin(6.283185 * freq * u) + 0.18 * Math.sin(12.56637 * freq * u)
    const bass = notes[[0, 1, 2, 1][Math.floor(t / 3) % 4]] / 2
    const pad = Math.sin(6.283185 * bass * (t % 3)) * 0.22 * Math.sin((Math.PI * (t % 3)) / 3)
    data[i] = (lead * env * 0.29 + pad) * Math.min(1, t * 3, (LENGTH - t) * 2)
  }
  return buffer
}

export interface MagmaSoundCopy {
  tabs: readonly string[]
  tablist: string
  position: string
  volume: string
  previous: string
  next: string
  play: string
  pause: string
}

/** Tabs in a real product: a small music player. Uses the real Tabs, Slider and Button. */
export function MagmaSound({ tabsProps, copy }: { tabsProps: Omit<TabsProps, 'items' | 'value' | 'defaultValue' | 'onValueChange'>; copy: MagmaSoundCopy }) {
  const [view, setView] = useState(0)
  const [song, setSong] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [position, setPositionState] = useState(0)
  const [volume, setVolume] = useState(45)
  const [previousView, setPreviousView] = useState(0)

  const audio = useRef<AudioContext | null>(null)
  const gain = useRef<GainNode | null>(null)
  const source = useRef<AudioBufferSourceNode | null>(null)
  const cache = useRef<AudioBuffer[]>([])
  const startTime = useRef(0)
  const pos = useRef(0)
  const state = useRef({ playing: false, song: 0 })
  const bodyRef = useRef<HTMLDivElement>(null)

  const setPosition = (v: number) => { pos.current = v; setPositionState(v) }

  const pause = () => {
    const a = audio.current
    if (state.current.playing && a) pos.current = clamp(a.currentTime - startTime.current, 0, LENGTH)
    if (source.current) { source.current.onended = null; source.current.stop(); source.current = null }
    state.current.playing = false
    setPlaying(false)
    setPositionState(pos.current)
  }

  const play = (songIndex = state.current.song) => {
    if (!audio.current) {
      audio.current = new AudioContext()
      gain.current = audio.current.createGain()
      gain.current.connect(audio.current.destination)
    }
    const a = audio.current, g = gain.current!
    void a.resume()
    g.gain.value = volumeRef.current / 100
    if (pos.current >= LENGTH) pos.current = 0
    cache.current[songIndex] ??= synth(a, songIndex)
    const s = a.createBufferSource()
    s.buffer = cache.current[songIndex]
    s.connect(g)
    s.start(0, pos.current)
    startTime.current = a.currentTime - pos.current
    source.current = s
    state.current.playing = true
    setPlaying(true)
    s.onended = () => { state.current.playing = false; source.current = null; setPlaying(false); changeSong((state.current.song + 1) % 3, true) }
  }

  const volumeRef = useRef(volume)
  volumeRef.current = volume

  const changeSong = (index: number, start = state.current.playing) => {
    pause()
    state.current.song = index
    setSong(index)
    setPosition(0)
    if (start) play(index)
  }

  // Playback clock: the position follows the audio, ten times a second.
  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      if (audio.current) setPosition(clamp(audio.current.currentTime - startTime.current, 0, LENGTH))
    }, 100)
    return () => window.clearInterval(id)
  }, [playing])

  useEffect(() => { if (gain.current) gain.current.gain.value = volume / 100 }, [volume])
  useEffect(() => () => { if (source.current) { source.current.onended = null; source.current.stop() } void audio.current?.close() }, [])

  // The reference's view transition.
  useEffect(() => {
    const el = bodyRef.current?.firstElementChild as HTMLElement | null
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.animate(
      [{ opacity: 0, transform: `translateX(${view >= previousView ? 18 : -18}px)`, filter: 'blur(3px)' }, { opacity: 1, transform: 'translateX(0)', filter: 'blur(0px)' }],
      { duration: 280, easing: 'cubic-bezier(.2,.8,.2,1)' },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view])

  const items = copy.tabs.map((label, i) => ({ value: String(i), label }))
  const current = Math.floor(position / 6)

  return (
    <section className={`${scope.scope} ${styles.player}`} aria-label="Magma Sound">
      <Tabs {...tabsProps} items={items} aria-label={copy.tablist} value={String(view)} onValueChange={(v) => { setPreviousView(view); setView(Number(v)) }} />
      <div className={styles.body} ref={bodyRef} role="tabpanel" aria-label={copy.tabs[view]}>
        {view === 0 && (
          <div className={styles.view}>
            <Cover index={song} className={styles.album} />
            <div className={styles.title}>{SONGS[song].name}</div>
            <div className={styles.artist}>Magma Studio</div>
          </div>
        )}
        {view === 1 && (
          <div className={`${styles.view} ${styles.lyrics}`}>
            {SONGS[song].lyrics.map((line, j) => <div key={line} className={j === current ? styles.current : undefined}>{line}</div>)}
          </div>
        )}
        {view === 2 && (
          <div className={`${styles.view} ${styles.queue}`}>
            {SONGS.map((s, j) => (
              <button key={s.name} type="button" className={`${styles.song} ${song === j ? styles.selected : ''}`} onClick={() => changeSong(j)}>
                <Cover index={j} className={styles.thumb} />
                <span>{s.name}</span>
                <em>{time(LENGTH)}</em>
              </button>
            ))}
          </div>
        )}
      </div>
      <div className={styles.controls}>
      <div className={styles.transport}>
        <Slider
          label={copy.position}
          min={0}
          max={LENGTH}
          step={0.1}
          value={position}
          onValueChange={(v) => { const was = state.current.playing; pause(); setPosition(v); if (was) play() }}
        />
        <div className={styles.times}><span>{time(position)}</span><span>{time(LENGTH)}</span></div>
        <div className={styles.buttons}>
          <Button iconOnly variant="ghost" aria-label={copy.previous} onClick={() => changeSong((song + 2) % 3)}><SkipBack /></Button>
          <Button iconOnly variant="primary" size="lg" aria-label={playing ? copy.pause : copy.play} onClick={() => (playing ? pause() : play())}>{playing ? <Pause /> : <Play />}</Button>
          <Button iconOnly variant="ghost" aria-label={copy.next} onClick={() => changeSong((song + 1) % 3)}><SkipForward /></Button>
        </div>
      </div>
      <div className={styles.volume}>
        <Volume2 size={16} aria-hidden />
        <BaseSlider.Root orientation="vertical" min={0} max={100} step={1} value={volume} onValueChange={(v) => setVolume(v as number)} className={styles.vRoot}>
          <BaseSlider.Control className={styles.vControl}>
            <BaseSlider.Track className={styles.vTrack}>
              <BaseSlider.Indicator className={styles.vIndicator} />
              <BaseSlider.Thumb getAriaLabel={() => copy.volume} getAriaValueText={(v) => `${v}%`} className={styles.vThumb} />
            </BaseSlider.Track>
          </BaseSlider.Control>
        </BaseSlider.Root>
      </div>
      </div>
    </section>
  )
}
