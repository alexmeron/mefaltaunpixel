import { useEffect, useId, useRef, useState, type ComponentProps } from 'react';
import { Check, SlidersHorizontal } from 'lucide-react';
import { useLanguage, type Language } from '../context/LanguageContext';
import styles from './SettingsMenu.module.css';

/** `auto` follows the daylight where the visitor is. */
export type ThemeChoice = 'auto' | 'light' | 'dark';

interface OptionsProps<T extends string> {
  legend: string;
  options: { value: T; label: string; lang?: Language }[];
  value: T;
  onChange: (value: T) => void;
}

const Options = <T extends string>({ legend, options, value, onChange }: OptionsProps<T>) => {
  const name = useId();
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{legend}</legend>
      {options.map((option) => (
        <label key={option.value} className={styles.option} lang={option.lang}>
          <input type="radio" name={name} checked={option.value === value} onChange={() => onChange(option.value)} />
          {option.label}
          <Check size={16} aria-hidden="true" />
        </label>
      ))}
    </fieldset>
  );
};

interface SettingsMenuProps {
  theme: ThemeChoice;
  onThemeChange: (theme: ThemeChoice) => void;
  onOpen: () => void;
  /** Goes to the button that opens the menu. */
  trigger: ComponentProps<'button'>;
}

/** Language and theme, behind a single icon of the header. Native controls: a menu library weighs more than the page. */
export const SettingsMenu = ({ theme, onThemeChange, onOpen, trigger }: SettingsMenuProps) => {
  const { language, setLanguage } = useLanguage();
  const es = language === 'es';
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setIsOpen(false);
      rootRef.current?.querySelector('button')?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={rootRef}
      className={styles.root}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setIsOpen(false); }}
    >
      <button
        {...trigger}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => {
          onOpen();
          setIsOpen(!isOpen);
        }}
      >
        <SlidersHorizontal size={18} aria-hidden="true" />
      </button>
      <div id={panelId} className={styles.panel} hidden={!isOpen}>
        <Options<Language>
          legend={es ? 'Idioma' : 'Language'}
          options={[{ value: 'es', label: 'Español', lang: 'es' }, { value: 'en', label: 'English', lang: 'en' }]}
          value={language}
          onChange={setLanguage}
        />
        <Options<ThemeChoice>
          legend={es ? 'Tema' : 'Theme'}
          options={[
            { value: 'auto', label: es ? 'Automático' : 'Automatic' },
            { value: 'light', label: es ? 'Claro' : 'Light' },
            { value: 'dark', label: es ? 'Oscuro' : 'Dark' },
          ]}
          value={theme}
          onChange={onThemeChange}
        />
      </div>
    </div>
  );
};
