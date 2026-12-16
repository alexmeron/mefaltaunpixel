import { useCallback, useEffect, useRef, useState } from 'react'
import { PROGRESS_DEFAULTS, PROGRESS_SIMULATION_SECONDS } from '../ui'

/** A simulated download: the value climbs from 0 to 100 in four seconds (three times slower in slow motion). */
export function useDownload(slow = false) {
  const [value, setValue] = useState<number>(PROGRESS_DEFAULTS.value)
  const [running, setRunning] = useState(false)
  const current = useRef<number>(PROGRESS_DEFAULTS.value)
  const slowRef = useRef(slow)
  useEffect(() => { slowRef.current = slow })

  useEffect(() => {
    if (!running) return
    let raf = 0
    let last = 0
    const tick = (now: number) => {
      const dt = Math.min(0.04, last ? (now - last) / 1000 : 0) / (slowRef.current ? 3 : 1)
      last = now
      current.current = Math.min(100, current.current + (dt / PROGRESS_SIMULATION_SECONDS) * 100)
      setValue(current.current)
      if (current.current >= 100) { setRunning(false); return }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [running])

  const set = useCallback((v: number) => { setRunning(false); current.current = v; setValue(v) }, [])
  const run = useCallback(() => {
    if (current.current >= 100) { current.current = 0; setValue(0) }
    setRunning(true)
  }, [])
  const pause = useCallback(() => setRunning(false), [])
  const reset = useCallback(() => set(PROGRESS_DEFAULTS.value), [set])
  return { value, running, run, pause, reset, set }
}
