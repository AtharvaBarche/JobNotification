import styles from './ContextHeader.module.css';

export function ContextHeader({ headline, subtext }) {
  return (
    <div className={styles.header}>
      <h1 className={styles.headline}>{headline}</h1>
      {subtext && <p className={styles.subtext}>{subtext}</p>}
    </div>
  );
}
