import type { ReactNode } from 'react';
import { CanvasControls } from './CanvasControls';
import { CanvasNavigation } from './CanvasNavigation';
import { OVERVIEW_ID, useCanvasCamera, type CanvasStop } from './useCanvasCamera';
import styles from './InteractiveCanvas.module.css';

export type { CanvasStop };

interface InteractiveCanvasProps {
  /** Size of the world the children are laid out in, in px. Children are positioned absolutely inside it. */
  worldWidth: number;
  worldHeight: number;
  /** Steps the camera can focus; each one becomes an option in the segmented control. */
  stops: CanvasStop[];
  ariaLabel: string;
  overviewLabel?: string;
  /** Step shown first on narrow screens, where the overview would be unreadable. */
  initialStopOnSmall?: string;
  /** Smallest scale (1 = 100%) a focused step may be shown at. */
  minReadable?: number;
  children: ReactNode;
}

/**
 * A pannable, zoomable canvas in the style of Figma or Miro.
 * Drag to pan · Ctrl/Cmd + wheel or pinch to zoom · double click a step to focus it · ← → to move between steps.
 * Plain wheel scrolling is left to the page.
 */
export const InteractiveCanvas = ({
  worldWidth,
  worldHeight,
  stops,
  ariaLabel,
  overviewLabel = 'Overview',
  initialStopOnSmall,
  minReadable = 0.42,
  children,
}: InteractiveCanvasProps) => {
  const { rootRef, viewportRef, worldRef, activeId, zoom, fullscreen, goTo, zoomIn, zoomOut, fit, toggleFullscreen } = useCanvasCamera({
    worldWidth,
    worldHeight,
    stops,
    initialStopOnSmall,
    minReadable,
  });

  return (
    <div ref={rootRef} className={styles.root}>
      <div
        ref={viewportRef}
        className={styles.viewport}
        tabIndex={0}
        role="group"
        aria-roledescription="interactive canvas"
        aria-label={ariaLabel}
      >
        <div ref={worldRef} className={styles.world} style={{ width: worldWidth, height: worldHeight }}>
          {children}
        </div>
      </div>

      <CanvasNavigation
        items={[{ id: OVERVIEW_ID, label: overviewLabel }, ...stops.map(({ id, label }) => ({ id, label }))]}
        activeId={activeId}
        onSelect={goTo}
      />
      <CanvasControls
        zoom={zoom}
        fullscreen={fullscreen}
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        onFit={fit}
        onFullscreen={toggleFullscreen}
      />
    </div>
  );
};
