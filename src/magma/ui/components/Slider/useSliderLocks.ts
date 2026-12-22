import { useControllable } from '../_internal/useControllable'
import type { Locks, Which } from './sliderGeometry'

/**
 * The lock of each value: one flag per value, independent of `disabled`. Controlled with `locked`, or uncontrolled from
 * `defaultLocked`; `onLockedChange` gets a pair in a range and a single flag otherwise.
 */
export function useSliderLocks(
  props: {
    locked?: boolean | Locks
    defaultLocked?: boolean | Locks
    onLockedChange?: (locked: boolean | Locks) => void
    lockable: boolean
    range: boolean
  },
) {
  const { lockable, range } = props
  // Lock: one flag per value. Independent of `disabled`.
  const asLocks = (v: boolean | Locks | undefined): Locks | undefined =>
    v === undefined ? undefined : Array.isArray(v) ? v : [v, v]
  const [lockState, setLockState] = useControllable<Locks>(
    asLocks(props.locked),
    asLocks(props.defaultLocked) ?? [false, false],
    (next) => (props.onLockedChange as ((v: boolean | Locks) => void) | undefined)?.(range ? next : next[0]),
  )
  const isLocked = (which: Which) => (which === 'a' ? lockState[0] : range && lockState[1])
  const lockUi = lockable || lockState[0] || (range && lockState[1])
  const allLocked = lockState[0] && (!range || lockState[1])
  const toggleLock = (which: Which) => setLockState(which === 'a' ? [!lockState[0], lockState[1]] : [lockState[0], !lockState[1]])
  return { lockState, isLocked, lockUi, allLocked, toggleLock }
}
