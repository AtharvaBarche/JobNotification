import styles from './ProofFooter.module.css';

const defaultItems = [
  { id: 'ui', label: 'UI Built', checked: false },
  { id: 'logic', label: 'Logic Working', checked: false },
  { id: 'test', label: 'Test Passed', checked: false },
  { id: 'deployed', label: 'Deployed', checked: false },
];

export function ProofFooter({ items = defaultItems }) {
  return (
    <footer className={styles.footer}>
      <ul className={styles.list} role="list">
        {items.map(({ id, label, checked }) => (
          <li key={id} className={styles.item}>
            <span className={styles.checkbox} aria-hidden>
              {checked ? '☑' : '☐'}
            </span>
            <span className={checked ? styles.checked : undefined}>{label}</span>
          </li>
        ))}
      </ul>
    </footer>
  );
}
