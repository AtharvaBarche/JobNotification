import { useToast } from '../context/ToastContext';
import styles from './Toast.module.css';

export function Toast() {
  const { message } = useToast();
  if (!message) return null;
  return (
    <div className={styles.toast} role="status" aria-live="polite">
      {message}
    </div>
  );
}
