import { describe, expect, it, vi } from 'vitest'
import { mergeRefs, nativeProps, pick } from '../components/_internal/props'

describe('nativeProps', () => {
  it('forwards id, data-*, aria-* and DOM events', () => {
    const onClick = () => {}
    expect(nativeProps({ id: 'a', 'data-x': '1', 'aria-describedby': 'h', onClick })).toEqual({ id: 'a', 'data-x': '1', 'aria-describedby': 'h', onClick })
  })
  it('never forwards a component\'s own props', () => {
    expect(nativeProps({ motion: 'standard', stiffness: 200, onValueChange: () => {}, className: 'c', label: 'l', value: 1 })).toEqual({})
  })
  it('leaves aria-label to the component', () => {
    expect(nativeProps({ 'aria-label': 'x', 'aria-labelledby': 'y' })).toEqual({})
  })
  it('skips the names it is told to', () => {
    expect(nativeProps({ onSelect: 1, onClick: 2 }, ['onSelect'])).toEqual({ onClick: 2 })
  })
  it('drops undefined values', () => {
    expect(nativeProps({ id: undefined })).toEqual({})
  })
})

describe('pick', () => {
  it('returns only the listed keys that are set', () => {
    expect(pick({ a: 1, b: undefined, c: 3 }, ['a', 'b'])).toEqual({ a: 1 })
  })
})

describe('mergeRefs', () => {
  it('fills function refs and object refs', () => {
    const fn = vi.fn()
    const obj = { current: null as HTMLDivElement | null }
    const node = document.createElement('div')
    mergeRefs<HTMLDivElement>(fn, obj, undefined)(node)
    expect(fn).toHaveBeenCalledWith(node)
    expect(obj.current).toBe(node)
  })
})
