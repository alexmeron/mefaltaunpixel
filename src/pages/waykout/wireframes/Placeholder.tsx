import type { CSSProperties, ReactNode } from 'react';
import styles from './Wireframes.module.css';

interface PlaceholderProps {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** Image placeholder: a box crossed by two diagonals. */
export const Placeholder = ({ className = '', style, children }: PlaceholderProps) => (
  <div className={`${styles.ph} ${className}`} style={style}>
    <svg viewBox="0 0 10 10" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0L10 10M10 0L0 10" stroke="#bbb" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
    {children}
  </div>
);
