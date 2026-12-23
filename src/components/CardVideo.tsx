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


/** Phones and slow connections get the lighter `-sm` variant. */
// eslint-disable-next-line react-refresh/only-export-components
export const pickVideoSrc = (src: string) => {
  if (typeof window === 'undefined') return src;
  const c = (navigator as Navigator & { connection?: { effectiveType?: string } }).connection;
  const slow = c?.effectiveType ? c.effectiveType !== '4g' : false;
  return slow || window.matchMedia('(max-width: 768px)').matches ? src.replace(/\.(mp4|webm)$/, '-sm.$1') : src;
};

/** Decorative muted loop for a card. The poster shows first; the MP4 is requested only once the card is visible. */
export const CardVideo = ({ src, poster, label, className }: CardVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || manualOnly()) return;
    let visible = false;
    const start = () => {
      if (!v.getAttribute('src')) v.src = pickVideoSrc(src);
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
