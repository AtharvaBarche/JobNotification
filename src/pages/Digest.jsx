import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Card, Button, Badge, EmptyState } from '../design-system/components';
import { jobs } from '../data/jobs';
import { loadPreferences } from '../lib/preferences';
import { computeMatchScore, getScoreTier } from '../lib/matchScore';
import { getDigest, setDigest, generateDigestJobs } from '../lib/digest';
import { getStatusUpdates } from '../lib/jobStatus';
import { ManageLayout } from '../components/ManageLayout';
import { JobRow } from '../components/JobRow';
import styles from './Digest.module.css';

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function digestToPlainText(digestJobs, dateStr) {
  const lines = [
    'Top 10 Jobs For You — 9AM Digest',
    dateStr,
    '',
    ...digestJobs.map((j, i) => {
      return [
        `${i + 1}. ${j.title} at ${j.company}`,
        `   ${j.location} · ${j.experience} · ${j.matchScore}% match`,
        `   ${j.applyUrl}`,
        '',
      ].join('\n');
    }),
    'This digest was generated based on your preferences.',
  ];
  return lines.join('\n');
}

export function Digest() {
  const prefs = loadPreferences();
  const hasPrefs = Boolean(
    (prefs.roleKeywords && prefs.roleKeywords.trim()) ||
    (prefs.preferredLocations && prefs.preferredLocations.length) ||
    (prefs.preferredMode && prefs.preferredMode.length) ||
    (prefs.experienceLevel) ||
    (prefs.skills && prefs.skills.trim())
  );

  const existingDigest = getDigest(new Date());
  const [digestJobs, setDigestJobs] = useState(existingDigest);
  const dateStr = formatDate(new Date());
  const statusUpdates = getStatusUpdates();

  const jobsWithScore = useMemo(() => {
    return jobs.map((j) => ({
      ...j,
      matchScore: computeMatchScore(j, prefs),
    }));
  }, [prefs.roleKeywords, prefs.preferredLocations, prefs.preferredMode, prefs.experienceLevel, prefs.skills]);

  const handleGenerate = () => {
    const existing = getDigest(new Date());
    if (existing !== null && existing.length > 0) {
      setDigestJobs(existing);
      return;
    }
    const top10 = generateDigestJobs(jobsWithScore);
    setDigest(new Date(), top10);
    setDigestJobs(top10);
  };

  const handleCopy = async () => {
    if (!digestJobs || digestJobs.length === 0) return;
    const text = digestToPlainText(digestJobs, dateStr);
    await navigator.clipboard.writeText(text);
  };

  const handleEmailDraft = () => {
    if (!digestJobs || digestJobs.length === 0) return;
    const body = encodeURIComponent(digestToPlainText(digestJobs, dateStr));
    const subject = encodeURIComponent('My 9AM Job Digest');
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  if (!hasPrefs) {
    return (
      <ManageLayout title="Digest" primaryActionLabel="Post Jobs" primaryActionHref="/post-jobs">
        <EmptyState
          message="Set preferences to generate a personalized digest."
          action={
            <Link to="/settings">
              <Button variant="primary">Go to Settings</Button>
            </Link>
          }
        />
      </ManageLayout>
    );
  }

  const sidebar = (
    <div className={styles.sidebar}>
      <h2 className={styles.sidebarTitle}>Digest options</h2>
      <p className={styles.sidebarNote}>Your daily top 10 jobs by match score. Generate once per day.</p>
      <Button variant="primary" onClick={handleGenerate} className={styles.generateBtn}>
        Generate Today&apos;s 9AM Digest
      </Button>
    </div>
  );

  const tabs = (
    <div className={styles.tabList}>
      <button type="button" className={`${styles.tab} ${styles.tabActive}`}>
        Today&apos;s Digest {digestJobs?.length ?? 0}
      </button>
    </div>
  );

  const toolbar = digestJobs && digestJobs.length > 0 ? (
    <>
      <button type="button" className={styles.toolbarBtn} onClick={handleCopy}>
        Copy to clipboard
      </button>
      <button type="button" className={styles.toolbarBtn} onClick={handleEmailDraft}>
        Create email draft
      </button>
    </>
  ) : null;

  const content =
    !digestJobs || digestJobs.length === 0 ? (
      <EmptyState message="No digest yet. Click Generate in the sidebar to create today's digest." />
    ) : (
      <div className={styles.digestContent}>
        <div className={styles.digestHeader}>
          <h2 className={styles.digestTitle}>Top 10 Jobs For You — 9AM Digest</h2>
          <p className={styles.digestSubtext}>{dateStr}</p>
        </div>
        <div className={styles.jobList}>
          {digestJobs.map((job) => (
            <JobRow
              key={job.id}
              title={job.title}
              meta={`${job.location} · ${job.company} · ${job.experience}`}
              stats={
                <>
                  <span>{job.matchScore}% match</span>
                  <span className={styles.badgeWrap}>
                    <Badge scoreTier={getScoreTier(job.matchScore)}>{job.matchScore}%</Badge>
                  </span>
                </>
              }
              actions={
                <Button variant="primary" onClick={() => window.open(job.applyUrl, '_blank')}>
                  Apply
                </Button>
              }
            />
          ))}
        </div>
        <p className={styles.footer}>This digest was generated based on your preferences.</p>
        {statusUpdates.length > 0 && (
          <Card className={styles.updatesCard}>
            <h3 className={styles.updatesTitle}>Recent Status Updates</h3>
            <ul className={styles.updatesList}>
              {statusUpdates.slice(0, 10).map((u, i) => (
                <li key={`${u.jobId}-${u.date}-${i}`} className={styles.updateItem}>
                  <span className={styles.updateJob}>{u.title} — {u.company}</span>
                  <Badge status={u.status}>{u.status}</Badge>
                  <span className={styles.updateDate}>{new Date(u.date).toLocaleDateString()}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    );

  return (
    <ManageLayout
      title="Digest"
      primaryActionLabel="Post Jobs"
      primaryActionHref="/post-jobs"
      sidebar={sidebar}
      tabs={tabs}
      toolbar={toolbar}
    >
      {content}
    </ManageLayout>
  );
}
