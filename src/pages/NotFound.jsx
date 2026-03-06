import styles from './Placeholder.module.css';

export function NotFound() {
  return (
    <div className={styles.page}>
      <h1 className={styles.headline}>Page Not Found</h1>
      <p className={styles.subtext}>
        The page you are looking for does not exist.
      </p>
    </div>
  );
}
