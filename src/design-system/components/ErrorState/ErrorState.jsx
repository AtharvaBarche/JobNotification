import styles from './ErrorState.module.css';

/**
 * Error state: clearly explain what went wrong and how to fix it.
 * Tone: helpful, never blame the user.
 */
export function ErrorState({ title = 'Something went wrong', message, action }) {
  return (
    <div className={styles.wrapper} role="alert">
      <h3 className={styles.title}>{title}</h3>
      {message && <p className={styles.message}>{message}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
