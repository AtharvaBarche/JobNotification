/**
 * Match score engine — deterministic rules, cap at 100.
 * +25 roleKeyword in title
 * +15 roleKeyword in description
 * +15 location match
 * +10 mode match
 * +10 experience match
 * +15 skills overlap (any match)
 * +5 postedDaysAgo <= 2
 * +5 source is LinkedIn
 */

export function computeMatchScore(job, preferences) {
  if (!preferences) return 0;
  let score = 0;

  const keywords = (preferences.roleKeywords || '')
    .split(',')
    .map((k) => k.trim().toLowerCase())
    .filter(Boolean);
  const titleLower = (job.title || '').toLowerCase();
  const descLower = (job.description || '').toLowerCase();

  for (const kw of keywords) {
    if (kw && titleLower.includes(kw)) {
      score += 25;
      break;
    }
  }

  for (const kw of keywords) {
    if (kw && descLower.includes(kw)) {
      score += 15;
      break;
    }
  }

  const locations = Array.isArray(preferences.preferredLocations)
    ? preferences.preferredLocations
    : [];
  if (locations.length && job.location && locations.some((l) => String(l).toLowerCase() === String(job.location).toLowerCase())) {
    score += 15;
  }

  const modes = Array.isArray(preferences.preferredMode) ? preferences.preferredMode : [];
  if (modes.length && job.mode && modes.includes(job.mode)) {
    score += 10;
  }

  if (preferences.experienceLevel && job.experience && String(preferences.experienceLevel).toLowerCase() === String(job.experience).toLowerCase()) {
    score += 10;
  }

  const userSkills = (preferences.skills || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  const jobSkills = Array.isArray(job.skills) ? job.skills.map((s) => String(s).toLowerCase()) : [];
  if (userSkills.length && jobSkills.some((js) => userSkills.includes(js))) {
    score += 15;
  }

  const days = typeof job.postedDaysAgo === 'number' ? job.postedDaysAgo : parseInt(job.postedDaysAgo, 10);
  if (!Number.isNaN(days) && days <= 2) {
    score += 5;
  }

  if (job.source && String(job.source).toLowerCase() === 'linkedin') {
    score += 5;
  }

  return Math.min(100, score);
}

export function getScoreTier(score) {
  if (score >= 80) return 'scoreGreen';
  if (score >= 60) return 'scoreAmber';
  if (score >= 40) return 'scoreNeutral';
  return 'scoreLow';
}
