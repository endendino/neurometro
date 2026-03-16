import { STATION_TO_NERVE } from '../data/nerves.js';
import { LOWER_STATION_TO_NERVE } from '../data/lowerNerves.js';
import { PLEXUS_STATION_TO_NERVE } from '../data/plexusNerves.js';

// Combined map covering all districts (upper, lower, plexus)
const ALL_STATION_TO_NERVE = { ...STATION_TO_NERVE, ...LOWER_STATION_TO_NERVE, ...PLEXUS_STATION_TO_NERVE };

/**
 * Sprint 14 – Interleaving Engine
 *
 * buildSequence(vignettes, stationHistory?)
 * ──────────────────────────────────────────
 * Two-level greedy sequencer.
 *
 * LEVEL 1 — NERVE SELECTION (guarantees no same-nerve back-to-back)
 * ─────────────────────────────────────────────────────────────────
 *   a. Hard-exclude prevNerve from candidates when alternatives exist.
 *   b. PRIMARY sort: count descending ("frequency-first") — prevents any
 *      single nerve from accumulating at the tail and forcing consecutive
 *      repeats. When max_frequency ≤ ceil(n/2), guarantees 0 violations.
 *   c. SECONDARY tie-break: per-candidate quality score (see below).
 *
 * LEVEL 2 — SECONDARY SCORE (breaks nerve-count ties)
 * ─────────────────────────────────────────────────────
 *   Evaluated per top-vignette in each candidate nerve group:
 *   • +15..+27  Weak station: prior wrong answers (from stationHistory)
 *   • -5        Mastered: prior correct with no wrongs
 *   • -20       Hard difficulty in warm-up window (first 25% of session)
 *   • -20       Hard difficulty when previous question was also hard
 *               (prevents consecutive hard pairs when alternatives exist)
 *   • -5        Same district as previous question (district spacing)
 *   • -3        Same nerve two positions back (soft cooldown)
 *   • 0..2      Random jitter for variety within same tier
 *
 * stationHistory: { [targetLesion]: { wrong: number, correct: number } }
 *   Pass on RESTART to surface stations the player struggled with in
 *   the previous session. Omit (or pass {}) for a fresh session.
 *
 * Returns: number[] — ordered array of vignette indices.
 *   vignettes[result[0]] is the first question, vignettes[result[1]] second…
 */
export function buildSequence(vignettes, stationHistory = {}) {
  const n = vignettes.length;
  if (n === 0) return [];

  // ── Pre-score every vignette for within-nerve group ordering ─────────────
  // Higher score = serve earlier within its nerve group.
  // Difficulty is intentionally NOT penalised here: we want hard vignettes
  // spread throughout the session (not all clustered at the tail). The
  // difficulty-pacing logic lives in the nerve-level secondary score below.
  const preScore = vignettes.map(v => {
    let s = Math.random() * 2; // base jitter [0, 2) for variety within a tier
    const hist = stationHistory[v.targetLesion];
    if (hist?.wrong > 0) s += 15 + Math.min(hist.wrong * 3, 12); // surface weak
    if (hist?.correct > 0 && !(hist.wrong > 0)) s -= 5;          // demote mastered
    return s;
  });

  // ── Group by nerve; sort each group best-first ───────────────────────────
  const groups = {}; // nerve → [{idx, score, difficulty, district}, ...]
  vignettes.forEach((v, idx) => {
    if (!groups[v.targetNerve]) groups[v.targetNerve] = [];
    groups[v.targetNerve].push({
      idx,
      score: preScore[idx],
      difficulty: v.difficulty,
      district: v.district,
    });
  });
  for (const nerve in groups) {
    groups[nerve].sort((a, b) => b.score - a.score); // best first
  }

  // ── Greedy sequencing ────────────────────────────────────────────────────
  const result = [];
  let prevNerve = null;
  let prev2Nerve = null;
  let prevDifficulty = null;

  while (result.length < n) {
    const pos = result.length;
    const pct = n > 1 ? pos / (n - 1) : 0;
    const prevDistrict = pos > 0 ? vignettes[result[pos - 1]].district : null;

    // Eligible: all nerves except prevNerve (hard exclusion when alternatives exist)
    const allNerves = Object.keys(groups);
    const eligible = allNerves.filter(k => k !== prevNerve);
    const candidates = eligible.length > 0 ? eligible : allNerves;

    // Score each candidate nerve:
    //  PRIMARY:   count (desc) — frequency-first prevents tail starvation
    //  SECONDARY: top-vignette quality score + pacing adjustments
    let bestNerve = null;
    let bestCount = -1;
    let bestSecondary = -Infinity;

    for (const nerve of candidates) {
      const count = groups[nerve].length;
      const top = groups[nerve][0];

      let secondary = top.score;
      // Warm-up window: defer hard questions past first 25% of session
      if (top.difficulty === 'hard' && pct < 0.25) secondary -= 20;
      // Consecutive-hard prevention: prefer non-hard after a hard question
      if (top.difficulty === 'hard' && prevDifficulty === 'hard') secondary -= 20;
      // Soft 2-back nerve cooldown
      if (nerve === prev2Nerve) secondary -= 3;
      // District spacing: prefer alternating districts in mixed sessions
      if (prevDistrict && top.district === prevDistrict) secondary -= 5;

      if (count > bestCount || (count === bestCount && secondary > bestSecondary)) {
        bestCount = count;
        bestSecondary = secondary;
        bestNerve = nerve;
      }
    }

    const chosen = groups[bestNerve].shift();
    if (groups[bestNerve].length === 0) delete groups[bestNerve];
    result.push(chosen.idx);
    prev2Nerve = prevNerve;
    prevNerve = bestNerve;
    prevDifficulty = chosen.difficulty;
  }

  return result;
}

/**
 * Legacy alias — kept so existing tests importing shuffleWithConstraints
 * continue to work. The new algorithm satisfies the same "no same-nerve
 * back-to-back" guarantee and adds difficulty pacing, district interleaving,
 * and weak-station surfacing.
 */
export const shuffleWithConstraints = (vignettes) => buildSequence(vignettes);

export function calculateScore(selectedStation, vignette) {
  const selectedNerve = ALL_STATION_TO_NERVE[selectedStation];
  if (selectedNerve === vignette.targetNerve && selectedStation === vignette.targetLesion) return 100;
  if (selectedNerve === vignette.targetNerve) return 60;
  return 0;
}

export function getFeedbackDelay(wrongCount) {
  if (wrongCount <= 0) return 8000;
  if (wrongCount === 1) return 4000;
  return 0;
}
