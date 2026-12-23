import { useState } from 'react';
import { CellaAccessModal } from '../components/CellaAccessModal';
import { EntryList, IndexPage, IndexSection, IndexText } from '../components/IndexPage';
import { useLanguage } from '../context/LanguageContext';
import { FIGMA_FILES, FIGMA_PLUGINS, SIDE_PROJECTS, WORK } from '../data/projects-data';

export const Projects = () => {
  const { language } = useLanguage();
  const es = language === 'es';
  const [cellaOpen, setCellaOpen] = useState(false);

  return (
    <IndexPage
      title={es ? 'Proyectos' : 'Projects'}
      subtitle={es ? 'Casos de estudio, proyectos personales y recursos de Figma' : 'Case studies, side projects and Figma resources'}
      seo={{
        title: es ? 'Proyectos y casos de estudio — Álex Salmerón, Senior Product Designer' : 'Projects & Case Studies — Álex Salmerón, Senior Product Designer',
        description: es
          ? 'Casos de estudio de Álex Salmerón: Planibú, Magma y Cella Medical Solutions. También sus proyectos personales y los recursos de Figma que usan más de 1000 diseñadores.'
          : 'Case studies by Álex Salmerón: Planibú, Magma and Cella Medical Solutions. Plus his side projects and the Figma resources used by 1000+ designers.',
      }}
    >
      <IndexSection title={es ? 'Casos de estudio' : 'Case studies'}>
        <EntryList entries={WORK} onRequestAccess={() => setCellaOpen(true)} />
      </IndexSection>

      <IndexSection title={es ? 'Proyectos personales' : 'Side projects'}>
        <EntryList entries={SIDE_PROJECTS} />
      </IndexSection>

      <IndexSection title={es ? 'Plugins de Figma' : 'Figma plugins'}>
        <EntryList entries={FIGMA_PLUGINS} />
      </IndexSection>

      <IndexSection title={es ? 'Archivos de Figma' : 'Figma files'}>
        <EntryList entries={FIGMA_FILES} />
      </IndexSection>

      <IndexSection title={es ? 'Más' : 'More'}>
        <IndexText>
          {es ? 'Más de 1000 diseñadores usan estos plugins y archivos. Hay más en ' : 'These plugins and files are used by 1000+ designers. There’s more on '}
          <a href="https://www.figma.com/@mefaltaunpixel/" target="_blank" rel="noreferrer">Figma</a>
          {es ? ' y ' : ' and '}
          <a href="https://dribbble.com/mefaltaunpixel" target="_blank" rel="noreferrer">Dribbble</a>.
          {es ? ' Mi trayectoria completa está en el ' : ' My full background is on my '}
          <a href="/cv-alex-salmeron.pdf" target="_blank" rel="noreferrer">{es ? 'CV' : 'resume'}</a>
          {es ? ' y en ' : ' and on '}
          <a href="https://www.linkedin.com/in/alexsalmeron/" target="_blank" rel="noreferrer">LinkedIn</a>.
        </IndexText>
      </IndexSection>

      <CellaAccessModal open={cellaOpen} onClose={() => setCellaOpen(false)} />
    </IndexPage>
  );
};
