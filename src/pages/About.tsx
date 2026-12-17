import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { SEO } from '../components/SEO';
import styles from './About.module.css';

const CONTENT = {
  es: {
    title: "Un poco sobre mí",
    professional: [
      "Soy Álex Salmerón, Product Designer afincado en Murcia. Desde 2007, ayudo a las empresas a diseñar y construir productos digitales útiles, accesibles y escalables. Combino estrategia, investigación y diseño centrado en las personas con la creación de Design Systems y la exploración de nuevas formas de trabajar mediante IA. Mi objetivo es conectar diseño, tecnología y metodología para mejorar tanto los productos que construimos como los procesos que nos llevan a crearlos.",
      "Mi trayectoria como diseñador comenzó de forma autodidacta, impulsado por la curiosidad y la práctica constante. Además, también he realizado diferentes workshops en <strong>Neoland</strong>, <strong>Instituto Tramontana</strong>, <strong>Figma Camp</strong> y <strong>DesignOps Latam</strong> (Workshop: DesignOps en acción), especializándome en la creación, mantenimiento y organización de sistemas de diseño."
    ],
    personal: [
      "Además me encanta la naturaleza, viajar, descubrir sitios nuevos, practicar CrossFit, disfrutar de un buen concierto de indie o rock, perderme en un maratón de cine... y, por encima de todo, compartir momentos con ese pequeño ser que aparece en la foto.",
      "Él es <strong>Bronx</strong>, mi compañero de vida y una de mis mayores fuentes de inspiración desde hace más de 16 años. En todo este tiempo, hemos vivido aventuras recorriendo miles de kilómetros y explorando rincones increíbles. Esta es la parte más personal de la historia... y a poder disfrutar de todo esto, le llamo suerte."
    ],
    booksTitle: "Biblioteca de diseño",
    playlistTitle: "Mi Banda Sonora",
    books: [
      { title: "La psicología de los objetos cotidianos", author: "Don Norman", tag: "UX / Psicología" },
      { title: "Experiencia de usuario: Principios y métodos", author: "Yusef Hassan Montero", tag: "UX" },
      { title: "UX. Una metodología de diseño eficiente", author: "M. Ferrer, E. Aguirre y R. Méndez", tag: "UX" },
      { title: "Más que diseño de experiencia", author: "Esther Rizo", tag: "UX / Estrategia" },
      { title: "Diseño desde Marte", author: "Cris Busquets", tag: "Diseño / UX" },
      { title: "UX Writing", author: "Marisol Parnofiello", tag: "Contenido" },
      { title: "Manual de DesignOps", author: "Irene Beitia", tag: "DesignOps" },
      { title: "Idea, producto y negocio", author: "Justo Hidalgo", tag: "Producto" },
      { title: "El método Lean Startup", author: "Eric Ries", tag: "Estrategia" },
      { title: "Designpedia", author: "Juan Gasca y Rafa Zaragoza", tag: "Metodología" },
      { title: "Psicología del color", author: "Eva Heller", tag: "Teoría" }
    ]
  },
  en: {
    title: "A bit about me",
    professional: [
      "I'm Álex Salmerón, a Product Designer based in Murcia, Spain. Since 2007, I've helped companies design and build useful, accessible, and scalable digital products. I combine strategy, research, and user-centered design with Design Systems and the exploration of AI-powered workflows. My goal is to connect design, technology, and methodology to improve both the products we build and the processes behind them.",
      "My journey as a designer began as a self-taught pursuit, driven by curiosity and constant practice. Additionally, I have completed various workshops at <strong>Neoland</strong>, <strong>Instituto Tramontana</strong>, <strong>Figma Camp</strong>, and <strong>DesignOps Latam</strong> (Workshop: DesignOps in Action), specializing in the creation, maintenance, and organization of design systems."
    ],
    personal: [
      "I also love nature, traveling, discovering new places, practicing CrossFit, enjoying a good indie or rock concert, getting lost in a movie marathon... and, above all, sharing moments with that little being that appears in the photo.",
      "He is <strong>Bronx</strong>, my life companion and one of my greatest sources of inspiration for over 16 years. In all this time, we have lived adventures traveling thousands of kilometers and exploring incredible corners. This is the most personal part of the story... and being able to enjoy all this, I call luck."
    ],
    booksTitle: "Design Library",
    playlistTitle: "My Soundtrack",
    books: [
      { title: "The design of everyday things", author: "Don Norman", tag: "UX / Psychology" },
      { title: "Experiencia de usuario: Principios y métodos", author: "Yusef Hassan Montero", tag: "UX" },
      { title: "UX. Una metodología de diseño eficiente", author: "M. Ferrer, E. Aguirre and R. Méndez", tag: "UX" },
      { title: "Más que diseño de experiencia", author: "Esther Rizo", tag: "UX / Strategy" },
      { title: "Diseño desde Marte", author: "Cris Busquets", tag: "Design / UX" },
      { title: "UX Writing", author: "Marisol Parnofiello", tag: "Content" },
      { title: "Manual de DesignOps", author: "Irene Beitia", tag: "DesignOps" },
      { title: "Idea, producto y negocio", author: "Justo Hidalgo", tag: "Product" },
      { title: "The Lean Startup", author: "Eric Ries", tag: "Strategy" },
      { title: "Designpedia", author: "Juan Gasca and Rafa Zaragoza", tag: "Methodology" },
      { title: "Color Psychology", author: "Eva Heller", tag: "Theory" }
    ]
  }
};

