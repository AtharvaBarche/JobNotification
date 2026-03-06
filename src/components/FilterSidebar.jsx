import { useState } from 'react';
import styles from './FilterSidebar.module.css';

export function FilterSidebar({
  searchPlaceholder = 'Search by Title/Ref Code/Job ID',
  searchValue = '',
  onSearchChange,
  sections = [],
}) {
  return (
    <div className={styles.sidebar}>
      <h2 className={styles.filtersHeading}>
        <span className={styles.filtersIcon}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </span>
        Filters
      </h2>
      <div className={styles.searchWrap}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(e) => onSearchChange?.(e.target.value)}
        />
        <span className={styles.searchIcon}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
      </div>
      {sections.map((section) => (
        <CollapsibleSection key={section.id} {...section} />
      ))}
    </div>
  );
}

function CollapsibleSection({ id, title, openDefault = true, children }) {
  const [open, setOpen] = useState(openDefault);
  return (
    <div className={styles.section}>
      <button
        type="button"
        className={styles.sectionHeader}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className={`${styles.chevron} ${open ? styles.chevronUp : ''}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 15l-6-6-6 6" />
          </svg>
        </span>
      </button>
      {open && <div className={styles.sectionBody}>{children}</div>}
    </div>
  );
}

export { CollapsibleSection };
