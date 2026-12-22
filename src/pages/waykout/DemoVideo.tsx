import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { pickVideoSrc } from '../../components/CardVideo';
import styles from './WaykoutCaseStudy.module.css';

const base = import.meta.env.BASE_URL;
const HERO = {
  src: `${base}waykout/planibu.mp4`,
  poster: `${base}waykout/planibu.webp`,
  label: ['Searching for yoga on Planibú and viewing the Calblanque experience', 'Buscando yoga en Planibú y viendo la experiencia de Calblanque'],
};

const manualOnly = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

interface DemoVideoProps {
  src?: string;
  poster?: string;
  label?: string;
}

export const DemoVideo = ({ src = HERO.src, poster = HERO.poster, label }: DemoVideoProps) => {
  const es = useLanguage().language === 'es';
  const aria = label ?? HERO.label[es ? 1 : 0];
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const visible = useRef(false);
  const [playing, setPlaying] = useState(false);

  const play = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    if (!v.getAttribute('src')) v.src = pickVideoSrc(src);
    v.play().catch(() => setPlaying(false));
  }, [src]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const manual = manualOnly();
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          if (!manual && !userPaused.current) play();
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(v);

    const onVisibility = () => {
      if (document.hidden) {
        if (!v.paused) v.pause();
      } else if (visible.current && !manual && !userPaused.current && v.getAttribute('src')) {
        play();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
    };
  }, [play]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      play();
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <div className={styles.demo}>
      <video
        ref={ref}
        muted
        playsInline
        loop
        preload="none"
        poster={poster}
        width={1120}
        height={700}
        aria-label={aria}
      />
      <button
        type="button"
        className={styles.demoToggle}
        onClick={toggle}
        aria-label={playing ? (es ? 'Pausar vídeo' : 'Pause video') : es ? 'Reproducir vídeo' : 'Play video'}
      >
        {playing ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}
      </button>
    </div>
  );
};
