import styles from './PrimaryWorkspace.module.css';

export function PrimaryWorkspace({ children }) {
  return <main className={styles.workspace}>{children}</main>;
}
