import { Placeholder } from './Placeholder';
import styles from './Wireframes.module.css';

const TASKS: [title: string, source: string][] = [
  ['Title and category', 'From your answer 1'],
  ['Cover and gallery', 'From your 5 photos'],
  ['Location, date and price', 'From your answers 2 and 3'],
];

export const AIGenerationWireframe = () => (
  <div className={styles.wf}>
    <div className={styles.frame} style={{ inset: '14px 40px' }}>
      <div className={styles.head}>
        <span><i />Planibú</span>
        <s>Creating your listing</s>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 1fr', height: 626 }}>
        <div style={{ padding: '22px 28px', borderRight: '2px solid #000' }}>
          <h2 style={{ marginBottom: 6 }}>We're building your listing</h2>
          {TASKS.map(([title, source]) => (
            <div key={title} className={styles.task}>
              <div className={styles.row}>
                <span>{title}</span>
                <span className={`${styles.pill} ${styles.pillSm}`}>Done</span>
              </div>
              <s>{source}</s>
            </div>
          ))}
          <div className={styles.task}>
            <div className={styles.row}>
              <span>Description</span>
              <span className={`${styles.pill} ${styles.pillSm} ${styles.dark}`}>Writing...</span>
            </div>
            <s>From your answers 1 and 4</s>
          </div>
          <div style={{ padding: '13px 0', color: '#888' }}>
            What's included<br />
            <s style={{ color: '#888' }}>Up next</s>
          </div>
          <s style={{ display: 'block', marginTop: 14 }}>You don't have to do anything. We'll let you know when it's done.</s>
        </div>

        <div style={{ padding: '20px 32px' }}>
          <s>Murcia › Gastronomy</s>
          <h1 style={{ margin: '2px 0 12px' }}>Guided cheese dairy tour with tasting</h1>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gridTemplateRows: '96px 96px', gap: 8 }}>
            <Placeholder style={{ gridRow: 'span 2' }}><b>Cover</b></Placeholder>
            <Placeholder />
            <Placeholder />
            <Placeholder />
            <Placeholder />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 210px', gap: 28, marginTop: 16 }}>
            <div>
              <div className={styles.row} style={{ gap: 34, borderBottom: '1.5px solid #ccc', paddingBottom: 10 }}>
                <span><s>Duration</s><br />2 hours 30 min</span>
                <span><s>Date</s><br />Nov 30, 11 am</span>
                <span><s>Location</s><br />Cartagena</span>
              </div>
              <h2 style={{ margin: '12px 0 4px' }}>What you'll experience</h2>
              <p>We invite you to visit our cheese dairy: you'll see the goats up close and make cheese with|</p>
              <div className={styles.sk} />
              <div className={styles.sk} style={{ width: '62%' }} />
              <h2 style={{ marginTop: 18, color: '#999' }}>What's included</h2>
              <div className={styles.sk} style={{ width: '80%' }} />
            </div>
            <div className={`${styles.field} ${styles.fieldTall}`}>
              <span style={{ fontSize: 28 }}>€17</span> <s>/ person</s>
              <div className={styles.sk} />
              <div className={styles.sk} />
              <div className={styles.ghost}>Inquire</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
