const STORAGE_KEY = 'jobTrackerTestStatus';

const DEFAULT_ITEMS = {
  'preferences-persist': false,
  'match-score': false,
  'show-matches-toggle': false,
  'save-persist': false,
  'apply-new-tab': false,
  'status-persist': false,
  'status-filter': false,
  'digest-top10': false,
  'digest-persist': false,
  'no-console-errors': false,
};

export function getTestStatus() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_ITEMS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_ITEMS, ...parsed };
  } catch {
    return { ...DEFAULT_ITEMS };
  }
}

export function setTestStatus(id, checked) {
  try {
    const current = getTestStatus();
    current[id] = !!checked;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // no-op
  }
}

export function resetTestStatus() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ITEMS));
  } catch {
    // no-op
  }
}

export function allTestsPassed() {
  const status = getTestStatus();
  return Object.keys(DEFAULT_ITEMS).every((id) => status[id] === true);
}

export const TEST_ITEMS = [
  { id: 'preferences-persist', label: 'Preferences persist after refresh', tooltip: 'Set preferences in Settings, refresh the page, and confirm they are still there.' },
  { id: 'match-score', label: 'Match score calculates correctly', tooltip: 'Set role keywords and skills in Settings, then check job cards on Dashboard show expected match %.' },
  { id: 'show-matches-toggle', label: '"Show only matches" toggle works', tooltip: 'Enable "Show only jobs above my threshold" on Dashboard and confirm only jobs at or above your min score appear.' },
  { id: 'save-persist', label: 'Save job persists after refresh', tooltip: 'Save a job on Dashboard, refresh, and confirm it appears on Saved.' },
  { id: 'apply-new-tab', label: 'Apply opens in new tab', tooltip: 'Click Apply on any job card and confirm the link opens in a new tab.' },
  { id: 'status-persist', label: 'Status update persists after refresh', tooltip: 'Change a job status to Applied/Rejected/Selected, refresh, and confirm the status is unchanged.' },
  { id: 'status-filter', label: 'Status filter works correctly', tooltip: 'Filter Dashboard by a status (e.g. Applied) and confirm only jobs with that status appear.' },
  { id: 'digest-top10', label: 'Digest generates top 10 by score', tooltip: 'Generate Today\'s Digest and confirm you see up to 10 jobs sorted by match score.' },
  { id: 'digest-persist', label: 'Digest persists for the day', tooltip: 'Generate a digest, refresh the page, and confirm the same digest is still shown.' },
  { id: 'no-console-errors', label: 'No console errors on main pages', tooltip: 'Open DevTools console and visit /, /dashboard, /settings, /saved, /digest and confirm no errors.' },
];
