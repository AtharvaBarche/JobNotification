const STORAGE_KEY = 'jobTrackerSavedIds';

export function getSavedJobIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveJobId(id) {
  const ids = getSavedJobIds();
  if (ids.includes(id)) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids, id]));
}

export function unsaveJobId(id) {
  const ids = getSavedJobIds().filter((x) => x !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

export function isSaved(id) {
  return getSavedJobIds().includes(id);
}
