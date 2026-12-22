import { useEffect } from 'react';
import { InteractiveCanvas, type CanvasStop } from '../../components/canvas/InteractiveCanvas';
import { AIGenerationWireframe } from './wireframes/AIGenerationWireframe';
import { HostInputWireframe } from './wireframes/HostInputWireframe';
import { ReviewPublishWireframe } from './wireframes/ReviewPublishWireframe';
import styles from './PublishingWorkflow.module.css';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap';

const STEP_WIDTH = 1280;
const STEP_GAP = 220;
const PITCH = STEP_WIDTH + STEP_GAP;
const TITLE_HEIGHT = 84;
const WORLD = { width: PITCH * 3 - STEP_GAP, height: 820 };

const STEPS = [
  { id: 'host-input', label: 'Host input', title: '01. Four questions and five photos', Wireframe: HostInputWireframe },
  { id: 'ai-generation', label: 'AI generation', title: '02. AI-assisted listing generation', Wireframe: AIGenerationWireframe },
  { id: 'review-publish', label: 'Review & publish', title: '03. Review and publish', Wireframe: ReviewPublishWireframe },
];

// Each step is framed together with its title
const STOPS: CanvasStop[] = STEPS.map(({ id, label }, i) => ({
  id,
  label,
  rect: { x: i * PITCH + 30, y: 0, w: STEP_WIDTH - 60, h: WORLD.height - 16 },
}));

/** Hand-drawn arrow between two steps. */
const Arrow = ({ left, top }: { left: number; top: number }) => (
  <svg className={styles.arrow} style={{ left, top }} width="300" height="64" viewBox="0 0 300 64" fill="none" aria-hidden="true">
    <path d="M18 35C70 24 128 42 188 31S252 29 280 32" />
    <path d="M254 12C262 21 270 27 282 32C272 38 263 45 252 54" />
  </svg>
);

export const PublishingWorkflow = () => {
  // The sketch typeface is only needed here, so it is requested when the canvas mounts
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_URL}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_URL;
    document.head.appendChild(link);
  }, []);

  return (
    <InteractiveCanvas
      worldWidth={WORLD.width}
      worldHeight={WORLD.height}
      stops={STOPS}
      initialStopOnSmall="host-input"
      ariaLabel="Interactive canvas with three wireframes of the AI-assisted publishing flow"
    >
      {STEPS.map(({ id, title, Wireframe }, i) => (
        <div key={id}>
          <p className={styles.title} style={{ left: i * PITCH + 40 }}>{title}</p>
          <div className={styles.step} style={{ left: i * PITCH, top: TITLE_HEIGHT }}>
            <Wireframe />
          </div>
        </div>
      ))}
      <Arrow left={STEP_WIDTH - 40 + 10} top={TITLE_HEIGHT + 360 - 32} />
      <Arrow left={PITCH + STEP_WIDTH - 40 + 10} top={TITLE_HEIGHT + 360 - 32} />
    </InteractiveCanvas>
  );
};
