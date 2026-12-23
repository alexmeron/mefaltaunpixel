import { useMotionValue, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLiquidEdge, type LiquidParams } from './liquid'
import { buildPath, clamp, type Edge } from './sliderGeometry'

/**
 * The on-screen state of the slider: the fill of each edge (0-100, it follows the pointer exactly while dragging), the
 * stretch of the rubber band, the numbers shown, the liquid edges and the SVG path that draws them. Nothing here touches
 * the value, and nothing re-renders per frame.
 */
export function useSliderFills(
  { a, b, percentA, percentB, range, variant, originPct, params, onLiquidUpdate }: {
    a: number
    b: number
    percentA: number
    percentB: number
    range: boolean
    variant: string
    originPct: number
    params: LiquidParams
    onLiquidUpdate?: (state: { velocity: number; curvature: number }) => void
  },
) {
  // `fill*` is the on-screen progress (0-100) of each edge. During a drag it follows the pointer exactly.
  const fillA = useMotionValue(percentA)
  const fillB = useMotionValue(percentB)
  const stretch = useMotionValue(0)
  const shownA = useMotionValue(a)
  const shownB = useMotionValue(b)
  useEffect(() => { shownA.set(a) }, [a, shownA])
  useEffect(() => { shownB.set(b) }, [b, shownB])

  const useHandle = (mv: MotionValue<number>, inward: number) =>
    useTransform(mv, (p) => `clamp(6px, calc(${p}% + ${inward}px), calc(100% - 9px))`)
  const handleA = useHandle(fillA, range ? 5 : -8)
  const handleB = useHandle(fillB, -8)
  const trackWidth = useTransform(stretch, (s) => (s ? `calc(100% + ${Math.abs(s)}px)` : '100%'))
  const trackX = useTransform(stretch, (s) => (s < 0 ? s : 0))

  // Liquid: geometry only. Nothing here touches the value, and nothing re-renders per frame.
  const trackRef = useRef<HTMLDivElement>(null)
  const measuredWidth = useMotionValue(0)
  const measuredHeight = useMotionValue(0)
  const variantRef = useRef({ variant, originPct })
  useEffect(() => { variantRef.current = { variant, originPct } })
  const squashA = useTransform(stretch, (s) => (variantRef.current.variant === 'range' ? Math.min(s, 0) : s))
  const squashB = useTransform(stretch, (s) => (variantRef.current.variant === 'range' ? Math.max(s, 0) : 0))
  const edgeA = useLiquidEdge(fillA, measuredWidth, squashA, params, onLiquidUpdate)
  const edgeB = useLiquidEdge(fillB, measuredWidth, squashB, params)

  const fillPath = useTransform(
    [fillA, fillB, measuredWidth, measuredHeight, edgeA.bulge, edgeA.trail, edgeA.wave, edgeB.bulge, edgeB.trail, edgeB.wave],
    ([fa, fb, w, h, ab, at, aw, bb, bt, bw]: number[]) => {
      const x = (p: number) => (clamp(p, 0, 100) / 100) * w
      const A: Edge = { b: ab, t: at, s: aw }
      const B: Edge = { b: bb, t: bt, s: bw }
      const { variant: v, originPct: o } = variantRef.current
      if (v === 'range') return buildPath([x(fa), A], [x(fb), B], h)
      if (v === 'bipolar') {
        const c = x(o)
        const edge = x(fa)
        return edge < c ? buildPath([edge, A], [c, null], h) : buildPath([c, null], [edge, A], h)
      }
      return buildPath([0, null], [x(fa), A], h)
    },
  )
  // The same geometry clips the second text layer, so letters change colour exactly where the liquid is.
  const fillClip = useTransform(fillPath, (d) => `path('${d}')`)

  useLayoutEffect(() => {
    const el = trackRef.current
    if (!el) return
    const measure = () => {
      measuredWidth.set(el.offsetWidth)
      measuredHeight.set(el.offsetHeight)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [measuredWidth, measuredHeight])

  return { fillA, fillB, stretch, shownA, shownB, handleA, handleB, trackWidth, trackX, trackRef, edgeA, edgeB, fillPath, fillClip }
}
