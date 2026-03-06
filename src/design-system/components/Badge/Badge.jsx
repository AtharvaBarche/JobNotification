import styles from './Badge.module.css';

const statusMap = {
  'Not Started': 'neutral',
  'In Progress': 'inProgress',
  Shipped: 'shipped',
  'Not Applied': 'neutral',
  Applied: 'statusApplied',
  Rejected: 'statusRejected',
  Selected: 'statusSelected',
};

export function Badge({ children, status, scoreTier }) {
  const variant = scoreTier || (status ? statusMap[status] || 'neutral' : 'neutral');
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>
      {children}
    </span>
  );
}
