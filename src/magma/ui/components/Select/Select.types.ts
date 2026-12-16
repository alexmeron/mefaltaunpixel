export interface SelectOption<T extends string = string> {
  value: T
  label: string
}

export interface SelectProps<T extends string = string> {
  options: SelectOption<T>[]
  value: T
  onChange: (value: T) => void
  /** Accessible name of the trigger and the list. */
  label: string
  /** Shown while `value` matches no option (e.g. a custom configuration). */
  placeholder?: string
  /** Narrow trigger, for short values such as units. */
  compact?: boolean
  /** The trigger takes the full width of its container. */
  full?: boolean
  className?: string
}
