import { Maximize2, Minimize2, Scan, ZoomIn, ZoomOut } from 'lucide-react';
import styles from './InteractiveCanvas.module.css';

interface Props {
  zoom: number;
  fullscreen: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
  onFullscreen: () => void;
}

/** Zoom out · zoom level · zoom in · fit to screen · fullscreen. */
export const CanvasControls = ({ zoom, fullscreen, onZoomIn, onZoomOut, onFit, onFullscreen }: Props) => (
  <div className={styles.controls} role="group" aria-label="Canvas zoom">
    <button type="button" className={styles.control} data-tip="Zoom out" aria-label="Zoom out" onClick={onZoomOut}>
      <ZoomOut size={16} strokeWidth={1.6} aria-hidden="true" />
    </button>
    <span className={styles.zoomValue} aria-live="off">{zoom}%</span>
    <button type="button" className={styles.control} data-tip="Zoom in" aria-label="Zoom in" onClick={onZoomIn}>
      <ZoomIn size={16} strokeWidth={1.6} aria-hidden="true" />
    </button>
    <span className={styles.controlsDivider} aria-hidden="true" />
    <button type="button" className={styles.control} data-tip="Fit to screen" aria-label="Fit to screen" onClick={onFit}>
      <Scan size={16} strokeWidth={1.6} aria-hidden="true" />
    </button>
    <button
      type="button"
      className={styles.control}
      data-tip={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
      data-tip-align="end"
      aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
      onClick={onFullscreen}
    >
      {fullscreen ? <Minimize2 size={16} strokeWidth={1.6} aria-hidden="true" /> : <Maximize2 size={16} strokeWidth={1.6} aria-hidden="true" />}
    </button>
  </div>
);
