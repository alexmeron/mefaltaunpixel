import type { ComponentPropsWithRef, ElementType, Ref, RefCallback } from 'react'

/**
 * A component's own props plus every attribute (and `ref`) of the element it renders. Its own props win when a name clashes,
 * so `size`, `value`, `onChange`… keep the component's meaning. The extra props go to the element named in the docs of the component.
 */
export type WithNative<Own, E extends ElementType> = Own & Omit<ComponentPropsWithRef<E>, keyof Own>

/** One ref callback that fills several refs, so a component can keep its own ref and still forward the caller's. */
export function mergeRefs<T>(...refs: (Ref<T> | undefined)[]): RefCallback<T> {
  return (node) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node)
      else if (ref) (ref as { current: T | null }).current = node
    }
  }
}

const DOM_EVENTS = new Set([
  'onClick', 'onDoubleClick', 'onContextMenu', 'onAuxClick',
  'onMouseDown', 'onMouseUp', 'onMouseEnter', 'onMouseLeave', 'onMouseMove', 'onMouseOver', 'onMouseOut',
  'onPointerDown', 'onPointerUp', 'onPointerEnter', 'onPointerLeave', 'onPointerMove', 'onPointerOver', 'onPointerOut', 'onPointerCancel',
  'onTouchStart', 'onTouchEnd', 'onTouchMove', 'onTouchCancel',
  'onKeyDown', 'onKeyUp', 'onFocus', 'onBlur', 'onWheel', 'onScroll',
  'onDragStart', 'onDragEnd', 'onDragOver', 'onDragEnter', 'onDragLeave', 'onDrop',
  'onAnimationStart', 'onAnimationEnd', 'onTransitionEnd',
])
const PLAIN = new Set(['id', 'role', 'style', 'title', 'tabIndex', 'hidden', 'lang', 'dir', 'draggable', 'inert', 'slot', 'translate'])

/**
 * The attributes a component may forward to the element it renders: `id`, `role`, `style`, `title`, `data-*`, `aria-*`
 * (except `aria-label` and `aria-labelledby` unless asked for) and the DOM events. A component's own props never leak into the DOM
 * this way. Pass `skip` for an own prop that shares a name with one of those (for example `onSelect`).
 */
export function nativeProps(props: object, skip: readonly string[] = []): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || skip.includes(k)) continue
    if (PLAIN.has(k) || DOM_EVENTS.has(k) || k.startsWith('data-') || (k.startsWith('aria-') && k !== 'aria-label' && k !== 'aria-labelledby')) out[k] = v
  }
  return out
}

/** The listed props of `props` that are set. */
export function pick(props: object, keys: readonly string[]): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const k of keys) { const v = (props as Record<string, unknown>)[k]; if (v !== undefined) out[k] = v }
  return out
}

/** Calls the component's own handler, then the caller's. Use it where a component's handler and a forwarded native one share an event. */
export function chain<A extends unknown[]>(own: (...a: A) => void, theirs: unknown): (...a: A) => void {
  return (...a) => { own(...a); if (typeof theirs === 'function') (theirs as (...a: A) => void)(...a) }
}
