import { useMemo, useState, useCallback } from 'react';
import { Button, Badge, EmptyState } from '../design-system/components';
import { jobs } from '../data/jobs';
import { loadPreferences } from '../lib/preferences';
import { computeMatchScore, getScoreTier } from '../lib/matchScore';
import { getSavedJobIds, saveJobId, unsaveJobId, isSaved } from '../lib/savedJobs';
import { getAllStatuses, setStatus } from '../lib/jobStatus';
import { useToast } from '../context/ToastContext';
import { JobModal } from '../components/JobModal';
import { StatusSelect } from '../components/StatusSelect';
import { ManageLayout } from '../components/ManageLayout';
import { FilterSidebar } from '../components/FilterSidebar';
import { JobRow } from '../components/JobRow';
import styles from './Dashboard.module.css';

const LOCATIONS = [...new Set(jobs.map((j) => j.location))].sort();
const MODES = ['Remote', 'Hybrid', 'Onsite'];
const STATUS_OPTIONS = ['Not Applied', 'Applied', 'Rejected', 'Selected'];
const SORT_OPTIONS = [
  { value: 'latest', label: 'Posted date' },
  { value: 'match', label: 'Match score' },
  { value: 'salary', label: 'Salary' },
];

function parseSalary(s) {
  const match = (s || '').match(/(\d+)/g);
  if (!match || match.length === 0) return 0;
  return Math.max(...match.map(Number));
}

