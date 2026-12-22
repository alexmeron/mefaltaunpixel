import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ButtonSample } from './ButtonSample';
import { contrastOnWhite, tint } from './color';
import {
  CODE_EXAMPLE,
  DOC_TITLES,
  SIZES,
  SIZE_DESCRIPTIONS,
  STATES,
  tokenSet,
  typeName,
  valueOf,
} from './buttonTokens';
import { OptionGroup } from '../OptionGroup';
import styles from '../DesignSystemExplorer.module.css';

interface DocsProps {
  section: number;
  onSection: (index: number) => void;
  color: string;
  trailingIcon: boolean;
  onShowCss: () => void;
}

type Row = [name: ReactNode, description: ReactNode, example?: ReactNode];

const Rows = ({ rows }: { rows: Row[] }) => (
  <>
    {rows.map(([name, description, example], i) => (
      <div key={i} className={styles.rule}>
        <div>
          <strong>{name}</strong>
          <p>{description}</p>
        </div>
        {example}
      </div>
    ))}
  </>
);

/** Static demonstration of a button variant. Not focusable and not clickable. */
const Demo = ({ label = 'Send request', variant = '' }: { label?: string; variant?: 'secondary' | 'outline' | 'ghost' | 'danger' | 'round' | '' }) => (
  <button type="button" tabIndex={-1} className={`${styles.example} ${variant ? styles[variant] : ''}`}>
    {label}
  </button>
);

/** The only interactive demo: simulates the loading state. */
const LoadingDemo = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('Try the loading state');
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const run = () => {
    if (loading) return;
    setLoading(true);
    setMessage('Loading…');
    timer.current = window.setTimeout(() => {
      setLoading(false);
      setMessage('Demo complete · Try again');
    }, 1600);
  };

  return (
    <div className={styles.tray}>
      <button type="button" className={`${styles.example} ${styles.try}`} aria-busy={loading} onClick={run}>
        <span>Send request</span>
      </button>
      <span role="status" className={styles.feedback}>{message}</span>
    </div>
  );
};

export const DocsView = ({ section, onSection, color, trailingIcon, onShowCss }: DocsProps) => {
  const panels: ReactNode[] = [
    // Component
    <>
      <p>Use a button to trigger an action. Use a link to take someone to another page.</p>
      <LoadingDemo />
      <Rows
        rows={[
          ['Properties', 'Label, leading icon and trailing icon.'],
          ['States', 'Default, hover, pressed, focus, disabled and loading.'],
          ['Figma coverage', '5 variants × 3 sizes × 6 states × 2 shapes. The playground previews the primary variant in three states.'],
          ['Loading', 'Keep the label accessible and the width fixed while the spinner replaces the text.'],
        ]}
      />
    </>,
    // Variants
    <Rows
      rows={[
        ['Primary', 'One main action per view or dialog.', <Demo />],
        ['Secondary', 'Supporting action with some emphasis.', <Demo label="Save draft" variant="secondary" />],
        ['Outline', 'A neutral alternative to the main action.', <Demo label="Cancel" variant="outline" />],
        ['Ghost', 'Low emphasis or repeated actions.', <Demo label="Edit" variant="ghost" />],
        ['Danger', 'Destructive or irreversible actions.', <Demo label="Delete listing" variant="danger" />],
      ]}
    />,
    // Shape
    <>
      <p>Choose one shape for the product and apply it consistently to Button and IconButton.</p>
      <Rows
        rows={[
          ['Default', 'radius/md · 6 px', <Demo />],
          ['Rounded', 'radius/full · Pill shape for a softer appearance.', <Demo label="Send request" variant="round" />],
        ]}
      />
    </>,
    // Sizes
    <Rows
      rows={SIZES.map((_, i): Row => {
        const set = tokenSet(i, 0);
        return [
          `${SIZES[i].toUpperCase()} · ${valueOf(set, 'Height')} px`,
          <>
            {SIZE_DESCRIPTIONS[i]}
            <br />
            <code>{typeName(i)}</code>
            <br />
            {set.Height[0]} · {set.Padding[0]} · {valueOf(set, 'Icon')} px icon
          </>,
          <ButtonSample size={i} state={0} color={color} trailingIcon={trailingIcon} label="View dates" />,
        ];
      })}
    />,
    // Usage rules
    <>
      <div className={styles.tray}>
        <Demo label="Cancel" variant="outline" />
        <Demo />
      </div>
      <Rows
        rows={[
          ['One primary action', 'Use variants to show hierarchy. Keep buttons free of shadows.'],
          ['Lead with a verb', 'Use up to three words. “Send request” tells the traveler more than “OK”.'],
          ['Use tokens', 'Bind color, height, padding, radius and border to variables.'],
          ['Icon only', 'Use IconButton with an aria-label.'],
          ['Disabled', 'Use 50% opacity and explain what the user needs to do.'],
        ]}
      />
    </>,
    // Accessibility
    <>
      <p>White label on the selected background · Target 4.5:1</p>
      <Rows
        rows={STATES.map((name, i): Row => {
          const background = tint(color, i);
          const ratio = contrastOnWhite(background);
          return [
            `${name} · ${ratio.toFixed(2)}:1`,
            ratio >= 4.5 ? 'Meets target' : 'Below target',
            <code className={styles.contrast} style={{ background } as CSSProperties}>{background.toUpperCase()}</code>,
          ];
        })}
      />
      <Rows
        rows={[
          ['Keyboard and focus', 'Use a native button. Enter and Space activate it. Keep a 2 px focus ring with a 2 px offset.'],
          ['Accessible name', 'Add aria-hidden to decorative icons. Keep the label during loading, prevent repeated activation and set aria-busy to true.'],
          ['Pressed vs. toggle', 'Use :active for momentary feedback. Reserve aria-pressed for toggles.'],
        ]}
      />
    </>,
    // Code
    <>
      <p>Illustrative API · Examples from Figma, translated into English.</p>
      <pre>{CODE_EXAMPLE}</pre>
      <div className={styles.tray}>
        <ButtonSample size={1} state={0} color={color} trailingIcon={false} label="Save changes" />
      </div>
      <button type="button" className={styles.jump} onClick={onShowCss}>View CSS →</button>
    </>,
  ];

  return (
    <div className={styles.docs}>
      <OptionGroup className={styles.index} options={DOC_TITLES} selected={section} onSelect={onSection} label="Documentation sections" />
      <section key={section} className={`${styles.paper} ${styles.fade}`}>
        <h4 className={styles.paperTitle}>{DOC_TITLES[section]}</h4>
        {panels[section]}
      </section>
    </div>
  );
};
