import { Input } from '@base-ui/react/input'
import { Check, CircleAlert, X } from 'lucide-react'
import { useId, useRef } from 'react'
import { mergeRefs, nativeProps, pick } from '../_internal/props'
import { useControllable } from '../_internal/useControllable'
import { INPUT_DEFAULTS } from './Input.defaults'
import type { MagmaInputProps } from './MagmaInput.types'
import styles from './MagmaInput.module.css'
import { useMotionMode } from '../../foundations/motionMode'

/** Native input attributes the component forwards to its `<input>`. */
const INPUT_ATTRS = ['required', 'autoComplete', 'autoFocus', 'pattern', 'min', 'max', 'step', 'inputMode', 'enterKeyHint', 'spellCheck', 'form', 'list', 'minLength', 'onInput', 'autoCapitalize'] as const

/**
 * Magma Input: a text field with optional label, description, icons, clear button and counter.
 * Props left out come from INPUT_DEFAULTS. 150ms transitions (240ms for the floating label); no liquid motion.
 */
export function MagmaInput({
  size = INPUT_DEFAULTS.size, state = INPUT_DEFAULTS.state, label, labelMode = INPUT_DEFAULTS.labelMode, description, placeholder, type = 'text', name,
  leading, trailing, value, defaultValue = '', onValueChange, clearable = INPUT_DEFAULTS.clearable, clearLabel = 'Clear text',
  counter = INPUT_DEFAULTS.counter, maxLength, disabled = INPUT_DEFAULTS.disabled, readOnly = INPUT_DEFAULTS.readOnly,
  accent = INPUT_DEFAULTS.accent, 'aria-label': ariaLabel, className, motion, ref, ...rest
}: MagmaInputProps) {
  const mode = useMotionMode(motion)
  const uid = useId().replace(/:/g, '')
  const id = rest.id ?? `${uid}-input`
  const helpId = `${uid}-help`
  const input = useRef<HTMLInputElement>(null)
  const [text, setText] = useControllable<string>(value, defaultValue, (next) => onValueChange?.(next))
  const max = counter ? (maxLength ?? INPUT_DEFAULTS.counterMax) : maxLength
  const showClear = clearable && !disabled && !readOnly
  const hasHelp = Boolean(description) || counter

  const floating = Boolean(label) && labelMode === 'floating'
  // Date and time inputs always draw their own mask, so their label cannot rest on top of it.
  const filled = text.length > 0 || /^(date|time|datetime-local|month|week)$/.test(type)

  return (
    <div className={[styles.field, styles[size], accent && styles.accent, floating && styles.floating, className].filter(Boolean).join(' ')} data-motion={mode} data-state={state} data-disabled={disabled || undefined}>
      {label && !floating && <label className={styles.caption} htmlFor={id}>{label}</label>}
      <div className={styles.box} data-leading={leading ? true : undefined} data-filled={floating ? filled : undefined}>
        {leading && <span className={styles.icon} aria-hidden>{leading}</span>}
        {floating && <label className={styles.float} htmlFor={id}>{label}</label>}
        <Input
          {...nativeProps(rest)} {...pick(rest, INPUT_ATTRS)}
          ref={mergeRefs(input, ref)} id={id} className={styles.input} name={name} type={type} placeholder={floating ? undefined : placeholder}
          value={text} onChange={(e) => { setText(e.target.value); rest.onChange?.(e) }} maxLength={max} disabled={disabled} readOnly={readOnly}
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