export function Dashboard() {
  const prefs = loadPreferences();
  const [keyword, setKeyword] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [modeFilter, setModeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('latest');
  const [onlyAboveThreshold, setOnlyAboveThreshold] = useState(false);
  const [modalJob, setModalJob] = useState(null);
  const [savedIds, setSavedIds] = useState(getSavedJobIds);
  const [statuses, setStatuses] = useState(getAllStatuses);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [activeTab, setActiveTab] = useState('all');
  const [pageSize] = useState(20);
  const [page, setPage] = useState(1);
  const { showToast } = useToast();

  const jobsWithScore = useMemo(() => {
    return jobs.map((job) => ({
      ...job,
      matchScore: computeMatchScore(job, prefs),
    }));
  }, [prefs.roleKeywords, prefs.preferredLocations, prefs.preferredMode, prefs.experienceLevel, prefs.skills]);

  const filteredAndSorted = useMemo(() => {
    let list = jobsWithScore;
    if (keyword.trim()) {
      const k = keyword.trim().toLowerCase();
      list = list.filter(
        (j) =>
          (j.title || '').toLowerCase().includes(k) ||
          (j.company || '').toLowerCase().includes(k)
      );
    }
    if (locationFilter) list = list.filter((j) => j.location === locationFilter);
    if (modeFilter) list = list.filter((j) => j.mode === modeFilter);
    if (statusFilter) list = list.filter((j) => (statuses[j.id] || 'Not Applied') === statusFilter);
    if (onlyAboveThreshold) {
      const min = prefs.minMatchScore ?? 40;
      list = list.filter((j) => j.matchScore >= min);
    }
    if (sortBy === 'latest') {
      list = [...list].sort((a, b) => (a.postedDaysAgo ?? 99) - (b.postedDaysAgo ?? 99));
    } else if (sortBy === 'match') {
      list = [...list].sort((a, b) => b.matchScore - a.matchScore);
    } else if (sortBy === 'salary') {
      list = [...list].sort((a, b) => parseSalary(b.salaryRange) - parseSalary(a.salaryRange));
    }
    return list;
  }, [jobsWithScore, keyword, locationFilter, modeFilter, statusFilter, sortBy, onlyAboveThreshold, statuses, prefs.minMatchScore]);

  const statusCounts = useMemo(() => {
    const counts = { 'Not Applied': 0, Applied: 0, Rejected: 0, Selected: 0 };
    jobsWithScore.forEach((j) => {
      const s = statuses[j.id] || 'Not Applied';
      if (counts[s] !== undefined) counts[s]++;
    });
    return counts;
  }, [jobsWithScore, statuses]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredAndSorted.slice(start, start + pageSize);
  }, [filteredAndSorted, page, pageSize]);
  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / pageSize));

  const toggleSave = useCallback((id) => {
    if (isSaved(id)) unsaveJobId(id);
    else saveJobId(id);
    setSavedIds(getSavedJobIds());
  }, []);

  const handleStatusChange = useCallback((job, newStatus) => {
    setStatus(job.id, newStatus, { title: job.title, company: job.company });
    setStatuses(getAllStatuses());
    showToast(`Status updated: ${newStatus}`);
  }, [showToast]);

  const toggleSelectAll = () => {
    if (selectedIds.size === paginated.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(paginated.map((j) => j.id)));
  };

  const sidebar = (
    <FilterSidebar
      searchPlaceholder="Search by Title/Ref Code/Job ID"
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
        {
          id: 'location',
          title: 'Location',
          openDefault: true,
          children: (
            <div className={styles.filterChecks}>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="">All locations</option>
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
              <select
                value={modeFilter}
                onChange={(e) => setModeFilter(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="">All modes</option>
                {MODES.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <label className={styles.checkItem}>
                <input
                  type="checkbox"
                  checked={onlyAboveThreshold}
                  onChange={(e) => setOnlyAboveThreshold(e.target.checked)}
                />
                <span>Above my match threshold</span>
              </label>
            </div>
          ),
        },
      ]}
    />
  );

  const tabs = (
    <div className={styles.tabList}>
      <button
        type="button"
        className={`${styles.tab} ${activeTab === 'all' ? styles.tabActive : ''}`}
        onClick={() => setActiveTab('all')}
      >
        All Jobs {filteredAndSorted.length}
      </button>
      <button
        type="button"
        className={`${styles.tab} ${activeTab === 'drafts' ? styles.tabActive : ''}`}
        onClick={() => setActiveTab('drafts')}
      >
        Drafts
      </button>
    </div>
  );

  const toolbar = (
    <>
      <label className={styles.toolbarCheck}>
        <input
          type="checkbox"
          checked={paginated.length > 0 && selectedIds.size === paginated.length}
          onChange={toggleSelectAll}
        />
        Select All
      </label>
      <span className={styles.toolbarDivider} />
      <button type="button" className={styles.toolbarBtn}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
        </svg>
        Refresh
      </button>
      <span className={styles.toolbarDivider} />
      <div className={styles.toolbarRight}>
        <span className={styles.showLabel}>Show</span>
        <select className={styles.showSelect} value={pageSize} readOnly>
          <option value={20}>20</option>
        </select>
        <span className={styles.pageInfo}>
          Page {page} of {totalPages}
        </span>
        <div className={styles.pagination}>
          <button type="button" onClick={() => setPage(1)} disabled={page <= 1} aria-label="First page">&laquo;</button>
          <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1} aria-label="Previous">&lsaquo;</button>
          <button type="button" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page >= totalPages} aria-label="Next">&rsaquo;</button>
          <button type="button" onClick={() => setPage(totalPages)} disabled={page >= totalPages} aria-label="Last page">&raquo;</button>
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className={styles.sortSelect}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>Sort by: {o.label}</option>
          ))}
        </select>
      </div>
    </>
  );

  const content =
    activeTab === 'drafts' ? (
      <EmptyState message="No drafts. Start by saving jobs to revisit later." />
    ) : filteredAndSorted.length === 0 ? (
      <EmptyState message="No roles match your criteria. Adjust filters or lower threshold." />
    ) : (
      <div className={styles.jobList}>
        {paginated.map((job) => (
          <JobRow
            key={job.id}
            title={job.title}
            meta={`${job.location} · ${job.company} · ${job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo} days ago`}`}
            stats={
              <>
                <span>{job.matchScore}% match</span>
                <span className={styles.badgeNew}>
                  <Badge scoreTier={getScoreTier(job.matchScore)}>{job.matchScore}%</Badge>
                </span>
                <span>{statuses[job.id] || 'Not Applied'}</span>
              </>
            }
            selected={selectedIds.has(job.id)}
            onSelect={(checked) => {
              if (checked) setSelectedIds((s) => new Set([...s, job.id]));
              else setSelectedIds((s) => { const n = new Set(s); n.delete(job.id); return n; });
            }}
            onClick={() => setModalJob(job)}
            actions={
              <>
                <Button variant="secondary" onClick={(e) => { e.stopPropagation(); setModalJob(job); }}>View</Button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); toggleSave(job.id); }}
                  className={styles.iconBtn}
                  title={savedIds.includes(job.id) ? 'Unsave' : 'Save'}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); window.open(job.applyUrl, '_blank'); }}
                  className={styles.iconBtn}
                  title="Apply"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                </button>
                <button type="button" className={styles.iconBtn} title="More options">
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
        title="Find Jobs"
        primaryActionLabel="Post Jobs"
        primaryActionHref="/post-jobs"
        sidebar={sidebar}
        tabs={tabs}
        toolbar={activeTab === 'all' ? toolbar : null}
      >
        {content}
      </ManageLayout>
      {modalJob && (
        <JobModal
          job={modalJob}
          onClose={() => setModalJob(null)}
          onSave={() => toggleSave(modalJob.id)}
          saved={savedIds.includes(modalJob.id)}
          status={statuses[modalJob.id] || 'Not Applied'}
          onStatusChange={(newStatus) => handleStatusChange(modalJob, newStatus)}
        />
      )}
    </>
  );
}
