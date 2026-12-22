import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { OptionGroup } from './OptionGroup';
import { DocsView } from './button/DocsView';
import { tint } from './button/color';
import {
  PALETTE,
  SIZE_LABELS,
  STATES,
  TABS,
  TAB_NOTES,
  TOKEN_KEYS,
  type TokenKey,
} from './button/buttonTokens';
import { AnatomyView, CodeView, PlaygroundView, TokensView, type ViewModel } from './button/views';
import styles from './DesignSystemExplorer.module.css';

const TOKENS_TAB = 0;
const PLAYGROUND_TAB = 2;
const CODE_TAB = 3;
const DOCS_TAB = 4;

/**
 * Interactive documentation for one design-system component (the Button): its tokens, anatomy,
 * sizes and states, generated CSS and usage docs. Tokens and docs live in ./button; to document
 * another component, give it its own folder and compose this shell with its views.
 */
export const DesignSystemExplorer = () => {
  const [tab, setTab] = useState(TOKENS_TAB);
  const [section, setSection] = useState(0);
  const [size, setSize] = useState(1);
  const [state, setState] = useState(0);
  const [tokenKey, setTokenKey] = useState<TokenKey>('Background');
  const [color, setColor] = useState<string>(PALETTE[0].value);
  const [trailingIcon, setTrailingIcon] = useState(true);
  const colorInput = useRef<HTMLInputElement>(null);

  const reset = () => {
    setSection(0);
    setTab(TOKENS_TAB);
    setSize(1);
    setState(0);
    setTokenKey('Background');
    setColor(PALETTE[0].value);
    setTrailingIcon(true);
  };

  // The native colour picker reports its final choice on `change`, not on every drag
  useEffect(() => {
    const input = colorInput.current;
    if (!input) return;
    input.value = color;
    const onChange = () => setColor(input.value);
    input.addEventListener('change', onChange);
    return () => input.removeEventListener('change', onChange);
  }, [color, tab]);

  const model: ViewModel = { size, state, color, trailingIcon, tokenKey };
  const reading = tab === DOCS_TAB;
  const keys = TOKEN_KEYS.filter((k) => k !== 'Weight' && (trailingIcon || (k !== 'Gap' && k !== 'Icon')));

  const setIcon = (on: boolean) => {
    setTrailingIcon(on);
    if (!on && (tokenKey === 'Gap' || tokenKey === 'Icon')) setTokenKey('Background');
  };

  const status =
    tab === PLAYGROUND_TAB ? 'Button / Primary · All sizes' : `Button / Primary / ${['sm', 'md', 'lg'][size]} / ${STATES[state]}`;
  const vars = { '--accent': color, '--hover': tint(color, 1), '--pressed': tint(color, 2) } as CSSProperties;
  const view = [TokensView, AnatomyView, PlaygroundView, CodeView][tab];
  const View = view;

  return (
    <div className={styles.root} style={vars}>
      <header>
        <div>
          <small>Planibú &nbsp; / &nbsp; Design system</small>
          <h3 className={styles.title}>Button</h3>
        </div>
        <OptionGroup as="nav" label="Explorer views" options={TABS} selected={tab} onSelect={setTab} />
      </header>

      <article>
        <div className={`${styles.stage} ${reading ? styles.reading : ''}`}>
          {reading ? (
            <DocsView
              section={section}
              onSection={setSection}
              color={color}
              trailingIcon={trailingIcon}
              onShowCss={() => setTab(CODE_TAB)}
            />
          ) : (
            <>
              <div className={styles.line}>
                <div className={styles.tag}>
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M10 1l4 4-4 4-4-4zM5 6l4 4-4 4-4-4zM15 6l4 4-4 4-4-4zM10 11l4 4-4 4-4-4z" />
                  </svg>
                  <span>{status}</span>
                </div>
                <button type="button" className={styles.reset} title="Reset all" aria-label="Reset all" onClick={reset}>
                  ↺
                </button>
              </div>

              {/* Remounted on every change so the content fades in again, as in the original prototype */}
              <div key={[tab, size, state, color, trailingIcon, tokenKey].join()} className={styles.fade}>
                <View model={model} />
              </div>

              {tab === TOKENS_TAB && (
                <OptionGroup
                  className={styles.tabs}
                  label="Token property"
                  options={keys.map((k) => (k === 'Type' ? 'Text style' : k))}
                  selected={keys.indexOf(tokenKey)}
                  onSelect={(i) => setTokenKey(keys[i])}
                />
              )}
            </>
          )}
        </div>

        {!reading && (
          <footer>
            <div className={styles.unit}>
              <small>Brand color</small>
              <div className={styles.palette}>
                {PALETTE.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    title={p.name}
                    aria-label={p.name}
                    aria-pressed={p.value === color}
                    className={styles.dot}
                    style={{ '--c': p.value } as CSSProperties}
                    onClick={() => setColor(p.value)}
                  />
                ))}
                <label className={styles.custom}>
                  <input ref={colorInput} aria-label="Custom brand color" type="color" defaultValue={color} />
                </label>
                <code>{color.toUpperCase()}</code>
              </div>
            </div>

            {tab !== PLAYGROUND_TAB && (
              <>
                <div className={styles.unit}>
                  <small>Size</small>
                  <OptionGroup className={styles.options} options={SIZE_LABELS} selected={size} onSelect={setSize} label="Size" />
                </div>
                <div className={styles.unit}>
                  <small>State</small>
                  <OptionGroup className={styles.options} options={STATES} selected={state} onSelect={setState} label="State" />
                </div>
              </>
            )}
            <div className={styles.unit}>
              <small>Trailing icon</small>
              <OptionGroup className={styles.options} options={['Off', 'On']} selected={trailingIcon ? 1 : 0} onSelect={(i) => setIcon(i === 1)} label="Trailing icon" />
            </div>
          </footer>
        )}
      </article>

      <div className={styles.note}>{TAB_NOTES[tab]}</div>
    </div>
  );
};
