import styles from './Placeholder.module.css';

export function Placeholder({ title, subtext = 'This section will be built in the next step.' }) {
  return (
    <div className={styles.page}>
      <h1 className={styles.headline}>{title}</h1>
      <p className={styles.subtext}>{subtext}</p>
    </div>
  );
}
