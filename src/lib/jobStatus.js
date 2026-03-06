const STATUS_KEY = 'jobTrackerStatus';
const UPDATES_KEY = 'jobTrackerStatusUpdates';
const DEFAULT_STATUS = 'Not Applied';

export function getStatus(jobId) {
  try {
    const raw = localStorage.getItem(STATUS_KEY);
    if (!raw) return DEFAULT_STATUS;
    const obj = JSON.parse(raw);
    return obj[jobId] ?? DEFAULT_STATUS;
  } catch {
    return DEFAULT_STATUS;
  }
}

export function getAllStatuses() {
  try {
    const raw = localStorage.getItem(STATUS_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function setStatus(jobId, status, meta = {}) {
  try {
    const raw = localStorage.getItem(STATUS_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    obj[jobId] = status;
    localStorage.setItem(STATUS_KEY, JSON.stringify(obj));

    const updatesRaw = localStorage.getItem(UPDATES_KEY);
    const updates = updatesRaw ? JSON.parse(updatesRaw) : [];
    updates.unshift({
      jobId,
      title: meta.title ?? '',
      company: meta.company ?? '',
      status,
      date: new Date().toISOString(),
    });
    localStorage.setItem(UPDATES_KEY, JSON.stringify(updates.slice(0, 50)));
  } catch {
    // no-op
  }
}

export function getStatusUpdates() {
  try {
    const raw = localStorage.getItem(UPDATES_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
