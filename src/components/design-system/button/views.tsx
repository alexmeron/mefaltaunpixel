import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ButtonSample } from './ButtonSample';
import { tint } from './color';
import { buildCss } from './buildCss';
import {
  SIZES,
  SIZE_LABELS,
  STATES,
  tokenSet,
  typeName,
  typeVars,
  valueOf,
  type TokenKey,
} from './buttonTokens';
import styles from '../DesignSystemExplorer.module.css';

export interface ViewModel {
  size: number;
  state: number;
  color: string;
  trailingIcon: boolean;
  tokenKey: TokenKey;
}

const SEMANTIC_ROLE: Partial<Record<TokenKey, string>> = {
  Padding: 'Horizontal padding',
  Label: 'Text color',
  Gap: 'Item spacing',
  Icon: 'Icon size',
};

// ---- Tokens: how a primitive flows into a semantic token and then into the component --------------

const Node = ({ title, children, detail, target }: { title: string; children?: ReactNode; detail?: ReactNode; target?: boolean }) => (
  <div className={`${styles.node} ${target ? styles.target : ''}`}>
    <div className={styles.cap}>{title}</div>
    {target ? (
      children
    ) : (
      <div className={styles.box}>
        <div className={styles.mono}>{children}</div>
        <div className={styles.value}>{detail}</div>
      </div>
    )}
  </div>
);

const Wire = () => (
  <div className={styles.wire}>
    <i />
  </div>
);

export const TokensView = ({ model }: { model: ViewModel }) => {
  const { size, state, color, trailingIcon, tokenKey } = model;
  const set = tokenSet(size, state);
  const [semantic, primitive] = set[tokenKey];
  const value = tokenKey === 'Background' ? tint(color, state) : valueOf(set, tokenKey);
  const unit = typeof value === 'number' && tokenKey !== 'Weight' ? 'px' : '';

  return (
    <div className={styles.paths}>
      {tokenKey === 'Type' ? (
        <>
          <Node
            title="Variables"
            detail="3. Typos"
          >
            <div className={styles.typevars}>
              {typeVars(size).map((name) => (
                <code key={name}>{name}</code>
              ))}
            </div>
          </Node>
          <Wire />
          <Node title="Text style" detail="↳ Label">{typeName(size)}</Node>
        </>
      ) : (
        <>
          <Node
            title="Primitive"
            detail={
              <>
                {typeof value === 'string' && <span className={styles.sw} style={{ '--ink': value } as CSSProperties} />}
                {value}
                {unit}
              </>
            }
          >
            {primitive}
          </Node>
          <Wire />
          <Node title="Semantic" detail={`↳ ${SEMANTIC_ROLE[tokenKey] ?? tokenKey}`}>{semantic}</Node>
        </>
      )}
      <Wire />
      <Node title="Component" target>
        <ButtonSample size={size} state={state} color={color} trailingIcon={trailingIcon} />
      </Node>
    </div>
  );
};

// ---- Anatomy: measurements of the selected size ---------------------------------------------------

export const AnatomyView = ({ model }: { model: ViewModel }) => {
  const { size, state, color, trailingIcon } = model;
  const set = tokenSet(size, state);
  const v = (key: TokenKey) => valueOf(set, key) as number;
  const ruler = { '--pad': `${v('Padding')}px`, '--gap': `${v('Gap')}px`, '--icon': `${v('Icon')}px` } as CSSProperties;

  return (
    <div className={styles.figure}>
      <div className={styles.ruler} style={ruler}>
        <ButtonSample size={size} state={state} color={color} trailingIcon={trailingIcon} />
        <div className={styles.heightLine}><span>{v('Height')}px</span></div>
        <div className={styles.topLine}><span>Padding · {v('Padding')}px</span></div>
        {trailingIcon && (
          <>
            <div className={styles.interval} />
            <div className={`${styles.topLine} ${styles.gap}`}><span>Gap · {v('Gap')}px</span></div>
          </>
        )}
      </div>
      <div className={styles.specs}>
        <div><small>Radius</small>{set.Radius[0]} · {v('Radius')}px</div>
        <div><small>Height</small>{set.Height[0]}</div>
        <div><small>Padding</small>{set.Padding[0]}</div>
        {trailingIcon && <div><small>Gap</small>{set.Gap[0]}</div>}
        <div><small>Text style</small>{typeName(size)}</div>
      </div>
    </div>
  );
};

// ---- Playground: every size and state side by side ------------------------------------------------

export const PlaygroundView = ({ model }: { model: ViewModel }) => (
  <div className={styles.grid}>
    {SIZES.map((_, size) => (
      <PlaygroundRow key={size} size={size} model={model} />
    ))}
  </div>
);

const PlaygroundRow = ({ size, model }: { size: number; model: ViewModel }) => (
  <>
    <small>{SIZE_LABELS[size]} · {valueOf(tokenSet(size, 0), 'Height')}px</small>
    {STATES.map((_, state) => (
      <ButtonSample key={state} size={size} state={state} color={model.color} trailingIcon={model.trailingIcon} focusable />
    ))}
  </>
);

// ---- Code: CSS generated from the selected bindings -----------------------------------------------

export const CodeView = ({ model }: { model: ViewModel }) => {
  const css = buildCss(model);
  const pre = useRef<HTMLPreElement>(null);
  // The confirmation only applies to the CSS that was copied; any change brings the label back
  const [copied, setCopied] = useState<{ css: string; label: string } | null>(null);
  const copy = copied?.css === css ? copied.label : 'Copy CSS';

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied({ css, label: 'Copied ✓' });
    } catch {
      // Clipboard blocked: select the text so it can be copied by hand
      const range = document.createRange();
      if (pre.current) range.selectNodeContents(pre.current);
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(range);
      setCopied({ css, label: 'Selected · Ctrl/Cmd+C' });
    }
  };

  return (
    <div className={styles.codegrid}>
      <pre ref={pre}>
        {css.split(/(var\([^)]+\))/g).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}
      </pre>
      <div className={styles.center} style={{ flexDirection: 'column', gap: 18 }}>
        <ButtonSample size={model.size} state={model.state} color={model.color} trailingIcon={model.trailingIcon} />
        <button type="button" onClick={onCopy}>{copy}</button>
      </div>
    </div>
  );
};
