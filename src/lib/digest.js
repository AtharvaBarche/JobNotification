function getDigestKey(date) {
  const d = date instanceof Date ? date : new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `jobTrackerDigest_${y}-${m}-${day}`;
}

export function getDigest(date = new Date()) {
  try {
    const key = getDigestKey(date);
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setDigest(date, jobs) {
  const key = getDigestKey(date);
  localStorage.setItem(key, JSON.stringify(jobs));
}

export function getTodayKey() {
  return getDigestKey(new Date());
}

/**
 * Returns top 10 jobs sorted by matchScore descending, then postedDaysAgo ascending.
 */
export function generateDigestJobs(jobsWithScore) {
  const sorted = [...jobsWithScore].sort((a, b) => {
    if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
    return (a.postedDaysAgo ?? 99) - (b.postedDaysAgo ?? 99);
  });
  return sorted.slice(0, 10);
}
