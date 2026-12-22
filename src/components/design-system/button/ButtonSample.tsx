import type { CSSProperties } from 'react';
import { tint } from './color';
import { SIZES, tokenSet, valueOf } from './buttonTokens';
import styles from '../DesignSystemExplorer.module.css';

interface ButtonSampleProps {
  size: number;
  state: number;
  color: string;
  trailingIcon: boolean;
  label?: string;
  /** Only the playground lets the samples take keyboard focus. */
  focusable?: boolean;
}

const Arrow = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h16m-7-7 7 7-7 7" />
  </svg>
);

/** The Button as specified by its tokens for a size and state. */
export const ButtonSample = ({ size, state, color, trailingIcon, label = 'View details', focusable = false }: ButtonSampleProps) => {
  const set = tokenSet(size, state);
  const v = (key: Parameters<typeof valueOf>[1]) => valueOf(set, key) as number;
  const style = {
    '--ink': tint(color, state),
    height: v('Height'),
    padding: `0 ${v('Padding')}px`,
    gap: v('Gap'),
    borderRadius: v('Radius'),
  } as CSSProperties;

  return (
    <button type="button" className={`${styles.sample} ${SIZES[size] === 'sm' ? styles.sm : ''}`} tabIndex={focusable ? undefined : -1} style={style}>
      {label}
      {trailingIcon && <Arrow size={v('Icon')} />}
    </button>
  );
};
