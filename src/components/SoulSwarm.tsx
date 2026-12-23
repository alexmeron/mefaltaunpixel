import { useEffect, useRef } from 'react';
import { useSoulOverlay } from '../context/SoulOverlayContext';
import { drawSwarm, mix } from '../magma/ui/components/Activity/particles';

// Activity's own pace, collapsed and open
const PACE = { plain: 1.37, vivid: 0.72 };
const WARM = ['#ff9a1f', '#ff5b1f', '#f6085a'];

/** A warm gradient that turns slowly, so the colour is never still either. */
const warmPaint = (ctx: CanvasRenderingContext2D, size: number, angle: number) => {
  const c = size / 2, dx = Math.cos(angle) * c * 0.8, dy = Math.sin(angle) * c * 0.8;
  const paint = ctx.createLinearGradient(c - dx, c - dy, c + dx, c + dy);
  WARM.forEach((color, i) => paint.addColorStop(i / (WARM.length - 1), color));
  return paint;
};

/**
 * Soul's presence: the particles of Magma's Activity, whose three formations say what Soul is doing.
 * Swarm: waiting. Hollow: thinking. Core: answering. Decorative, so every place that uses it also says it in words.
 */
export const SoulSwarm = ({ size = 24, vivid = false, className }: {
  size?: number;
  /** All the particles, in colour: Soul's look wherever it is an invitation. Otherwise a few, in the colour of the text. */
  vivid?: boolean;
  className?: string;
}) => {
  const { status } = useSoulOverlay();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const statusRef = useRef(status);
  const wakeRef = useRef<() => void>(undefined);

  useEffect(() => {
    statusRef.current = status;
    wakeRef.current?.();
  }, [status]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let hollow = Number(statusRef.current !== 'idle');
    let nucleus = Number(statusRef.current === 'answering');
    let last = 0, raf = 0, visible = true;

    const tick = (now: number) => {
      raf = 0;
      const still = reduced.matches;
      const ease = still ? 1 : 1 - Math.exp((last ? Math.min(62, now - last) : 0) * -0.004);
      last = now;
      hollow = mix(hollow, Number(statusRef.current !== 'idle'), ease);
      nucleus = mix(nucleus, Number(statusRef.current === 'answering'), ease);
      const t = still ? 3 : (now / 1000) * (vivid ? PACE.vivid : PACE.plain);
      drawSwarm(canvas, ctx, { t, f: Number(vivid), size, hollow, nucleus, appearance: 'monochrome', dark: false });
      // Tints what is drawn. The text colour follows the theme
      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = vivid ? warmPaint(ctx, size, t * 0.6) : getComputedStyle(canvas).color;
      ctx.fillRect(0, 0, size, size);
      ctx.globalCompositeOperation = 'source-over';
      if (visible && !document.hidden && !still) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      last = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    wakeRef.current = wake;

    const inView = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); });
    inView.observe(canvas);
    const theme = new MutationObserver(wake);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    document.addEventListener('visibilitychange', wake);
    reduced.addEventListener('change', wake);
    wake();

    return () => {
      wakeRef.current = undefined;
      cancelAnimationFrame(raf);
      inView.disconnect();
      theme.disconnect();
      document.removeEventListener('visibilitychange', wake);
      reduced.removeEventListener('change', wake);
    };
  }, [size, vivid]);

  return <canvas ref={canvasRef} className={className} style={{ width: size, height: size, flexShrink: 0 }} aria-hidden="true" />;
};
