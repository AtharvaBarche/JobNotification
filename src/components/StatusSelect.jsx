import styles from './StatusSelect.module.css';

const OPTIONS = ['Not Applied', 'Applied', 'Rejected', 'Selected'];

export function StatusSelect({ value = 'Not Applied', onChange }) {
  return (
    <select
      className={styles.select}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Job application status"
    >
      {OPTIONS.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
}
