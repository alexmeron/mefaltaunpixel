import React from 'react';
import { motion } from 'framer-motion';
import { Hero } from '../components/Hero';
import { Skills } from '../components/Skills';
import { HomeFeatureSections } from '../components/HomeFeatureSections';
import { ExperienceTable } from '../components/ExperienceTable';
import { HeroStatement } from '../components/HeroStatement';
import { SEO } from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';
import homeHeroStyles from '../styles/homeHero.module.css';
import styles from './Home.module.css';

export const Home = () => {
  const { t } = useLanguage();
  return (
    <main className={homeHeroStyles['home-page']}>
      <SEO 
        title={t('seo_home_title')} 
        description={t('seo_home_desc')} 
      />
      <Hero />
      <section className={styles['hero-statement-section']}>
        <motion.div 
          className={styles['hero-statement-container']}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroStatement />
        </motion.div>
      </section>
      <HomeFeatureSections />
      <ExperienceTable />
      <Skills />
    </main>
  );
};
