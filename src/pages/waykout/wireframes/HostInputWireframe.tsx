import { Placeholder } from './Placeholder';
import styles from './Wireframes.module.css';

export const HostInputWireframe = () => (
  <div className={styles.wf}>
    <div className={styles.frame} style={{ inset: '14px 40px' }}>
      <div className={styles.head}>
        <span><i />Planibú</span>
        <s>Publish experience</s>
      </div>
      <div style={{ padding: '24px 44px' }}>
        <h1>Tell us the essentials</h1>
        <s style={{ fontSize: 20 }}>Four questions and five photos. We'll take care of the rest.</s>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 430px', gap: 52, marginTop: 22 }}>
          <div>
            <div className={styles.q}>
              <div className={styles.l}>1. What do you offer?</div>
              <div className={styles.field}>We show you our cheese dairy: meet the goats and make cheese together</div>
            </div>
            <div className={styles.q}>
              <div className={styles.l}>2. Where and when?</div>
              <div className={styles.field}>Poblado Tallante, Cartagena. November 30 at 11 am</div>
            </div>
            <div className={styles.q}>
              <div className={styles.l}>3. How long does it last and how much does it cost?</div>
              <div className={styles.field}>2 and a half hours, €17 per person</div>
            </div>
            <div className={`${styles.row} ${styles.l}`} style={{ justifyContent: 'space-between' }}>
              <span>4. What's included?</span>
              <span className={`${styles.pill} ${styles.dark}`}>Listening...</span>
            </div>
            <div className={styles.field} style={{ borderWidth: 3 }}>Gown, cap and shoe covers, and the cheese workshop|</div>
          </div>
          <div>
            <div className={styles.l}>Your photos <s>· 5 of 5</s></div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Placeholder className={styles.ph104} />
              <Placeholder className={styles.ph104} />
              <Placeholder className={styles.ph104} />
              <Placeholder className={styles.ph104} />
              <Placeholder className={styles.ph104} style={{ gridColumn: 'span 2' }} />
            </div>
            <s style={{ display: 'block', marginTop: 12 }}>Order doesn't matter. AI picks the cover.</s>
            <div className={`${styles.btn} ${styles.dark}`} style={{ display: 'block', textAlign: 'center', marginTop: 18, fontSize: 22 }}>
              Create my listing
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
