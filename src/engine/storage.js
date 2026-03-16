// ============================================================
// PERSISTENCE — localStorage with versioned schema, graceful fallback
// ============================================================

import { todayStr } from './spaced';

const STORAGE_KEY = 'neurometro_data';
const SCHEMA_VERSION = 1;

function getDefaultData() {
  return {
    version: SCHEMA_VERSION,
    sessions: [],         // Array of { date, scorePoints, maxPoints, duration, stationResults: { [stationId]: 'correct'|'partial'|'wrong' } }
    stationHistory: {},   // { [stationId]: ['correct','wrong','correct', ...] } — rolling history of attempts
  };
}

function isStorageAvailable() {
  try {
    const key = '__neurometro_test__';
    localStorage.setItem(key, '1');
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

/**
 * Load persisted data from localStorage.
 * Returns default data if nothing stored, storage unavailable, or data is corrupt.
 */
export function loadHistory() {
  if (!isStorageAvailable()) return getDefaultData();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultData();
    const data = JSON.parse(raw);
    if (!data || data.version !== SCHEMA_VERSION) {
      // Future: add migration logic here for version upgrades
      return getDefaultData();
    }
    return data;
  } catch {
    return getDefaultData();
  }
}

/**
 * Save data to localStorage. Fails silently if storage unavailable or quota exceeded.
 */
function persist(data) {
  if (!isStorageAvailable()) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Quota exceeded or other error — fail silently
  }
}

/**
 * Save a completed session. Called when the game reaches SUMMARY.
 * @param {Object} sessionResult - { scorePoints, maxPoints, stationResults: { [stationId]: 'correct'|'partial'|'wrong' } }
 */
export function saveSession(sessionResult) {
  const data = loadHistory();

  // Append session summary
  data.sessions.push({
    date: new Date().toISOString(),
    scorePoints: sessionResult.scorePoints,
    maxPoints: sessionResult.maxPoints,
    stationResults: sessionResult.stationResults || {},
  });

  // Update per-station rolling history
  if (sessionResult.stationResults) {
    for (const [stationId, result] of Object.entries(sessionResult.stationResults)) {
      if (!data.stationHistory[stationId]) {
        data.stationHistory[stationId] = [];
      }
      data.stationHistory[stationId].push(result);
      // Keep only last 10 attempts per station to bound storage size
      if (data.stationHistory[stationId].length > 10) {
        data.stationHistory[stationId] = data.stationHistory[stationId].slice(-10);
      }
    }
  }

  persist(data);
}

/**
 * Compute mastery level for a station based on its rolling history.
 * Returns: 'unseen' | 'learning' | 'familiar' | 'mastered'
 */
export function getStationMastery(stationId) {
  const data = loadHistory();
  const history = data.stationHistory[stationId];
  if (!history || history.length === 0) return 'unseen';

  // Use last 3 attempts (or fewer if less history)
  const recent = history.slice(-3);
  const correctCount = recent.filter(r => r === 'correct').length;
  const total = recent.length;

  if (total < 2) return 'learning';
  if (correctCount === total && total >= 3) return 'mastered';
  if (correctCount >= total * 0.6) return 'familiar';
  return 'learning';
}

/**
 * Get all mastery levels for all stations at once (avoids repeated localStorage reads).
 * Returns: { [stationId]: 'unseen' | 'learning' | 'familiar' | 'mastered' }
 */
export function getAllMastery() {
  const data = loadHistory();
  const result = {};
  for (const [stationId, history] of Object.entries(data.stationHistory)) {
    if (!history || history.length === 0) {
      result[stationId] = 'unseen';
      continue;
    }
    const recent = history.slice(-3);
    const correctCount = recent.filter(r => r === 'correct').length;
    const total = recent.length;
    if (total < 2) result[stationId] = 'learning';
    else if (correctCount === total && total >= 3) result[stationId] = 'mastered';
    else if (correctCount >= total * 0.6) result[stationId] = 'familiar';
    else result[stationId] = 'learning';
  }
  return result;
}

/**
 * Get the previous session's results for comparison.
 * Returns null if no previous session, otherwise { scorePoints, maxPoints, date }
 */
export function getPreviousSession() {
  const data = loadHistory();
  if (data.sessions.length < 2) return null;
  return data.sessions[data.sessions.length - 2];
}

/**
 * Get station history for delta comparison.
 * Returns the history array for a station, or empty array.
 */
export function getStationHistory(stationId) {
  const data = loadHistory();
  return data.stationHistory[stationId] || [];
}

// ============================================================
// DIFFICULTY TIERS
// ============================================================

/**
 * Tier definitions:
 *   1 — "Learning":  labels visible, easy+medium vignettes only
 *   2 — "Standard":  labels visible, all difficulties
 *   3 — "Challenge": labels hidden (show on hover), all difficulties
 */
export const TIERS = {
  1: { name: 'Learning',   label: 'Labels on · Easy + Medium', difficulties: ['easy', 'medium'], labelsVisible: true },
  2: { name: 'Standard',   label: 'Labels on · All difficulties', difficulties: ['easy', 'medium', 'hard'], labelsVisible: true },
  3: { name: 'Challenge',  label: 'Labels hidden · All difficulties', difficulties: ['easy', 'medium', 'hard'], labelsVisible: false },
};

/**
 * Recommend a tier based on mastery profile.
 * - No history or mostly unseen → Tier 1
 * - Mixed familiar/learning → Tier 2
 * - Mostly familiar/mastered → Tier 3
 * @param {Object} mastery - { [stationId]: 'unseen'|'learning'|'familiar'|'mastered' }
 * @param {number} totalStations - total number of stations in the game
 */
export function recommendTier(mastery, totalStations = 15) {
  const levels = Object.values(mastery);
  if (levels.length === 0) return 1;
  const familiarPlus = levels.filter(l => l === 'familiar' || l === 'mastered').length;
  const masteredCount = levels.filter(l => l === 'mastered').length;
  const seenCount = levels.filter(l => l !== 'unseen').length;

  // Need to have seen at least half the stations to leave Tier 1
  if (seenCount < totalStations * 0.5) return 1;
  // Need 60%+ familiar/mastered for Tier 3
  if (familiarPlus >= totalStations * 0.6) return 3;
  // Otherwise Tier 2
  return 2;
}

/**
 * Count stations answered today across all sessions (for daily progress ring).
 * Uses stationResults saved per session since the schema update.
 * Falls back to maxPoints/100 estimate for older sessions without stationResults.
 */
export function getDailyCount() {
  const today = todayStr();
  const data = loadHistory();
  return data.sessions
    .filter(s => s.date?.startsWith(today))
    .reduce((sum, s) => {
      const keys = s.stationResults ? Object.keys(s.stationResults) : null;
      if (keys?.length > 0) return sum + keys.length;
      // Legacy fallback: estimate from maxPoints
      return sum + Math.round((s.maxPoints || 0) / 100);
    }, 0);
}

/**
 * Clear all persisted data.
 */
export function clearAll() {
  if (!isStorageAvailable()) return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // fail silently
  }
}
