import styles from './JobRow.module.css';

export function JobRow({
  title,
  meta,
  stats,
  actions,
  selected,
  onSelect,
  onClick,
}) {
  return (
    <div
      className={styles.row}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {onSelect != null && (
        <div className={styles.checkbox} onClick={(e) => e.stopPropagation()}>
          <input
            type="checkbox"
            checked={selected}
            onChange={(e) => onSelect(e.target.checked)}
            aria-label="Select job"
          />
        </div>
      )}
      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>
        {meta && <p className={styles.meta}>{meta}</p>}
        {stats && <div className={styles.stats}>{stats}</div>}
      </div>
      {actions && <div className={styles.actions} onClick={(e) => e.stopPropagation()}>{actions}</div>}
    </div>
  );
}
