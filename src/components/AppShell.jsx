import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Toast } from './Toast';
import { ThemeToggle } from './ThemeToggle';
import styles from './AppShell.module.css';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/dashboard', label: 'Find Jobs' },
  { path: '/saved', label: 'Saved' },
  { path: '/digest', label: 'Digest' },
  { path: '/post-jobs', label: 'Post Jobs' },
  { path: '/settings', label: 'Settings' },
];

const MOBILE_BREAKPOINT = 768;

export function AppShell({ children }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) setMenuOpen(false);
    };
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname === path;

  return (
    <div className={styles.app}>
      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoIcon}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="16" fill="#2563EB" />
                <path d="M10 22 C10 16 14 10 16 10 C18 10 22 16 22 22" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                <circle cx="16" cy="10" r="3" fill="white" />
              </svg>
            </span>
            <span className={styles.logoText}>JobNest</span>
          </Link>

          <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
            {NAV_LINKS.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`${styles.navLink} ${isActive(path) ? styles.navLinkActive : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className={styles.headerActions}>
            <ThemeToggle />
            <Link to="/settings" className={styles.loginLink}>Login / Register</Link>
            <Link to="/post-jobs" className={styles.postJobBtn}>
              POST JOB
            </Link>
            <button
              type="button"
              className={styles.hamburger}
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
            >
              <span className={`${styles.hamburgerLine} ${menuOpen ? styles.open : ''}`} />
              <span className={`${styles.hamburgerLine} ${menuOpen ? styles.open : ''}`} />
              <span className={`${styles.hamburgerLine} ${menuOpen ? styles.open : ''}`} />
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>{children}</main>
      <Toast />
    </div>
  );
}
