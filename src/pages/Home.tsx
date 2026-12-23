import { useState, type ComponentProps } from 'react';
import { CellaAccessModal } from '../components/CellaAccessModal';
import { EmailLink } from '../components/EmailLink';
import { Experience } from '../components/Experience';
import { Hero } from '../components/Hero';
import { EntryList, IndexPage, IndexSection, IndexText } from '../components/IndexPage';
import { useLanguage } from '../context/LanguageContext';
import { WORK } from '../data/projects-data';
import { SOCIAL } from '../data/social';
import { useTooltipLayer } from '../magma/ui/components/Tooltip/MagmaTooltipLayer';
import { TooltipGroup } from '../magma/ui/components/Tooltip/tooltipEngine';
import styles from './Home.module.css';

const Contact = () => {
  const { language } = useLanguage();
  const es = language === 'es';
  const [tooltips] = useState(() => new TooltipGroup());
  const { layer: tooltip, bind } = useTooltipLayer(tooltips);

  return (
    <div className={styles.contact}>
      <IndexText>
        {es ? '¿Tienes una oportunidad, una pregunta o te falta un pixel?' : 'Got an opportunity, a question, or missing a pixel?'}
        <br />
        {es ? 'Escríbeme a ' : 'Write to me at '}
        <EmailLink />.
      </IndexText>
      <ul className={styles.social} role="list">
        {SOCIAL.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              {...(bind(label, label) as ComponentProps<'a'>)}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              onKeyDown={(e) => { if (e.key === 'Escape') tooltips.hideAll(); }}
            >
              <Icon size={22} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      {tooltip}
    </div>
  );
};

export const Home = () => {
  const { language, t } = useLanguage();
  const es = language === 'es';
  const [cellaOpen, setCellaOpen] = useState(false);

  return (
    <IndexPage
      large
      title={es ? 'Hola, soy Álex Salmerón' : 'Hi, I’m Álex Salmerón'}
      subtitle="Senior Product Designer"
      seo={{ title: t('seo_home_title'), description: t('seo_home_desc') }}
    >
      <Hero />

      <IndexSection title={es ? 'Trabajos seleccionados' : 'Selected work'}>
        <EntryList entries={WORK} onRequestAccess={() => setCellaOpen(true)} />
      </IndexSection>

      <IndexSection title={es ? 'Experiencia' : 'Experience'}>
        <Experience />
      </IndexSection>

      <IndexSection centered title={es ? 'Contacto' : 'Contact'}>
        <Contact />
      </IndexSection>

      <CellaAccessModal open={cellaOpen} onClose={() => setCellaOpen(false)} />
    </IndexPage>
  );
};