export const About = () => {
  const { language, t } = useLanguage();
  const content = CONTENT[language] || CONTENT.en;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className={styles['about-page']}>
      <SEO title={t('seo_about_title')} description={t('seo_about_desc')} />
      <section className="about-hero">
        <div className={styles['about-container-simple']}>
          {/* Professional Narrative */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={styles['about-text-content']}
          >
            <h1 className={styles['about-h1']}>{content.title}</h1>
            {content.professional.map((text, idx) => (
              <p key={idx} dangerouslySetInnerHTML={{ __html: text }} />
            ))}
          </motion.div>

          {/* Hero Image */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={styles['about-image-hero']}
            style={{ borderRadius: 0, overflow: 'visible' }}
          >
            <div className={styles['about-image-wrapper']}>
              <img 
                src="/alex-bronx.png" 
                alt={language === 'es' ? 'Álex y Bronx' : 'Álex and Bronx'} 
                className={styles['about-main-img']} 
                style={{ borderRadius: 0 }}
              />
              <img
                src="/soul-mascot-purple.png?v=about"
                alt={language === 'es' ? 'Mascota punki de Soul' : 'Punky Soul companion'}
                className={styles['about-mascot-punky']}
              />
            </div>
          </motion.div>

          {/* Personal Narrative */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={styles['about-text-content']}
          >
            {content.personal.map((text, idx) => (
              <p key={idx} dangerouslySetInnerHTML={{ __html: text }} />
            ))}
          </motion.div>

          {/* Books Table */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={styles['about-extra-section']}
            style={{ marginTop: '120px' }}
          >
            <h3 className={styles['section-title-small']}>{content.booksTitle}</h3>
            <div className={styles['books-table-wrapper']}>
              <table className={styles['books-table']}>
                <tbody>
                  {content.books.map((book, idx) => (
                    <tr key={idx}>
                      <td className={styles['book-title']}>{book.title}</td>
                      <td className={styles['book-author']}>{book.author}</td>
                      <td className={styles['book-tag']}><span>{book.tag}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Spotify Playlist */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={styles['about-extra-section']}
            style={{ marginTop: '80px' }}
          >
            <h3 className={styles['section-title-small']}>{content.playlistTitle}</h3>
            <div className={styles['spotify-embed-wrapper']}>
              <iframe 
                style={{ borderRadius: '12px' }} 
                src="https://open.spotify.com/embed/playlist/4devtnWp35zEtCzx25BByX?utm_source=generator&theme=0" 
                width="100%" 
                height="452" 
                frameBorder="0" 
                allowFullScreen={false} 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};
