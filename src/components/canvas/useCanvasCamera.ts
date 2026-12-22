import { useCallback, useEffect, useRef, useState } from 'react';

export interface CanvasStop {
  id: string;
  label: string;
  /** Area of the world (in world units) that the camera frames for this step. */
  rect: { x: number; y: number; w: number; h: number };
}

export const OVERVIEW_ID = 'overview';

interface Camera {
  scale: number;
  /** World point shown at the centre of the viewport. */
  cx: number;
  cy: number;
}

interface Options {
  worldWidth: number;
  worldHeight: number;
  stops: CanvasStop[];
  /** Space kept around the world in the overview, in px. */
  padding?: number;
  /** Share of the viewport a focused step should fill. */
  focusRatio?: number;
  /** Smallest scale at which text is still legible; focus never goes below it. */
  minReadable?: number;
  /** Step shown first on narrow screens instead of the overview. */
  initialStopOnSmall?: string;
  smallBreakpoint?: number;
  duration?: number;
}

const GRID = 32;
const MAX_SCALE = 3;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const mod = (a: number, b: number) => ((a % b) + b) % b;

interface Api {
  goTo: (id: string, instant?: boolean) => void;
  zoomBy: (factor: number) => void;
  fit: () => void;
  toggleFullscreen: () => void;
}

/**
 * Pan / zoom camera for a canvas. The camera lives in refs and is written straight to the DOM,
 * so dragging and zooming never re-render React. Only the active step and the zoom label are state.
 */
