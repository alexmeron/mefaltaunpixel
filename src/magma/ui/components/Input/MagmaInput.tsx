import { Input } from '@base-ui/react/input'
import { Check, CircleAlert, X } from 'lucide-react'
import { useId, useRef } from 'react'
import { useControllable } from '../_internal/useControllable'
import { INPUT_DEFAULTS } from './Input.defaults'
import type { MagmaInputProps } from './MagmaInput.types'
import styles from './MagmaInput.module.css'

/**
 * Magma Input: a text field with optional label, description, icons, clear button and counter.
 * Props left out come from INPUT_DEFAULTS. Only 150ms transitions; no liquid motion.
 */
export function MagmaInput({
  size = INPUT_DEFAULTS.size, state = INPUT_DEFAULTS.state, label, description, placeholder, type = 'text', name,
  leading, trailing, value, defaultValue = '', onValueChange, clearable = INPUT_DEFAULTS.clearable, clearLabel = 'Clear text',
  counter = INPUT_DEFAULTS.counter, maxLength, disabled = INPUT_DEFAULTS.disabled, readOnly = INPUT_DEFAULTS.readOnly,
  accent = INPUT_DEFAULTS.accent, 'aria-label': ariaLabel, className,
}: MagmaInputProps) {
  const uid = useId().replace(/:/g, '')
  const id = `${uid}-input`
  const helpId = `${uid}-help`
  const input = useRef<HTMLInputElement>(null)
  const [text, setText] = useControllable<string>(value, defaultValue, (next) => onValueChange?.(next))
  const max = counter ? (maxLength ?? INPUT_DEFAULTS.counterMax) : maxLength
  const showClear = clearable && !disabled && !readOnly
  const hasHelp = Boolean(description) || counter

  return (
    <div className={[styles.field, styles[size], accent && styles.accent, className].filter(Boolean).join(' ')} data-state={state} data-disabled={disabled || undefined}>
      {label && <label className={styles.caption} htmlFor={id}>{label}</label>}
      <div className={styles.box}>
        {leading && <span className={styles.icon} aria-hidden>{leading}</span>}
        <Input
          ref={input} id={id} className={styles.input} name={name} type={type} placeholder={placeholder}
          value={text} onChange={(e) => setText(e.target.value)} maxLength={max} disabled={disabled} readOnly={readOnly}
          aria-label={label ? undefined : ariaLabel ?? placeholder} aria-invalid={state === 'error' || undefined}
          aria-describedby={hasHelp ? helpId : undefined}
        />
        {showClear && (
          <button
            type="button" className={[styles.clear, text && styles.visible].filter(Boolean).join(' ')} aria-label={clearLabel} tabIndex={text ? 0 : -1}
            onMouseDown={(e) => e.preventDefault()} onClick={() => { setText(''); input.current?.focus() }}
          ><X aria-hidden /></button>
        )}
        {state === 'error' ? <CircleAlert className={`${styles.icon} ${styles.status}`} aria-hidden />
          : state === 'success' ? <Check className={`${styles.icon} ${styles.status}`} aria-hidden />
          : trailing ? <span className={styles.icon} aria-hidden>{trailing}</span> : null}
      </div>
      {hasHelp && (
        <div className={styles.helper} id={helpId}>
          <span className={styles.message}>{description}</span>
          {counter && <span className={styles.count} aria-live="off">{text.length}/{max}</span>}
        </div>
      )}
    </div>
  )
}
