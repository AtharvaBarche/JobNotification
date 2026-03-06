import styles from './EmptyState.module.css';

/**
 * Empty state: short message + single suggested next action.
 * Never leave blank screens.
 */
export function EmptyState({ message, action }) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.message}>{message}</p>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
