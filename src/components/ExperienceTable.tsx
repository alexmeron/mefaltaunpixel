import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import styles from './ExperienceTable.module.css';

const EXPERIENCE = [
  { company: 'Cella Medical Solutions', role: 'Lead Product Designer', period: '2025 – Present' },
  { company: 'Planibu.com', role: 'Co-founder & Lead', period: '2026 – Present' },
  { company: 'DisplayNote', role: 'Senior Product Designer', period: '2020 – 2025' },
  { company: 'StaymyWay / Operto', role: 'Senior Product Designer', period: '2018 – 2020' },
  { company: 'Erasmusu', role: 'Product Designer', period: '2017 – 2018' },
  { company: 'Upclose.me', role: 'Product Designer', period: '2017' },
  { company: 'Droiders / Streye', role: 'UI/UX Designer', period: '2015 – 2017' },
  { company: 'Placeband', role: 'UI/UX Designer', period: '2014 – 2015' },
  { company: 'PcComponentes', role: 'Web Designer', period: '2013 – 2014' },
  { company: 'Pangea e-Solutions', role: 'Graphic & Web Designer', period: '2007 – 2010' }
];

export const ExperienceTable = () => {
  const { language } = useLanguage();
  const es = language === 'es';
  return (
  <motion.section
    className={styles['experience-section']}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <h2 className={styles['experience-title']}>{es ? 'Experiencia en Product Design' : 'Product Design Experience'}</h2>
    <table className={styles['experience-table']}>
      <tbody>
        {EXPERIENCE.map((item) => (
          <tr key={item.company + item.period}>
            <td className={styles['experience-company']}>
              <h3 className={styles['experience-company-name']}>{item.company}</h3>
            </td>
            <td className={styles['experience-role']}>{item.role}</td>
            <td className={styles['experience-period']}><span>{es ? item.period.replace('Present', 'Actualidad') : item.period}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  </motion.section>
  );
};
