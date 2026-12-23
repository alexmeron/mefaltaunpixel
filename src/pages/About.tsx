import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { SEO } from '../components/SEO';
import styles from './About.module.css';

const CONTENT = {
  es: {
    title: "Un poco sobre mí",
    professional: [
      "Soy Álex Salmerón, Product Designer, y vivo en Murcia. Llevo desde 2007 diseñando y construyendo productos digitales, en sectores y con retos muy distintos.",
      "Disfruto entendiendo problemas, cuestionando lo que se da por hecho y convirtiendo ideas complejas en productos útiles, accesibles y escalables. En mi trabajo se juntan la estrategia de producto, la investigación con usuarios, el diseño de interacción y los Design Systems. También me gusta explorar cómo la IA puede mejorar nuestra forma de diseñar, colaborar y construir.",
      "Me interesa especialmente el punto en el que se encuentran el diseño y la tecnología. Me gusta trabajar codo con codo con desarrolladores, compartir ideas, experimentar y encontrar mejores formas de sacar productos adelante.",
      "Soy diseñador autodidacta, y eso ha marcado mi forma de trabajar: con curiosidad, independencia y ganas constantes de aprender. Por el camino he completado esa formación con workshops y cursos en <strong>Neoland</strong>, <strong>Instituto Tramontana</strong>, <strong>Figma Camp</strong> y <strong>DesignOps Latam</strong>."
    ],
    personal: [
      "Fuera de la pantalla, lo más probable es que me encuentres en plena naturaleza, viajando, descubriendo sitios nuevos, en un concierto de indie o rock, o perdido en un buen maratón de cine.",
      "Y luego está <strong>Bronx</strong>."
    ],
    bronx: [
      "Lleva más de 16 años a mi lado. Hemos recorrido juntos miles de kilómetros, hemos descubierto lugares increíbles y hemos compartido más aventuras de las que caben en esta página.",
      "Es una parte enorme de mi vida y, sinceramente, poder compartir todos esos momentos con él es lo que yo llamo suerte."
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
      "I'm Álex Salmerón, a Product Designer based in Murcia, Spain. I've been designing and building digital products since 2007, working across different industries and challenges.",
      "I enjoy understanding problems, questioning assumptions, and turning complex ideas into useful, accessible, and scalable products. My work brings together product strategy, user research, interaction design, and Design Systems. I also enjoy exploring how AI can improve the way we design, collaborate, and build.",
      "I'm particularly interested in the space where design and technology meet. I like working closely with developers, sharing ideas, experimenting, and finding better ways to bring products to life.",
      "I'm a self-taught designer, something that has shaped the way I approach my work: with curiosity, independence, and a constant desire to learn. Along the way, I've complemented that journey with workshops and training at <strong>Neoland</strong>, <strong>Instituto Tramontana</strong>, <strong>Figma Camp</strong>, and <strong>DesignOps Latam</strong>."
    ],
    personal: [
      "Outside the screen, you'll probably find me exploring nature, travelling, discovering new places, enjoying an indie or rock concert, or getting lost in a good movie marathon.",
      "And then there's <strong>Bronx</strong>."
    ],
    bronx: [
      "He's been by my side for over 16 years. We've travelled thousands of kilometres together, discovered incredible places, and shared more adventures than I could ever fit into this page.",
      "He's a big part of my life, and honestly, getting to share all those moments with him is what I call luck."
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

          {/* Outside work */}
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

          {/* Bronx, right where the text introduces him */}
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={styles['about-text-content']}
          >
            {content.bronx.map((text, idx) => (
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
