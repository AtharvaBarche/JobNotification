import styles from './SecondaryPanel.module.css';

export function SecondaryPanel({ children }) {
  return <aside className={styles.panel}>{children}</aside>;
}
