/**
 * Sprint 15 – Spaced Repetition Scheduler
 *
 * Lightweight SM-2-inspired algorithm.  Each station accumulates a review
 * record that determines when it should next be surfaced.
 *
 * Data shape stored in localStorage (key: 'neurometro_sr'):
 *   { [targetLesion]: StationRecord }
 *
 * StationRecord:
 *   interval      – days until the next review
 *   easeFactor    – SM-2 ease multiplier (starts 2.5, floor 1.3)
 *   repetitions   – consecutive correct answers since last reset
 *   dueDate       – ISO date string (YYYY-MM-DD) when this station is next due
 *   lastResult    – 'correct' | 'partial' | 'wrong'
 *   lastSeen      – ISO date string when this station was last answered
 */

const SR_KEY = 'neurometro_sr';

// ── Pure helpers ────────────────────────────────────────────────────────────

export function todayStr() {
  return new Date().toISOString().split('T')[0];
}

export function addDays(dateStr, days) {
  const d = new Date(dateStr);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().split('T')[0];
}

/**
 * computeNextReview(result, existing?)
 *
 * Given the outcome of answering a station, return the updated StationRecord.
 * Adapts SM-2: correct → grow interval; partial → shrink; wrong → reset.
 *
 * result:   'correct' | 'partial' | 'wrong'
 * existing: current StationRecord (or null for first encounter)
 */
export function computeNextReview(result, existing = null) {
  const today = todayStr();
  const ease = existing?.easeFactor ?? 2.5;
  const reps  = existing?.repetitions ?? 0;
  const prevInterval = existing?.interval ?? 1;

  if (result === 'wrong') {
    const interval = 1;
    return {
      interval,
      easeFactor: Math.max(1.3, ease - 0.2),
      repetitions: 0,
      dueDate: addDays(today, interval),
      lastResult: 'wrong',
      lastSeen: today,
    };
  }

  if (result === 'partial') {
    // Partial credit: halve interval, keep reps but don't advance
    const interval = Math.max(1, Math.round(prevInterval * 0.5));
    return {
      interval,
      easeFactor: ease,
      repetitions: Math.max(0, reps - 1),
      dueDate: addDays(today, interval),
      lastResult: 'partial',
      lastSeen: today,
    };
  }

  // Correct — SM-2 schedule
  let interval;
  if (reps === 0) interval = 1;
  else if (reps === 1) interval = 3;
  else interval = Math.round(prevInterval * ease);

  const newEase = Math.min(2.5, ease + 0.1);

  return {
    interval,
    easeFactor: newEase,
    repetitions: reps + 1,
    dueDate: addDays(today, interval),
    lastResult: 'correct',
    lastSeen: today,
  };
}

/**
 * isDue(record) — true if the station is due today or overdue.
 */
export function isDue(record) {
  if (!record?.dueDate) return false;
  return record.dueDate <= todayStr();
}

/**
 * getDueVignettes(srData, allVignettes)
 *
 * Returns vignettes whose targetLesion is due for review — one representative
 * vignette per due station (randomly selected from available vignettes for
 * that station), capped at 30 cases so a review session stays manageable.
 */
export function getDueVignettes(srData, allVignettes) {
  const today = todayStr();
  const dueStations = Object.entries(srData)
    .filter(([, r]) => r.dueDate <= today)
    .map(([lesionId]) => lesionId);

  const deck = [];
  for (const lesionId of dueStations) {
    const candidates = allVignettes.filter(v => v.targetLesion === lesionId);
    if (candidates.length === 0) continue;
    // Pick a random vignette for variety
    deck.push(candidates[Math.floor(Math.random() * candidates.length)]);
  }
  // Cap at 30 to keep review sessions focused
  return deck.slice(0, 30);
}

/**
 * getDueCount(srData, allVignettes)
 *
 * Returns the number of due stations that have at least one matching vignette.
 */
export function getDueCount(srData, allVignettes) {
  const today = todayStr();
  const seenLesions = new Set(allVignettes.map(v => v.targetLesion));
  return Object.entries(srData).filter(([lesionId, r]) =>
    r.dueDate <= today && seenLesions.has(lesionId)
  ).length;
}

/**
 * getMasteryStats(srData, allVignettes)
 *
 * Returns { mastered, learning, new: newCount, total } counts.
 *   mastered  – ≥4 repetitions (interval ≥7 days typically)
 *   learning  – seen but not yet mastered
 *   new       – never seen
 */
export function getMasteryStats(srData, allVignettes) {
  const seenLesions = new Set(Object.keys(srData));
  const allLesions  = [...new Set(allVignettes.map(v => v.targetLesion))];
  const total = allLesions.length;

  let mastered = 0, learning = 0;
  for (const lesionId of allLesions) {
    const r = srData[lesionId];
    if (!r) continue;
    if (r.repetitions >= 4) mastered++;
    else learning++;
  }
  return { mastered, learning, new: total - mastered - learning, total };
}

// ── District inference ───────────────────────────────────────────────────────

/**
 * inferDistrict(vignettes)
 *
 * Given a set of due vignettes (potentially from multiple districts), return
 * the best district string to use when launching the review session.
 */
export function inferDistrict(vignettes) {
  const districts = new Set(vignettes.map(v => v.district).filter(Boolean));
  if (districts.size === 0) return 'upper';
  if (districts.size === 1) return [...districts][0];
  // Multiple districts — check if it's upper+lower (mixed) or something else
  if (districts.has('upper') && districts.has('lower') && !districts.has('plexus')) return 'mixed';
  return 'mixed';
}

// ── Persistence ──────────────────────────────────────────────────────────────

export function loadSRData() {
  try {
    const raw = localStorage.getItem(SR_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveSRData(data) {
  try {
    localStorage.setItem(SR_KEY, JSON.stringify(data));
  } catch {
    // Storage quota exceeded or private browsing — fail silently
  }
}
