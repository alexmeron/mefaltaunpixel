interface OptionGroupProps {
  options: readonly string[];
  selected: number;
  onSelect: (index: number) => void;
  className?: string;
  /** Element that wraps the buttons: a `nav` for the main tabs, a `div` elsewhere. */
  as?: 'nav' | 'div';
  label?: string;
}

/** Row of toggle buttons where exactly one is pressed. */
export const OptionGroup = ({ options, selected, onSelect, className, as = 'div', label }: OptionGroupProps) => {
  const buttons = options.map((option, i) => (
    <button key={option} type="button" aria-pressed={i === selected} onClick={() => onSelect(i)}>
      {option}
    </button>
  ));
  return as === 'nav' ? (
    <nav className={className} aria-label={label}>{buttons}</nav>
  ) : (
    <div className={className} role="group" aria-label={label}>{buttons}</div>
  );
};
