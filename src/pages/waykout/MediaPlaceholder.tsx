import type { ReactNode } from 'react';
import styles from './WaykoutCaseStudy.module.css';

interface MediaPlaceholderProps {
  /** What goes here once the real asset exists. */
  label: string;
  /** CSS aspect-ratio, e.g. "16 / 9". The space is reserved, so swapping the asset in causes no layout shift. */
  ratio?: string;
  /** The final media: <img>, <picture>, <video>, a GIF or a custom composition. Omit it to show the placeholder. */
  children?: ReactNode;
}

export const MediaPlaceholder = ({ label, ratio = '16 / 10', children }: MediaPlaceholderProps) => (
  <div className={styles.media} style={{ aspectRatio: ratio }} data-empty={!children || undefined}>
    {children ?? <span className={styles.mediaLabel}>{label}</span>}
  </div>
);