export function useCanvasCamera(options: Options) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef(options);
  const api = useRef<Api | null>(null);

  const [activeId, setActiveId] = useState<string | null>(OVERVIEW_ID);
  const [zoom, setZoom] = useState(100);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    optionsRef.current = options;
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    const world = worldRef.current;
    const root = rootRef.current;
    if (!viewport || !world || !root) return;

    const cam: Camera = { scale: 0.3, cx: 0, cy: 0 };
    const size = { w: 0, h: 0 };
    let active: string | null = OVERVIEW_ID;
    let raf = 0;
    let ready = false;
    let pseudoFullscreen = false;
    const opt = () => optionsRef.current;
    const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ids = () => [OVERVIEW_ID, ...opt().stops.map((s) => s.id)];

    const fitScale = () => {
      const p = opt().padding ?? 48;
      return Math.max(0.01, Math.min((size.w - 2 * p) / opt().worldWidth, (size.h - 2 * p) / opt().worldHeight));
    };
    const limits = () => [fitScale() * 0.6, MAX_SCALE] as const;

    const clampCenter = () => {
      const margin = 240;
      cam.cx = clamp(cam.cx, -margin, opt().worldWidth + margin);
      cam.cy = clamp(cam.cy, -margin, opt().worldHeight + margin);
    };

    const apply = () => {
      const tx = size.w / 2 - cam.cx * cam.scale;
      const ty = size.h / 2 - cam.cy * cam.scale;
      world.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${cam.scale})`;
      let g = GRID * cam.scale;
      while (g < 14) g *= 2;
      viewport.style.setProperty('--gs', `${g}px`);
      viewport.style.setProperty('--gx', `${mod(tx, g)}px`);
      viewport.style.setProperty('--gy', `${mod(ty, g)}px`);
      setZoom(Math.round(cam.scale * 100));
    };

    const setActive = (id: string | null) => {
      if (active !== id) {
        active = id;
        setActiveId(id);
      }
    };

    const cancel = () => cancelAnimationFrame(raf);

    const animateTo = (target: Camera, duration: number) => {
      cancel();
      const from = { ...cam };
      if (duration <= 0 || reduced()) {
        Object.assign(cam, target);
        apply();
        return;
      }
      const t0 = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / duration);
        const e = ease(k);
        cam.scale = from.scale * Math.pow(target.scale / from.scale, e);
        cam.cx = from.cx + (target.cx - from.cx) * e;
        cam.cy = from.cy + (target.cy - from.cy) * e;
        apply();
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const fitTarget = (): Camera => ({ scale: fitScale(), cx: opt().worldWidth / 2, cy: opt().worldHeight / 2 });

    /** Space taken by the floating bars: segmented control at the bottom, zoom bar on top on narrow screens. */
    const insets = () => {
      const small = size.w < (opt().smallBreakpoint ?? 640);
      return { top: small ? 56 : 0, bottom: small ? 60 : 68 };
    };

    const stopTarget = (stop: CanvasStop): Camera => {
      const { rect } = stop;
      const ratio = opt().focusRatio ?? 0.85;
      const minReadable = opt().minReadable ?? 0;
      const { top, bottom } = insets();
      const availH = size.h - top - bottom;
      // Screen y the step is centred on: the middle of the free area, not of the whole viewport
      const offsetY = (top - bottom) / 2;
      let scale = ratio * Math.min(size.w / rect.w, availH / rect.h);
      let cx = rect.x + rect.w / 2;
      let cy = rect.y + rect.h / 2 - offsetY / scale;
      if (scale < minReadable) {
        // Too small to read: keep a legible scale and start at the top-left corner of the step
        scale = minReadable;
        const margin = 14 / scale;
        cx = rect.x + size.w / 2 / scale - margin;
        cy = rect.h * scale <= availH ? rect.y + rect.h / 2 - offsetY / scale : rect.y + size.h / 2 / scale - top / scale - margin;
      }
      const [min, max] = limits();
      return { scale: clamp(scale, Math.min(min, scale), max), cx, cy };
    };

    const targetFor = (id: string): Camera | null => {
      if (id === OVERVIEW_ID) return fitTarget();
      const stop = opt().stops.find((s) => s.id === id);
      return stop ? stopTarget(stop) : null;
    };

    const goTo = (id: string, instant = false) => {
      const target = targetFor(id);
      if (!target) return;
      setActive(id);
      animateTo(target, instant ? 0 : (opt().duration ?? 720));
    };

    const manual = () => {
      cancel();
      setActive(null);
    };

    const zoomAt = (px: number, py: number, factor: number) => {
      const [min, max] = limits();
      const scale = clamp(cam.scale * factor, min, max);
      const wx = cam.cx + (px - size.w / 2) / cam.scale;
      const wy = cam.cy + (py - size.h / 2) / cam.scale;
      cam.scale = scale;
      cam.cx = wx - (px - size.w / 2) / scale;
      cam.cy = wy - (py - size.h / 2) / scale;
      clampCenter();
      apply();
    };

    const zoomBy = (factor: number) => {
      const [min, max] = limits();
      setActive(null);
      animateTo({ scale: clamp(cam.scale * factor, min, max), cx: cam.cx, cy: cam.cy }, 240);
    };

    // ---- measuring -------------------------------------------------------
    const measure = () => {
      const w = viewport.clientWidth;
      const h = viewport.clientHeight;
      if (!w || !h) return;
      size.w = w;
      size.h = h;
      if (!ready) {
        ready = true;
        const small = w < (opt().smallBreakpoint ?? 640);
        goTo(small && opt().initialStopOnSmall ? opt().initialStopOnSmall! : OVERVIEW_ID, true);
        return;
      }
      if (active) {
        const target = targetFor(active);
        if (target) {
          cancel();
          Object.assign(cam, target);
        }
      }
      clampCenter();
      apply();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(viewport);
    measure();

    // ---- pointer: drag + pinch --------------------------------------------
    const pointers = new Map<number, { x: number; y: number }>();
    let moved = false;
    let lastDist = 0;
    let lastMid = { x: 0, y: 0 };

    const local = (e: { clientX: number; clientY: number }) => {
      const r = viewport.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const pinchState = () => {
      const [a, b] = [...pointers.values()];
      return { dist: Math.hypot(a.x - b.x, a.y - b.y), mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } };
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      viewport.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, local(e));
      moved = false;
      if (pointers.size === 2) {
        const s = pinchState();
        lastDist = s.dist;
        lastMid = s.mid;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const prev = pointers.get(e.pointerId);
      if (!prev) return;
      const p = local(e);
      pointers.set(e.pointerId, p);
      if (!moved && Math.hypot(p.x - prev.x, p.y - prev.y) < 1) return;
      if (!moved) {
        moved = true;
        manual();
        viewport.dataset.dragging = 'true';
      }
      if (pointers.size >= 2) {
        const s = pinchState();
        if (lastDist > 0) zoomAt(s.mid.x, s.mid.y, s.dist / lastDist);
        cam.cx -= (s.mid.x - lastMid.x) / cam.scale;
        cam.cy -= (s.mid.y - lastMid.y) / cam.scale;
        lastDist = s.dist;
        lastMid = s.mid;
      } else {
        cam.cx -= (p.x - prev.x) / cam.scale;
        cam.cy -= (p.y - prev.y) / cam.scale;
      }
      clampCenter();
      apply();
    };

    const onPointerEnd = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) lastDist = 0;
      if (pointers.size === 0) delete viewport.dataset.dragging;
    };

    // ---- wheel: ctrl/cmd + wheel (and trackpad pinch) zooms; plain wheel keeps scrolling the page
    const onWheel = (e: WheelEvent) => {
      const isFullscreen = Boolean(document.fullscreenElement === root || pseudoFullscreen);
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        manual();
        const p = local(e);
        const delta = clamp(e.deltaMode === 1 ? e.deltaY * 20 : e.deltaY, -40, 40); // one wheel notch must not jump the zoom
        zoomAt(p.x, p.y, Math.exp(-delta * 0.01));
      } else if (isFullscreen) {
        // Nothing to scroll in fullscreen, so the wheel pans
        e.preventDefault();
        manual();
        cam.cx += e.deltaX / cam.scale;
        cam.cy += e.deltaY / cam.scale;
        clampCenter();
        apply();
      }
    };

    const onDoubleClick = (e: MouseEvent) => {
      const p = local(e);
      const wx = cam.cx + (p.x - size.w / 2) / cam.scale;
      const wy = cam.cy + (p.y - size.h / 2) / cam.scale;
      const hit = opt().stops.find(({ rect: r }) => wx >= r.x && wx <= r.x + r.w && wy >= r.y && wy <= r.y + r.h);
      if (hit) goTo(hit.id);
    };

    // ---- keyboard -----------------------------------------------------------
    const stepBy = (delta: number) => {
      const list = ids();
      const index = Math.max(0, list.indexOf(active ?? OVERVIEW_ID));
      goTo(list[clamp(index + delta, 0, list.length - 1)]);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const pan = 120 / cam.scale;
      let handled = true;
      if (e.shiftKey && e.key.startsWith('Arrow')) {
        manual();
        if (e.key === 'ArrowLeft') cam.cx -= pan;
        if (e.key === 'ArrowRight') cam.cx += pan;
        if (e.key === 'ArrowUp') cam.cy -= pan;
        if (e.key === 'ArrowDown') cam.cy += pan;
        clampCenter();
        apply();
      } else if (e.key === 'ArrowRight') stepBy(1);
      else if (e.key === 'ArrowLeft') stepBy(-1);
      else if (e.key === '+' || e.key === '=') zoomBy(1.25);
      else if (e.key === '-' || e.key === '_') zoomBy(0.8);
      else if (e.key === '0') goTo(OVERVIEW_ID);
      else handled = false;
      if (handled) e.preventDefault();
    };

    // ---- fullscreen ---------------------------------------------------------
    const syncFullscreen = () => setFullscreen(document.fullscreenElement === root || pseudoFullscreen);
    const setPseudo = (on: boolean) => {
      pseudoFullscreen = on;
      if (on) root.dataset.pseudoFs = 'true';
      else delete root.dataset.pseudoFs;
      document.body.style.overflow = on ? 'hidden' : '';
      syncFullscreen();
    };
    const onDocKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && pseudoFullscreen) setPseudo(false);
    };
    const toggleFullscreen = () => {
      if (document.fullscreenElement === root) void document.exitFullscreen();
      else if (pseudoFullscreen) setPseudo(false);
      else if (root.requestFullscreen) root.requestFullscreen().catch(() => setPseudo(true));
      else setPseudo(true); // iOS Safari has no element fullscreen
    };

    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove);
    viewport.addEventListener('pointerup', onPointerEnd);
    viewport.addEventListener('pointercancel', onPointerEnd);
    viewport.addEventListener('wheel', onWheel, { passive: false });
    viewport.addEventListener('dblclick', onDoubleClick);
    viewport.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('keydown', onDocKeyDown);

    api.current = { goTo, zoomBy, fit: () => goTo(OVERVIEW_ID), toggleFullscreen };

    return () => {
      cancel();
      resize.disconnect();
      viewport.removeEventListener('pointerdown', onPointerDown);
      viewport.removeEventListener('pointermove', onPointerMove);
      viewport.removeEventListener('pointerup', onPointerEnd);
      viewport.removeEventListener('pointercancel', onPointerEnd);
      viewport.removeEventListener('wheel', onWheel);
      viewport.removeEventListener('dblclick', onDoubleClick);
      viewport.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('keydown', onDocKeyDown);
      if (pseudoFullscreen) document.body.style.overflow = '';
      api.current = null;
    };
  }, []);

  return {
    viewportRef,
    worldRef,
    rootRef,
    activeId,
    zoom,
    fullscreen,
    goTo: useCallback((id: string) => api.current?.goTo(id), []),
    zoomIn: useCallback(() => api.current?.zoomBy(1.25), []),
    zoomOut: useCallback(() => api.current?.zoomBy(0.8), []),
    fit: useCallback(() => api.current?.fit(), []),
    toggleFullscreen: useCallback(() => api.current?.toggleFullscreen(), []),
  };
}
