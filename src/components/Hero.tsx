import { useLanguage } from '../context/LanguageContext';
import { useSoulOverlay } from '../context/SoulOverlayContext';
import { SoulSwarm } from './SoulSwarm';
import styles from './Hero.module.css';

/** Who Álex is, and a way in to ask Soul about him. */
export const Hero = () => {
  const { language } = useLanguage();
  const { openOverlay } = useSoulOverlay();
  const es = language === 'es';

  return (
    <>
      <p className={styles.lead}>
        {es
          ? 'Diseño productos digitales complejos y los sistemas de diseño que los hacen crecer. Trabajo codo con codo con producto e ingeniería, desde la investigación hasta el código, con IA en todo el proceso.'
          : 'I design complex digital products and the design systems that help them grow. I work side by side with product and engineering, from research to code, with AI throughout the process.'}
      </p>
      <p className={`${styles.lead} ${styles.facts}`}>
        {es
          ? 'Más de 15 años de experiencia. Vivo en Murcia y trabajo en remoto con equipos de todo el mundo.'
          : '15+ years of experience. Based in Murcia, Spain, working remotely with teams everywhere.'}
      </p>
      <button type="button" className={`${styles.lead} ${styles.soul}`} onClick={() => openOverlay()} aria-haspopup="dialog">
        <SoulSwarm size={56} vivid />
        <span>
          {es ? '¿Tienes prisa? ' : 'In a hurry? '}
          <span className={styles.link}>{es ? 'Pregúntale a Soul' : 'Ask Soul'}</span>
          {es ? ', el asistente de esta web.' : ', this site’s assistant.'}
        </span>
      </button>
    </>
  );
};
