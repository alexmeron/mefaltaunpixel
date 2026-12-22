import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

import coverUiFlow from '../assets/images/cover-ui-flow.png?format=webp&w=1800';
import modesImg from '../assets/images/modes.png?format=webp&w=1324';
import coverComponents from '../assets/images/cover-components.png?format=webp&w=1800';
import iconsVar from '../assets/images/icons-var.png?format=webp&w=908';
import styles from './Lab.module.css';
import pageLayoutStyles from '../styles/pageLayout.module.css';
import { pickVideoSrc } from './CardVideo';

export const Lab = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const componentsVideoRef = useRef<HTMLVideoElement>(null);
  const video1ContainerRef = useRef<HTMLAnchorElement>(null);
  const video2ContainerRef = useRef<HTMLAnchorElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [vid1Visible, setVid1Visible] = useState(false);
  const [vid2Visible, setVid2Visible] = useState(false);
  const { t } = useLanguage();

  // Lazy loading observer for videos
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target === video1ContainerRef.current) setVid1Visible(true);
          if (entry.target === video2ContainerRef.current) setVid2Visible(true);
        }
      });
    }, { rootMargin: '200px' });

    if (video1ContainerRef.current) observer.observe(video1ContainerRef.current);
    if (video2ContainerRef.current) observer.observe(video2ContainerRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 4.0;
    }
    if (componentsVideoRef.current) {
      componentsVideoRef.current.playbackRate = 4.0;
    }
  }, [vid1Visible, vid2Visible]);

  return (
    <section className={styles['lab']}>
      <div className={`${styles['lab-wrapper']} ${pageLayoutStyles['page-wrapper']}`}>
        <h2 className={styles['lab-intro']}>
          {t('lab_title')}
        </h2>
        
        <div className={styles['lab-track']} ref={trackRef}>
          <div className={styles['lab-grid']} ref={gridRef}>
          {/* Item 1 - Video */}
        <div className={styles['lab-item']}>
          <a 
            ref={video1ContainerRef}
            href="https://www.figma.com/community/plugin/1600155199369592947/variables-timeline" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles['lab-image']}
          >
            {vid1Visible && (
              <video 
                ref={videoRef}
                src={pickVideoSrc("/videos/variables.webm")} 
                autoPlay 
                muted 
                loop 
                playsInline 
                className={styles['lab-video-asset']}
                aria-label="Figma plugin variables timeline demonstration"
                title="Variables Timeline Plugin for Figma"
                onLoadedMetadata={(e) => {
                  const vid = e.currentTarget;
                  vid.playbackRate = 4.0;
                  vid.currentTime = 3; // Skip first 3 seconds
                }}
                onPlay={(e) => {
                  e.currentTarget.playbackRate = 4.0;
                }}
                onTimeUpdate={(e) => {
                  const vid = e.currentTarget;
                  if (vid.duration && vid.currentTime >= vid.duration - 2) {
                    vid.currentTime = 3; // Back to second 3
                    vid.play();
                  }
                }}
              />
            )}
            <div className={styles['lab-badge']}>{t('lab_badge_plugin')}</div>
          </a>
          <p className={styles['lab-text']}>
            {t('lab_item1_title')} {t('lab_item1_desc')}
          </p>
          <a 
            href="https://www.figma.com/community/plugin/1600155199369592947/variables-timeline" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles['lab-community-link']}
            aria-label="Try Variables Timeline plugin on Figma Community"
          >
            {t('lab_try_figma')} <ArrowRight size={16} />
          </a>
        </div>

        {/* Item 2 (originally Item 5) */}
        <div className={styles['lab-item']}>
          <a 
            href="https://www.figma.com/community/file/1643193230719352715/ui-flow-documentation-sample" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles['lab-image']}
          >
            <img src={coverUiFlow} alt="UI Flow - Figma Resource" className={styles['lab-asset-cover-left']} />
            <div className={`${styles['lab-badge']} ${styles['lab-badge-resource']}`}>{t('lab_badge_resource')}</div>
          </a>
          <p className={styles['lab-text']}>
            {t('lab_item5_title')} {t('lab_item5_desc')}
          </p>
          <a 
            href="https://www.figma.com/community/file/1643193230719352715/ui-flow-documentation-sample" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles['lab-community-link']}
            aria-label="Try UI Flow on Figma Community"
          >
            {t('lab_try_figma')} <ArrowRight size={16} />
          </a>
        </div>

        {/* Item 3 (originally Item 2) */}
        <div className={styles['lab-item']}>
          <a 
            href="https://www.figma.com/community/file/1445434350337332622/infinite-variable-modes" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles['lab-image']}
          >
            <img src={modesImg} alt="Infinite Variable Modes - Figma Resource for scaling design systems" className={styles['lab-asset-cover']} />
            <div className={`${styles['lab-badge']} ${styles['lab-badge-resource']}`}>{t('lab_badge_resource')}</div>
          </a>
          <p className={styles['lab-text']}>
            {t('lab_item2_title')} {t('lab_item2_desc')}
          </p>
          <a 
            href="https://www.figma.com/community/file/1445434350337332622/infinite-variable-modes" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles['lab-community-link']}
            aria-label="Try Infinite Variable Modes resource on Figma Community"
          >
            {t('lab_try_figma')} <ArrowRight size={16} />
          </a>
        </div>

        {/* Item 4 (originally Item 6) */}
        <div className={styles['lab-item']}>
          <a 
            href="https://www.figma.com/community/file/1643181196052145946/component-documentation-sample" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles['lab-image']}
          >
            <img src={coverComponents} alt="Components Explorer - Figma Resource" className={styles['lab-asset-cover-left']} />
            <div className={`${styles['lab-badge']} ${styles['lab-badge-resource']}`}>{t('lab_badge_resource')}</div>
          </a>
          <p className={styles['lab-text']}>
            {t('lab_item6_title')} {t('lab_item6_desc')}
          </p>
          <a 
            href="https://www.figma.com/community/file/1643181196052145946/component-documentation-sample" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles['lab-community-link']}
            aria-label="Try Components Explorer on Figma Community"
          >
            {t('lab_try_figma')} <ArrowRight size={16} />
          </a>
        </div>

        {/* Item 5 (originally Item 3) */}
        <div className={styles['lab-item']}>
          <a 
            ref={video2ContainerRef}
            href="https://www.figma.com/community/plugin/1505449538275448157/components-explorer" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles['lab-image']}
          >
            {vid2Visible && (
              <video 
                ref={componentsVideoRef}
                src={pickVideoSrc("/videos/components.webm")} 
                autoPlay 
                muted 
                loop 
                playsInline 
                className={styles['lab-video-asset']}
                aria-label="Figma plugin components explorer demonstration"
                title="Components Explorer Plugin for Figma"
                onLoadedMetadata={(e) => {
                  e.currentTarget.playbackRate = 4.0;
                }}
                onPlay={(e) => {
                  e.currentTarget.playbackRate = 4.0;
                }}
              />
            )}
            <div className={styles['lab-badge']}>{t('lab_badge_plugin')}</div>
          </a>
          <p className={styles['lab-text']}>
            {t('lab_item3_title')} {t('lab_item3_desc')}
          </p>
          <a 
            href="https://www.figma.com/community/plugin/1505449538275448157/components-explorer" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles['lab-community-link']}
            aria-label="Try Components Explorer plugin on Figma Community"
          >
            {t('lab_try_figma')} <ArrowRight size={16} />
          </a>
        </div>

        {/* Item 6 (originally Item 4) */}
        <div className={styles['lab-item']}>
          <a 
            href="https://www.figma.com/community/file/1445427402991631750" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles['lab-image']}
          >
            <img src={iconsVar} alt="Icon Library with Variables - Comprehensive SVG icons for design systems" className={styles['lab-video-asset']} />
            <div className={`${styles['lab-badge']} ${styles['lab-badge-resource']}`}>{t('lab_badge_resource')}</div>
          </a>
          <p className={styles['lab-text']}>
            {t('lab_item4_title')} {t('lab_item4_desc')}
          </p>
          <a 
            href="https://www.figma.com/community/file/1445427402991631750" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles['lab-community-link']}
            aria-label="Try Icons Library with Variables on Figma Community"
          >
            {t('lab_try_figma')} <ArrowRight size={16} />
          </a>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
};
