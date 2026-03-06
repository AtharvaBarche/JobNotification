import { Button, Badge } from '../design-system/components';
import { getScoreTier } from '../lib/matchScore';
import { StatusSelect } from './StatusSelect';
import styles from './JobModal.module.css';

export function JobModal({ job, onClose, onSave, saved, status = 'Not Applied', onStatusChange }) {
  if (!job) return null;
  const tier = getScoreTier(job.matchScore);

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 id="modal-title" className={styles.title}>{job.title}</h2>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <p className={styles.company}>{job.company}</p>
        <p className={styles.meta}>
          {job.location} · {job.mode} · {job.experience} · {job.salaryRange}
        </p>
        <Badge scoreTier={tier}>{job.matchScore}% match</Badge>
        <Badge status={null}>{job.source}</Badge>
        {onStatusChange && (
          <div className={styles.statusRow}>
            <span className={styles.statusLabel}>Status:</span>
            <StatusSelect value={status} onChange={onStatusChange} />
          </div>
        )}
        <div className={styles.skills}>
          <strong>Skills:</strong>{' '}
          {Array.isArray(job.skills) ? job.skills.join(', ') : ''}
        </div>
        <p className={styles.description}>{job.description}</p>
        <div className={styles.actions}>
          <Button variant="secondary" onClick={onSave}>{saved ? 'Unsave' : 'Save'}</Button>
          <Button variant="primary" onClick={() => window.open(job.applyUrl, '_blank', 'noopener,noreferrer')}>
            Apply
          </Button>
          <Button variant="secondary" onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
}
