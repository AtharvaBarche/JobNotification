import { Link } from 'react-router-dom';
import styles from './ManageLayout.module.css';

export function ManageLayout({
  title,
  primaryActionLabel = 'Post Jobs',
  primaryActionHref = '/post-jobs',
  showSettingsIcon = true,
  sidebar,
  children,
  tabs,
  toolbar,
}) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>{title}</h1>
        <div className={styles.headerActions}>
          <Link to={primaryActionHref} className={styles.primaryBtn}>
            {primaryActionLabel}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </Link>
          {showSettingsIcon && (
            <Link to="/settings" className={styles.gearBtn} aria-label="Settings">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            </Link>
          )}
        </div>
      </header>

      <div className={styles.body}>
        {sidebar && (
          <aside className={styles.sidebar}>
            {sidebar}
          </aside>
        )}
        <div className={styles.main}>
          {tabs && <div className={styles.tabs}>{tabs}</div>}
          {toolbar && <div className={styles.toolbar}>{toolbar}</div>}
          <div className={styles.content}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
