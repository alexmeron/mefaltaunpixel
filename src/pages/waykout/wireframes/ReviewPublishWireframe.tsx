import { Placeholder } from './Placeholder';
import styles from './Wireframes.module.css';

export const ReviewPublishWireframe = () => (
  <div className={styles.wf}>
    {/* Grey overlay over the listing */}
    <div style={{ position: 'absolute', inset: 0, background: '#c6c6c6' }} />
    <div className={styles.frame} style={{ inset: '14px 40px', background: 'none', borderColor: '#8a8a8a' }}>
      <div style={{ padding: '18px 34px', color: '#8a8a8a', fontSize: 26 }}>Guided cheese dairy tour at CampoSpain</div>
    </div>

    <div className={styles.frame} style={{ left: 270, top: 62, width: 740, height: 596, borderWidth: 3, padding: '26px 38px' }}>
      <div className={styles.row} style={{ justifyContent: 'space-between' }}>
        <h1>Your listing is ready</h1>
        <span style={{ fontSize: 26 }}>×</span>
      </div>
      <div className={styles.row} style={{ gap: 18, margin: '14px 0 18px' }}>
        <Placeholder style={{ width: 132, height: 88, flex: 'none' }} />
        <div>
          <h2>Guided cheese dairy tour at CampoSpain</h2>
          <s>Cartagena · Nov 30, 11 am · 2 h 30 min · €17 / person</s>
          <br />
          <u>View full listing</u>
        </div>
      </div>

      <div>This wasn't in your answers, AI suggests it <s>· remove what doesn't fit</s></div>
      <div className={styles.row} style={{ gap: 8, margin: '8px 0 18px', flexWrap: 'wrap' }}>
        <span className={`${styles.pill} ${styles.dark}`}>Closed-toe shoes ×</span>
        <span className={`${styles.pill} ${styles.dark}`}>Bring water ×</span>
        <span className={`${styles.pill} ${styles.dark}`}>In Spanish ×</span>
        <span className={styles.pill}>Free cancellation 48 h</span>
      </div>

      <div>Shall we change anything? <s>· optional</s></div>
      <div className={styles.row} style={{ gap: 8, margin: '8px 0 10px' }}>
        <span className={styles.pill}>Shorter title</span>
        <span className={`${styles.pill} ${styles.dark}`}>Warmer tone</span>
        <span className={styles.pill}>Different cover</span>
      </div>

      <div style={{ borderLeft: '3px solid #000', paddingLeft: 14, margin: '12px 0 16px' }}>
        <s>It would read</s>
        <br />
        “Come meet our goats and make cheese with us.” <u>Use</u> · <u>Undo</u>
      </div>
      <div className={styles.field} style={{ color: '#666' }}>Or tell me in your own words...</div>

      <div className={styles.row} style={{ justifyContent: 'flex-end', gap: 12, position: 'absolute', right: 38, bottom: 28 }}>
        <span className={styles.btn}>Save draft</span>
        <span className={`${styles.btn} ${styles.dark}`}>Publish</span>
      </div>
    </div>
  </div>
);
