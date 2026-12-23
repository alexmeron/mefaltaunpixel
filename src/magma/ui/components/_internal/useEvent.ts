import { useCallback, useLayoutEffect, useRef } from 'react'

/**
 * A function with a stable identity that always runs the latest closure. Use it for the "react to X, read
 * the latest Y" effects: the effect lists only X (plus this function, which never changes) and calls it.
 * It is `useEffectEvent` for React 19.0 and 19.1, so the package keeps its `react ^19.0.0` peer range.
 * Call it from effects and event handlers, never during render.
 */
export function useEvent<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  const ref = useRef(fn)
  useLayoutEffect(() => { ref.current = fn })
  return useCallback((...args: A) => ref.current(...args), [])
}
