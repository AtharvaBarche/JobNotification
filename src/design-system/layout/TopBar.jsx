import { Badge } from '../components';
import styles from './TopBar.module.css';

export function TopBar({ step = 1, totalSteps = 3, status = 'In Progress' }) {
  return (
    <header className={styles.topBar}>
      <div className={styles.left}>Job Notification App</div>
      <div className={styles.center}>
        Step {step} / {totalSteps}
      </div>
      <div className={styles.right}>
        <Badge status={status}>{status}</Badge>
      </div>
    </header>
  );
}
