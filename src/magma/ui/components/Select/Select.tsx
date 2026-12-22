import { Popover } from '@base-ui/react/popover'
import { Check, ChevronDown } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import scope from '../../scope.module.css'
import type { SelectProps } from './Select.types'
import styles from './Select.module.css'
import { mergeRefs, nativeProps } from '../_internal/props'

/**
 * Single-choice dropdown. Base UI's Positioner measures the room around the trigger and flips the menu above
 * or below to stay inside the viewport. The menu renders inside the themed Magma root, so it follows its tokens.
 */
export function Select<T extends string>({ options, value, onChange, label, placeholder = 'Custom', compact, full, className, ...native }: SelectProps<T>) {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLUListElement>(null)
  const root = useRef<HTMLElement | null>(null)
  const anchor = useRef<HTMLButtonElement>(null)
  useLayoutEffect(() => { root.current = anchor.current?.closest<HTMLElement>('[data-mg-theme]') ?? null }, [])
  const current = options.find((o) => o.value === value)

  const onMenuKey = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const items = Array.from(menu.current?.querySelectorAll<HTMLButtonElement>('button') ?? [])
    const i = items.indexOf(document.activeElement as HTMLButtonElement)
    items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus()
  }

  const triggerClass = [styles.trigger, compact && styles.compact, full && styles.full, className].filter(Boolean).join(' ')
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger {...nativeProps(native)} ref={mergeRefs(anchor, native.ref)} className={triggerClass} aria-label={label} aria-haspopup="listbox">
        <span>{current?.label ?? placeholder}</span>
        <ChevronDown size={14} className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} aria-hidden />
      </Popover.Trigger>
      <Popover.Portal container={root}>
        <Popover.Positioner className={styles.positioner} side="bottom" align="end" sideOffset={6} collisionPadding={8}>
          <Popover.Popup
            className={`${scope.scope} ${styles.menu}`}
            initialFocus={() => menu.current?.querySelector<HTMLButtonElement>('[aria-selected="true"] button') ?? true}
          >
            <ul ref={menu} role="listbox" aria-label={label} className={styles.list} onKeyDown={onMenuKey}>
              {options.map((o) => (
                <li key={o.value} role="option" aria-selected={o.value === value}>
                  <button type="button" className={styles.item} onClick={() => { onChange(o.value); setOpen(false) }}>
                    {o.label}
                    {o.value === value && <Check size={13} aria-hidden />}
                  </button>
                </li>
              ))}
            </ul>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
