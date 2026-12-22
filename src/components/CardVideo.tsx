import { useEffect, useRef } from 'react';

interface CardVideoProps {
  src: string;
  poster: string;
  label: string;
  className?: string;
}

const manualOnly = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

/** Decorative muted loop for a card. The poster shows first; the MP4 is requested only once the card is visible. */
export const CardVideo = ({ src, poster, label, className }: CardVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || manualOnly()) return;
    let visible = false;
    const start = () => {
      if (!v.getAttribute('src')) v.src = src;
      v.play().catch(() => {});
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    const onVisibility = () => {
      if (document.hidden) v.pause();
      else if (visible) start();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      muted
      playsInline
      loop
      preload="none"
      poster={poster}
      width={1120}
      height={700}
      aria-label={label}
    />
  );
};
