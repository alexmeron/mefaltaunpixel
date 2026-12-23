import { useCallback, useLayoutEffect, useRef, useState } from 'react'

/**
 * Controlled / uncontrolled state in one hook. The setter keeps the same identity for the life of the
 * component, so it is safe in effect and callback dependency lists. It always reads the latest `value`
 * mode and `onChange`.
 */
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void) {
  const [inner, setInner] = useState(defaultValue)
  const controlled = value !== undefined

  const latest = useRef({ controlled, onChange })
  useLayoutEffect(() => { latest.current = { controlled, onChange } })

  const set = useCallback((next: T) => {
    if (!latest.current.controlled) setInner(next)
    latest.current.onChange?.(next)
  }, [])
  return [controlled ? value : inner, set] as const
}
