import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Button, Badge, EmptyState } from '../design-system/components';
import { jobs } from '../data/jobs';
import { getSavedJobIds, unsaveJobId } from '../lib/savedJobs';
import { computeMatchScore, getScoreTier } from '../lib/matchScore';
import { loadPreferences } from '../lib/preferences';
import { getAllStatuses, setStatus } from '../lib/jobStatus';
import { useToast } from '../context/ToastContext';
import { JobModal } from '../components/JobModal';
import { ManageLayout } from '../components/ManageLayout';
import { FilterSidebar } from '../components/FilterSidebar';
import { JobRow } from '../components/JobRow';
import styles from './Saved.module.css';

const STATUS_OPTIONS = ['Not Applied', 'Applied', 'Rejected', 'Selected'];

export function Saved() {
  const [savedIds, setSavedIds] = useState(getSavedJobIds);
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [modalJob, setModalJob] = useState(null);
  const [page, setPage] = useState(1);
  const pageSize = 20;
  const prefs = loadPreferences();
  const { showToast } = useToast();

  const savedJobs = useMemo(() => {
    return jobs
      .filter((j) => savedIds.includes(j.id))
      .map((job) => ({ ...job, matchScore: computeMatchScore(job, prefs) }));
  }, [savedIds, prefs.roleKeywords, prefs.preferredLocations, prefs.preferredMode, prefs.experienceLevel, prefs.skills]);

  const statuses = getAllStatuses();

  const filtered = useMemo(() => {
    let list = savedJobs;
    if (keyword.trim()) {
      const k = keyword.trim().toLowerCase();
      list = list.filter(
        (j) =>
          (j.title || '').toLowerCase().includes(k) ||
          (j.company || '').toLowerCase().includes(k)
      );
    }
    if (statusFilter) {
      list = list.filter((j) => (statuses[j.id] || 'Not Applied') === statusFilter);
    }
    return list;
  }, [savedJobs, keyword, statusFilter, statuses]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  const statusCounts = useMemo(() => {
    const counts = { 'Not Applied': 0, Applied: 0, Rejected: 0, Selected: 0 };
    savedJobs.forEach((j) => {
      const s = statuses[j.id] || 'Not Applied';
      if (counts[s] !== undefined) counts[s]++;
    });
    return counts;
  }, [savedJobs, statuses]);

  const remove = (id) => {
    unsaveJobId(id);
    setSavedIds(getSavedJobIds());
    if (modalJob?.id === id) setModalJob(null);
  };

  const handleStatusChange = (job, newStatus) => {
    setStatus(job.id, newStatus, { title: job.title, company: job.company });
    setSavedIds(getSavedJobIds());
    showToast(`Status updated: ${newStatus}`);
  };

  const sidebar = (
    <FilterSidebar
      searchPlaceholder="Search by title or company"
      searchValue={keyword}
      onSearchChange={setKeyword}
      sections={[
        {
          id: 'status',
          title: 'Job status',
          openDefault: true,
          children: (
            <div className={styles.filterChecks}>
              {STATUS_OPTIONS.map((opt) => (
                <label key={opt} className={styles.checkItem}>
                  <input
                    type="checkbox"
                    checked={statusFilter === opt}
                    onChange={() => setStatusFilter(statusFilter === opt ? '' : opt)}
                  />
                  <span>{opt}</span>
                  <span className={styles.count}>{statusCounts[opt] ?? 0}</span>
                </label>
              ))}
            </div>
          ),
        },
      ]}
    />
  );

  const tabs = (
    <div className={styles.tabList}>
      <button type="button" className={`${styles.tab} ${styles.tabActive}`}>
        Saved Jobs {filtered.length}
      </button>
    </div>
  );

  const toolbar = (
    <>
      <span className={styles.pageInfo}>
        Page {page} of {totalPages}
      </span>
      <div className={styles.pagination}>
        <button type="button" onClick={() => setPage(1)} disabled={page <= 1} aria-label="First">&laquo;</button>
        <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1} aria-label="Prev">&lsaquo;</button>
        <button type="button" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page >= totalPages} aria-label="Next">&rsaquo;</button>
        <button type="button" onClick={() => setPage(totalPages)} disabled={page >= totalPages} aria-label="Last">&raquo;</button>
      </div>
    </>
  );

  const content =
    savedJobs.length === 0 ? (
      <EmptyState
        message="You have not saved any jobs yet. Go to Find Jobs to browse and save."
        action={
          <Link to="/dashboard">
            <Button variant="primary">Find Jobs</Button>
          </Link>
        }
      />
    ) : filtered.length === 0 ? (
      <EmptyState message="No saved jobs match your filters." />
    ) : (
      <div className={styles.jobList}>
        {paginated.map((job) => (
          <JobRow
            key={job.id}
            title={job.title}
            meta={`${job.location} · ${job.company} · ${job.salaryRange}`}
            stats={
              <>
                <span>{job.matchScore}% match</span>
                <span className={styles.badgeWrap}>
                  <Badge scoreTier={getScoreTier(job.matchScore)}>{job.matchScore}%</Badge>
                </span>
                <span>{statuses[job.id] || 'Not Applied'}</span>
              </>
            }
            onClick={() => setModalJob(job)}
            actions={
              <>
                <Button variant="secondary" onClick={(e) => { e.stopPropagation(); setModalJob(job); }}>View</Button>
                <Button variant="secondary" onClick={(e) => { e.stopPropagation(); remove(job.id); }}>Remove</Button>
                <Button variant="primary" onClick={(e) => { e.stopPropagation(); window.open(job.applyUrl, '_blank'); }}>Apply</Button>
                <button type="button" className={styles.iconBtn} title="More">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" />
                  </svg>
                </button>
              </>
            }
          />
        ))}
      </div>
    );

  return (
    <>
      <ManageLayout
        title="Saved"
        primaryActionLabel="Post Jobs"
        primaryActionHref="/post-jobs"
        sidebar={sidebar}
        tabs={tabs}
        toolbar={filtered.length > 0 ? toolbar : null}
      >
        {content}
      </ManageLayout>
      {modalJob && (
        <JobModal
          job={modalJob}
          onClose={() => setModalJob(null)}
          onSave={() => remove(modalJob.id)}
          saved
          status={statuses[modalJob.id] || 'Not Applied'}
          onStatusChange={(newStatus) => handleStatusChange(modalJob, newStatus)}
        />
      )}
    </>
  );
}
