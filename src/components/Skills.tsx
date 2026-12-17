import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import styles from './Skills.module.css';
import pageLayoutStyles from '../styles/pageLayout.module.css';

export const Skills = () => {

  const { t, language } = useLanguage();
  return (
    <>

      <footer className={`${styles['footer']} ${pageLayoutStyles['page-wrapper']}`}>
        <div className={styles['footer-connect-box']}>
          <p className={styles['footer-intro-text']}>
            {t('footer_intro')}
          </p>
          <h2 className={styles['footer-contact']}>
            <span className={styles['footer-regular']}>{t('footer_reach')}</span>{' '}
            <a href="https://www.linkedin.com/in/alexsalmeron/" target="_blank" rel="noreferrer" className={styles['footer-bold']}>LinkedIn</a>{' '}
            <span className={styles['footer-regular']}>{t('footer_explore')}</span>{' '}
            <a href="https://www.figma.com/@mefaltaunpixel/" target="_blank" rel="noreferrer" className={styles['footer-bold']}>Figma</a>{' '}
            <span className={styles['footer-regular']}>&</span>{' '}
            <a href="https://dribbble.com/mefaltaunpixel" target="_blank" rel="noreferrer" className={styles['footer-bold']}>Dribbble</a><span className={styles['footer-regular']}>.</span>
          </h2>
          
          <div className={styles['footer-divider']}></div>
          
          <div className={styles['footer-email-area']}>
            <p className={styles['footer-email-intro']}>
              {t('footer_question')}
            </p>
            <a 
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = ['mailto:', 'pixel', '@', 'mefaltaunpixel.es'].join('');
              }}
              onMouseEnter={(e) => {
                e.currentTarget.href = ['mailto:', 'pixel', '@', 'mefaltaunpixel.es'].join('');
              }}
              onFocus={(e) => {
                e.currentTarget.href = ['mailto:', 'pixel', '@', 'mefaltaunpixel.es'].join('');
              }}
              className={`${styles['footer-bold']} ${styles['footer-email']}`}
              title={language === 'es' ? 'Enviar correo' : 'Send email'}
            >
              <span className={styles['email-obfuscated']}>se.lexipnuatlafem@lexip</span>
            </a>
          </div>

        </div>
      </footer>

    </>
  );
};


