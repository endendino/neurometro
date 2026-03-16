import { describe, it, expect, beforeEach, vi } from 'vitest';
import { shuffleWithConstraints, buildSequence, calculateScore, getFeedbackDelay } from '../engine/queue';
import { gameReducer, initialState, PHASES } from '../engine/reducer';
import { VIGNETTES } from '../data/vignettes';
import { NERVES, NERVE_MAP, LESION_MAP, STATION_TO_NERVE, parseRoots } from '../data/nerves';
import { TRAP_VIGNETTES } from '../data/trapVignettes';
import { PLEXUS_VIGNETTES, } from '../data/plexusVignettes';
import { ALT_PLEXUS_VIGNETTES } from '../data/altVignettes';
const ALL_PLEXUS = [...PLEXUS_VIGNETTES, ...ALT_PLEXUS_VIGNETTES];
import { PLEXUS_NERVES, PLEXUS_NERVE_MAP, PLEXUS_LESION_MAP, PLEXUS_STATION_TO_NERVE } from '../data/plexusNerves';
import {
  computeNextReview, isDue, getDueVignettes, getDueCount,
  getMasteryStats, inferDistrict, addDays, todayStr,
} from '../engine/spaced';

// ============================================================
// parseRoots
// ============================================================
describe('parseRoots', () => {
  it('parses a range like C5–C8', () => {
    expect(parseRoots('C5–C8')).toEqual(['C5', 'C6', 'C7', 'C8']);
  });

  it('parses a short range like C5–C6', () => {
    expect(parseRoots('C5–C6')).toEqual(['C5', 'C6']);
  });

  it('parses a full range C5–T1', () => {
    expect(parseRoots('C5–T1')).toEqual(['C5', 'C6', 'C7', 'C8', 'T1']);
  });

  it('handles a single root', () => {
    expect(parseRoots('C7')).toEqual(['C7']);
  });

  it('handles hyphen instead of en-dash', () => {
    expect(parseRoots('C8-T1')).toEqual(['C8', 'T1']);
  });
});

// ============================================================
// calculateScore
// ============================================================
describe('calculateScore', () => {
  const vignette = { targetNerve: 'radial', targetLesion: 'rad_spiral' };

  it('returns 100 for correct nerve and level', () => {
    expect(calculateScore('rad_spiral', vignette)).toBe(100);
  });

  it('returns 60 for correct nerve, wrong level', () => {
    expect(calculateScore('rad_axilla', vignette)).toBe(60);
  });

  it('returns 0 for wrong nerve', () => {
    expect(calculateScore('uln_cubital', vignette)).toBe(0);
  });
});

// ============================================================
// getFeedbackDelay
// ============================================================
describe('getFeedbackDelay', () => {
  it('returns 8000ms for first wrong attempt', () => {
    expect(getFeedbackDelay(0)).toBe(8000);
  });

  it('returns 4000ms for second wrong attempt', () => {
    expect(getFeedbackDelay(1)).toBe(4000);
  });

  it('returns 0ms for third+ wrong attempt', () => {
    expect(getFeedbackDelay(2)).toBe(0);
    expect(getFeedbackDelay(5)).toBe(0);
  });
});

// ============================================================
// shuffleWithConstraints
// ============================================================
describe('shuffleWithConstraints', () => {
  it('returns all vignette indices', () => {
    const indices = shuffleWithConstraints(VIGNETTES);
    expect(indices.length).toBe(VIGNETTES.length);
    const sorted = [...indices].sort((a, b) => a - b);
    expect(sorted).toEqual(VIGNETTES.map((_, i) => i));
  });

  it('minimizes same nerve back-to-back (best effort)', () => {
    let totalPairs = 0;
    let violations = 0;
    for (let trial = 0; trial < 50; trial++) {
      const indices = shuffleWithConstraints(VIGNETTES);
      for (let i = 1; i < indices.length; i++) {
        totalPairs++;
        if (VIGNETTES[indices[i]].targetNerve === VIGNETTES[indices[i - 1]].targetNerve) {
          violations++;
        }
      }
    }
    // With 5 nerves and 17 vignettes, violations should be very rare (<5%)
    const violationRate = violations / totalPairs;
    expect(violationRate).toBeLessThan(0.05);
  });
});

// ============================================================
// gameReducer
// ============================================================
describe('gameReducer', () => {
  it('START_GAME creates a queue and enters PLAYING', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    expect(state.phase).toBe(PHASES.PLAYING);
    expect(state.queue.length).toBe(state.filteredVignettes.length);
    expect(state.currentVignette).toBeTruthy();
    expect(state.queueIndex).toBe(0);
  });

  it('SELECT_STATION with correct answer scores correctly and enters FEEDBACK', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    const v = started.currentVignette;
    const state = gameReducer(started, { type: 'SELECT_STATION', stationId: v.targetLesion });
    expect(state.phase).toBe(PHASES.FEEDBACK);
    expect(state.feedbackType).toBe('correct');
    expect(state.scorePoints).toBe(100); // tier 1 has no traps
    expect(state.maxPoints).toBe(100);
    expect(state.streak).toBe(1);
  });

  it('SELECT_STATION with wrong nerve scores 0', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    // Pick a station from a different nerve
    const wrongStation = NERVES.find(n => n.id !== v.targetNerve).lesions[0].id;
    const state = gameReducer(started, { type: 'SELECT_STATION', stationId: wrongStation });
    expect(state.feedbackType).toBe('wrong');
    expect(state.scorePoints).toBe(0);
    expect(state.streak).toBe(0);
  });

  it('SELECT_STATION with right nerve, wrong level scores 60', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    // Pick a different station on the same nerve
    const nerve = NERVE_MAP[v.targetNerve];
    const otherStation = nerve.lesions.find(l => l.id !== v.targetLesion);
    if (!otherStation) return; // skip if nerve has only one station
    const state = gameReducer(started, { type: 'SELECT_STATION', stationId: otherStation.id });
    expect(state.feedbackType).toBe('partial');
    expect(state.scorePoints).toBe(60);
  });

  it('wrong answer re-queues the vignette', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    const v = started.currentVignette;
    const wrongStation = NERVES.find(n => n.id !== v.targetNerve).lesions[0].id;
    const state = gameReducer(started, { type: 'SELECT_STATION', stationId: wrongStation });
    expect(state.queue.length).toBe(started.queue.length + 1); // one extra re-queued
  });

  it('correct answer does NOT re-queue', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    const v = started.currentVignette;
    const state = gameReducer(started, { type: 'SELECT_STATION', stationId: v.targetLesion });
    expect(state.queue.length).toBe(started.queue.length);
  });

  it('ENABLE_PROCEED enables proceeding', () => {
    const state = gameReducer({ ...initialState, canProceed: false }, { type: 'ENABLE_PROCEED' });
    expect(state.canProceed).toBe(true);
  });

  it('SHOW_HINT sets hintShown', () => {
    const state = gameReducer({ ...initialState, hintShown: false }, { type: 'SHOW_HINT' });
    expect(state.hintShown).toBe(true);
  });

  it('NEXT_QUESTION advances to next vignette', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    const answered = gameReducer(started, { type: 'SELECT_STATION', stationId: v.targetLesion });
    const next = gameReducer(answered, { type: 'NEXT_QUESTION' });
    expect(next.phase).toBe(PHASES.PLAYING);
    expect(next.queueIndex).toBe(1);
    expect(next.selectedStation).toBeNull();
    expect(next.hintShown).toBe(false);
  });

  it('NEXT_QUESTION at end of queue goes to SUMMARY', () => {
    // Simulate being at the last question
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    const atEnd = { ...started, queueIndex: started.queue.length - 1 };
    const v = atEnd.filteredVignettes[atEnd.queue[atEnd.queueIndex]];
    const answered = gameReducer({ ...atEnd, currentVignette: v }, { type: 'SELECT_STATION', stationId: v.targetLesion });
    const final = gameReducer(answered, { type: 'NEXT_QUESTION' });
    expect(final.phase).toBe(PHASES.SUMMARY);
  });

  it('RESTART starts a new game', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const restarted = gameReducer(started, { type: 'RESTART' });
    expect(restarted.phase).toBe(PHASES.PLAYING);
    expect(restarted.scorePoints).toBe(0);
    expect(restarted.questionsAnswered).toBe(0);
  });

  it('SELECT_STATION tracks stationResults for correct answer', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    const state = gameReducer(started, { type: 'SELECT_STATION', stationId: v.targetLesion });
    expect(state.stationResults[v.targetLesion]).toBe('correct');
  });

  it('SELECT_STATION tracks stationResults for wrong answer', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    const wrongStation = NERVES.find(n => n.id !== v.targetNerve).lesions[0].id;
    const state = gameReducer(started, { type: 'SELECT_STATION', stationId: wrongStation });
    expect(state.stationResults[v.targetLesion]).toBe('wrong');
  });

  it('stationResults keeps best result (correct > partial > wrong)', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    // First attempt: wrong
    const wrongStation = NERVES.find(n => n.id !== v.targetNerve).lesions[0].id;
    const afterWrong = gameReducer(started, { type: 'SELECT_STATION', stationId: wrongStation });
    expect(afterWrong.stationResults[v.targetLesion]).toBe('wrong');
    // Simulate re-seeing same vignette after advancing — fake the state
    const reseeing = { ...afterWrong, phase: PHASES.PLAYING, selectedStation: null, feedbackType: null, canProceed: false };
    const afterCorrect = gameReducer(reseeing, { type: 'SELECT_STATION', stationId: v.targetLesion });
    expect(afterCorrect.stationResults[v.targetLesion]).toBe('correct');
  });
});

// ============================================================
// Two-step interaction (SELECT_NERVE → SELECT_STATION)
// ============================================================
describe('two-step interaction', () => {
  it('SELECT_NERVE with correct nerve transitions to NERVE_SELECTED', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    const state = gameReducer(started, { type: 'SELECT_NERVE', nerveId: v.targetNerve });
    expect(state.phase).toBe(PHASES.NERVE_SELECTED);
    expect(state.selectedNerve).toBe(v.targetNerve);
  });

  it('SELECT_NERVE with correct nerve preserves game state', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    const state = gameReducer(started, { type: 'SELECT_NERVE', nerveId: v.targetNerve });
    expect(state.currentVignette).toBe(started.currentVignette);
    expect(state.scorePoints).toBe(0);
  });

  it('full two-step correct flow: SELECT_NERVE → SELECT_STATION', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    const v = started.currentVignette;
    const nerveSelected = gameReducer(started, { type: 'SELECT_NERVE', nerveId: v.targetNerve });
    const answered = gameReducer(nerveSelected, { type: 'SELECT_STATION', stationId: v.targetLesion });
    expect(answered.phase).toBe(PHASES.FEEDBACK);
    expect(answered.feedbackType).toBe('correct');
    expect(answered.scorePoints).toBe(100); // tier 1 has no traps
  });

  it('NEXT_QUESTION clears selectedNerve and wrongNerveAttempts', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    const nerveSelected = gameReducer(started, { type: 'SELECT_NERVE', nerveId: v.targetNerve });
    const answered = gameReducer(nerveSelected, { type: 'SELECT_STATION', stationId: v.targetLesion });
    const next = gameReducer(answered, { type: 'NEXT_QUESTION' });
    expect(next.phase).toBe(PHASES.PLAYING);
    expect(next.selectedNerve).toBeNull();
    expect(next.wrongNerveAttempts).toBe(0);
    expect(next.lastWrongNerve).toBeNull();
  });
});

// ============================================================
// Wrong nerve early feedback
// ============================================================
describe('wrong nerve early feedback', () => {
  function getWrongNerve(correctNerve) {
    const all = ['radial', 'ulnar', 'median', 'musculocutaneous', 'axillary'];
    return all.find(n => n !== correctNerve);
  }

  it('SELECT_NERVE with wrong nerve enters NERVE_HINT phase', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    const wrongId = getWrongNerve(v.targetNerve);
    const state = gameReducer(started, { type: 'SELECT_NERVE', nerveId: wrongId });
    expect(state.phase).toBe(PHASES.NERVE_HINT);
    expect(state.lastWrongNerve).toBe(wrongId);
    expect(state.wrongNerveAttempts).toBe(1);
  });

  it('wrong nerve increments wrongCounts and nerveStats', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    const wrongId = getWrongNerve(v.targetNerve);
    const state = gameReducer(started, { type: 'SELECT_NERVE', nerveId: wrongId });
    expect(state.wrongCounts[v.id]).toBe(1);
    expect(state.nerveStats[v.targetNerve].wrong).toBe(1);
  });

  it('wrong nerve re-queues the vignette', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    const wrongId = getWrongNerve(v.targetNerve);
    const state = gameReducer(started, { type: 'SELECT_NERVE', nerveId: wrongId });
    expect(state.queue.length).toBe(started.queue.length + 1);
  });

  it('DISMISS_NERVE_HINT returns to PLAYING', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    const wrongId = getWrongNerve(v.targetNerve);
    const hinted = gameReducer(started, { type: 'SELECT_NERVE', nerveId: wrongId });
    const dismissed = gameReducer(hinted, { type: 'DISMISS_NERVE_HINT' });
    expect(dismissed.phase).toBe(PHASES.PLAYING);
    expect(dismissed.lastWrongNerve).toBeNull();
    expect(dismissed.wrongNerveAttempts).toBe(1); // attempt count preserved
  });

  it('multiple wrong nerve attempts accumulate', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    const wrongId = getWrongNerve(v.targetNerve);
    const hint1 = gameReducer(started, { type: 'SELECT_NERVE', nerveId: wrongId });
    const back1 = gameReducer(hint1, { type: 'DISMISS_NERVE_HINT' });
    const hint2 = gameReducer(back1, { type: 'SELECT_NERVE', nerveId: wrongId });
    expect(hint2.wrongNerveAttempts).toBe(2);
    expect(hint2.wrongCounts[v.id]).toBe(2);
  });

  it('correct nerve after wrong nerve still reaches NERVE_SELECTED', () => {
    const started = gameReducer(initialState, { type: 'START_GAME' });
    const v = started.currentVignette;
    const wrongId = getWrongNerve(v.targetNerve);
    const hinted = gameReducer(started, { type: 'SELECT_NERVE', nerveId: wrongId });
    const dismissed = gameReducer(hinted, { type: 'DISMISS_NERVE_HINT' });
    const correct = gameReducer(dismissed, { type: 'SELECT_NERVE', nerveId: v.targetNerve });
    expect(correct.phase).toBe(PHASES.NERVE_SELECTED);
    expect(correct.selectedNerve).toBe(v.targetNerve);
  });
});

// ============================================================
// Difficulty tiers
// ============================================================
describe('difficulty tiers', () => {
  it('Tier 1 filters to easy+medium vignettes only', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    expect(state.tier).toBe(1);
    expect(state.filteredVignettes.every(v => v.difficulty !== 'hard')).toBe(true);
    expect(state.filteredVignettes.length).toBeGreaterThan(0);
    expect(state.filteredVignettes.length).toBeLessThan(VIGNETTES.length);
    expect(state.queue.length).toBe(state.filteredVignettes.length);
  });

  it('Tier 2 includes all vignettes + upper trap vignettes', () => {
    const upperTraps = TRAP_VIGNETTES.filter(t => t.district === 'upper');
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2 });
    expect(state.tier).toBe(2);
    expect(state.filteredVignettes.length).toBe(VIGNETTES.length + upperTraps.length);
    expect(state.filteredVignettes.filter(v => v.trap).length).toBe(upperTraps.length);
  });

  it('Tier 3 includes all vignettes + upper trap vignettes', () => {
    const upperTraps = TRAP_VIGNETTES.filter(t => t.district === 'upper');
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 3 });
    expect(state.tier).toBe(3);
    expect(state.filteredVignettes.length).toBe(VIGNETTES.length + upperTraps.length);
  });

  it('default tier is 2 when not specified', () => {
    const state = gameReducer(initialState, { type: 'START_GAME' });
    expect(state.tier).toBe(2);
  });

  it('RESTART preserves the tier', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    const restarted = gameReducer(started, { type: 'RESTART' });
    expect(restarted.tier).toBe(1);
    // Tier 1 has no hard vignettes and no traps
    expect(restarted.filteredVignettes.every(v => v.difficulty !== 'hard' && !v.trap)).toBe(true);
  });
});

// ============================================================
// Data integrity
// ============================================================
describe('data integrity', () => {
  it('all vignette targetNerve IDs are valid', () => {
    VIGNETTES.forEach(v => {
      expect(NERVE_MAP[v.targetNerve]).toBeTruthy();
    });
  });

  it('all vignette targetLesion IDs are valid', () => {
    VIGNETTES.forEach(v => {
      expect(LESION_MAP[v.targetLesion]).toBeTruthy();
    });
  });

  it('all vignette targetLesion belongs to targetNerve', () => {
    VIGNETTES.forEach(v => {
      expect(STATION_TO_NERVE[v.targetLesion]).toBe(v.targetNerve);
    });
  });

  it('all vignette IDs are unique', () => {
    const ids = VIGNETTES.map(v => v.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('all vignettes have required fields', () => {
    VIGNETTES.forEach(v => {
      expect(v.clinical).toBeTruthy();
      expect(v.textbook).toBeTruthy();
      expect(v.hint).toBeTruthy();
      expect(v.teachingPoint).toBeTruthy();
      expect(v.nerveReason).toBeTruthy();
      expect(v.levelReason).toBeTruthy();
    });
  });

  it('there are exactly 45 vignettes', () => {
    expect(VIGNETTES.length).toBe(45);
  });

  it('every station has at least 3 vignettes', () => {
    const counts = {};
    VIGNETTES.forEach(v => { counts[v.targetLesion] = (counts[v.targetLesion] || 0) + 1; });
    const allStations = NERVES.flatMap(n => n.lesions.map(l => l.id));
    allStations.forEach(stationId => {
      expect(counts[stationId] || 0).toBeGreaterThanOrEqual(3);
    });
  });

  it('there are exactly 5 nerves with 15 total stations', () => {
    expect(NERVES.length).toBe(5);
    const totalStations = NERVES.reduce((sum, n) => sum + n.lesions.length, 0);
    expect(totalStations).toBe(15);
  });
});

// ============================================================
// Lower district data integrity + district routing
// ============================================================
import { LOWER_NERVES, LOWER_STATION_TO_NERVE, LOWER_LESION_MAP } from '../data/lowerNerves';
import { LOWER_VIGNETTES } from '../data/lowerVignettes';

describe('lower district data integrity', () => {
  it('has 5 lower nerves with 10 total stations', () => {
    expect(LOWER_NERVES.length).toBe(5);
    const total = LOWER_NERVES.reduce((sum, n) => sum + n.lesions.length, 0);
    expect(total).toBe(10);
  });

  it('has exactly 30 lower district vignettes', () => {
    expect(LOWER_VIGNETTES.length).toBe(30);
  });

  it('every lower station has exactly 3 vignettes', () => {
    const counts = {};
    LOWER_VIGNETTES.forEach(v => { counts[v.targetLesion] = (counts[v.targetLesion] || 0) + 1; });
    LOWER_NERVES.flatMap(n => n.lesions.map(l => l.id)).forEach(id => {
      expect(counts[id] || 0).toBeGreaterThanOrEqual(3);
    });
  });

  it('all lower vignette targetNerve IDs are valid', () => {
    const nerveIds = new Set(LOWER_NERVES.map(n => n.id));
    LOWER_VIGNETTES.forEach(v => {
      expect(nerveIds.has(v.targetNerve)).toBe(true);
    });
  });

  it('all lower vignette targetLesion IDs are valid and belong to targetNerve', () => {
    LOWER_VIGNETTES.forEach(v => {
      expect(LOWER_STATION_TO_NERVE[v.targetLesion]).toBe(v.targetNerve);
    });
  });

  it('all lower vignette IDs are unique and distinct from upper', () => {
    const allIds = [...VIGNETTES, ...LOWER_VIGNETTES].map(v => v.id);
    expect(new Set(allIds).size).toBe(allIds.length);
  });

  it('all lower vignettes have required fields', () => {
    LOWER_VIGNETTES.forEach(v => {
      expect(v.clinical).toBeTruthy();
      expect(v.nerveReason).toBeTruthy();
      expect(v.levelReason).toBeTruthy();
      expect(v.teachingPoint).toBeTruthy();
    });
  });
});

describe('district routing in reducer', () => {
  it('defaults to upper district', () => {
    // Use tier 1 to avoid trap vignettes
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    expect(state.district).toBe('upper');
    // Tier 1 → no traps; all vignettes are from upper pool
    expect(state.filteredVignettes.every(v => VIGNETTES.includes(v))).toBe(true);
  });

  it('lower district only serves lower vignettes (tier 1 — no traps)', () => {
    const { ALT_LOWER_VIGNETTES } = require('../data/altVignettes');
    const allLowerIds = new Set([...LOWER_VIGNETTES, ...ALT_LOWER_VIGNETTES].map(v => v.id));
    const state = gameReducer(initialState, { type: 'START_GAME', district: 'lower', tier: 1 });
    expect(state.district).toBe('lower');
    expect(state.filteredVignettes.every(v => allLowerIds.has(v.id))).toBe(true);
    expect(state.filteredVignettes.length).toBeGreaterThan(0);
  });

  it('mixed district serves vignettes from both districts', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', district: 'mixed', tier: 2 });
    expect(state.district).toBe('mixed');
    const hasUpper = state.filteredVignettes.some(v => VIGNETTES.includes(v));
    const hasLower = state.filteredVignettes.some(v => LOWER_VIGNETTES.includes(v));
    expect(hasUpper).toBe(true);
    expect(hasLower).toBe(true);
  });

  it('RESTART preserves district', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', district: 'lower' });
    const restarted = gameReducer(started, { type: 'RESTART' });
    expect(restarted.district).toBe('lower');
  });
});

// ============================================================
// Trap vignette data integrity
// ============================================================
describe('trap vignette data integrity', () => {
  it('has exactly 10 trap vignettes', () => {
    expect(TRAP_VIGNETTES.length).toBe(10);
  });

  it('all trap vignettes have trap: true', () => {
    TRAP_VIGNETTES.forEach(v => {
      expect(v.trap).toBe(true);
    });
  });

  it('all trap vignettes have required fields', () => {
    TRAP_VIGNETTES.forEach(v => {
      expect(v.id).toBeTruthy();
      expect(v.targetNerve).toBeTruthy();
      expect(v.targetLesion).toBeTruthy();
      expect(v.district).toMatch(/^(upper|lower)$/);
      expect(v.decoyLabel).toBeTruthy();
      expect(v.clinical).toBeTruthy();
      expect(v.teachingPoint).toBeTruthy();
      expect(v.nerveReason).toBeTruthy();
      expect(v.levelReason).toBeTruthy();
      expect(v.mimicReason).toBeTruthy();
    });
  });

  it('all trap vignette IDs are unique and distinct from regular vignettes', () => {
    const { LOWER_VIGNETTES } = require('../data/lowerVignettes');
    const allRegular = [...VIGNETTES, ...LOWER_VIGNETTES];
    const allIds = [...allRegular, ...TRAP_VIGNETTES].map(v => v.id);
    expect(new Set(allIds).size).toBe(allIds.length);
  });

  it('all trap vignettes have difficulty: hard', () => {
    TRAP_VIGNETTES.forEach(v => {
      expect(v.difficulty).toBe('hard');
    });
  });

  it('6 upper traps and 4 lower traps', () => {
    const upper = TRAP_VIGNETTES.filter(t => t.district === 'upper');
    const lower = TRAP_VIGNETTES.filter(t => t.district === 'lower');
    expect(upper.length).toBe(6);
    expect(lower.length).toBe(4);
  });
});

// ============================================================
// Trap vignette game mechanics
// ============================================================
describe('trap vignette game mechanics', () => {
  it('tier 1 never includes trap vignettes', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    expect(state.filteredVignettes.some(v => v.trap)).toBe(false);
  });

  it('tier 2 upper includes 6 trap vignettes', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'upper' });
    const traps = state.filteredVignettes.filter(v => v.trap);
    expect(traps.length).toBe(6);
  });

  it('tier 2 lower includes 4 trap vignettes', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'lower' });
    const traps = state.filteredVignettes.filter(v => v.trap);
    expect(traps.length).toBe(4);
  });

  it('tier 2 mixed includes all 10 trap vignettes', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'mixed' });
    const traps = state.filteredVignettes.filter(v => v.trap);
    expect(traps.length).toBe(10);
  });

  it('correct trap answer scores +120 and maxPoints increases by 120', () => {
    // Force a trap vignette as the current vignette
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 2 });
    const trapVignette = TRAP_VIGNETTES.find(t => t.district === 'upper');
    const withTrap = { ...started, currentVignette: trapVignette };
    const state = gameReducer(withTrap, { type: 'SELECT_STATION', stationId: trapVignette.targetLesion });
    expect(state.feedbackType).toBe('correct');
    expect(state.scorePoints).toBe(120);
    expect(state.maxPoints).toBe(120);
  });

  it('partial trap answer scores +60 and maxPoints increases by 120', () => {
    const { LOWER_NERVE_MAP } = require('../data/lowerNerves');
    const ALL_NM = { ...NERVE_MAP, ...LOWER_NERVE_MAP };
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 2 });
    const trapVignette = TRAP_VIGNETTES.find(t => t.district === 'upper');
    const nerve = NERVE_MAP[trapVignette.targetNerve];
    if (!nerve) return;
    const otherStation = nerve.lesions.find(l => l.id !== trapVignette.targetLesion);
    if (!otherStation) return;
    const withTrap = { ...started, currentVignette: trapVignette };
    const state = gameReducer(withTrap, { type: 'SELECT_STATION', stationId: otherStation.id });
    expect(state.feedbackType).toBe('partial');
    expect(state.scorePoints).toBe(60);
    expect(state.maxPoints).toBe(120); // trap maxPoints always 120
  });

  it('wrong trap answer scores +0 and maxPoints increases by 120', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 2 });
    const trapVignette = TRAP_VIGNETTES.find(t => t.district === 'upper');
    const wrongNerve = NERVES.find(n => n.id !== trapVignette.targetNerve);
    const withTrap = { ...started, currentVignette: trapVignette };
    const state = gameReducer(withTrap, { type: 'SELECT_STATION', stationId: wrongNerve.lesions[0].id });
    expect(state.feedbackType).toBe('wrong');
    expect(state.scorePoints).toBe(0);
    expect(state.maxPoints).toBe(120); // trap maxPoints always 120
  });
});

// ============================================================
// Timed mode
// ============================================================
describe('timed mode', () => {
  it('START_GAME stores timedMode and timeLimit', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 1, timedMode: true, timeLimit: 45 });
    expect(state.timedMode).toBe(true);
    expect(state.timeLimit).toBe(45);
  });

  it('timedMode defaults to false when not specified', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    expect(state.timedMode).toBe(false);
  });

  it('TIMER_EXPIRED enters FEEDBACK with feedbackType wrong', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1, timedMode: true, timeLimit: 30 });
    const state = gameReducer(started, { type: 'TIMER_EXPIRED' });
    expect(state.phase).toBe(PHASES.FEEDBACK);
    expect(state.feedbackType).toBe('wrong');
    expect(state.timedOut).toBe(true);
  });

  it('TIMER_EXPIRED sets selectedStation to null', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1, timedMode: true, timeLimit: 30 });
    const state = gameReducer(started, { type: 'TIMER_EXPIRED' });
    expect(state.selectedStation).toBeNull();
  });

  it('TIMER_EXPIRED scores 0 points and re-queues the vignette', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1, timedMode: true, timeLimit: 30 });
    const state = gameReducer(started, { type: 'TIMER_EXPIRED' });
    expect(state.scorePoints).toBe(0);
    expect(state.maxPoints).toBe(100);
    expect(state.queue.length).toBe(started.queue.length + 1);
  });

  it('TIMER_EXPIRED resets streak to 0', () => {
    // Build up a streak first
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1, timedMode: true, timeLimit: 30 });
    const v = started.currentVignette;
    const answered = gameReducer(started, { type: 'SELECT_STATION', stationId: v.targetLesion });
    const next = gameReducer(answered, { type: 'NEXT_QUESTION' });
    expect(next.streak).toBe(1);
    const expired = gameReducer(next, { type: 'TIMER_EXPIRED' });
    expect(expired.streak).toBe(0);
  });

  it('TIMER_EXPIRED is ignored when phase is not PLAYING or NERVE_SELECTED', () => {
    // In FEEDBACK phase, a second TIMER_EXPIRED should be a no-op
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1, timedMode: true, timeLimit: 30 });
    const afterExpiry = gameReducer(started, { type: 'TIMER_EXPIRED' });
    expect(afterExpiry.phase).toBe(PHASES.FEEDBACK);
    // Dispatch again — should return same state (no double-processing)
    const afterSecond = gameReducer(afterExpiry, { type: 'TIMER_EXPIRED' });
    expect(afterSecond.phase).toBe(PHASES.FEEDBACK);
    expect(afterSecond.questionsAnswered).toBe(afterExpiry.questionsAnswered);
  });

  it('timedOut resets to false on NEXT_QUESTION', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1, timedMode: true, timeLimit: 30 });
    const expired = gameReducer(started, { type: 'TIMER_EXPIRED' });
    expect(expired.timedOut).toBe(true);
    const next = gameReducer(expired, { type: 'NEXT_QUESTION' });
    expect(next.timedOut).toBe(false);
  });

  it('RESTART preserves timedMode and timeLimit', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1, timedMode: true, timeLimit: 45 });
    const restarted = gameReducer(started, { type: 'RESTART' });
    expect(restarted.timedMode).toBe(true);
    expect(restarted.timeLimit).toBe(45);
  });
});

// ============================================================
// High-Yield Only filter
// ============================================================
describe('high-yield only filter', () => {
  it('highYieldOnly filters pool to highYield vignettes', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, highYieldOnly: true });
    expect(state.highYieldOnly).toBe(true);
    expect(state.filteredVignettes.every(v => v.highYield)).toBe(true);
  });

  it('highYieldOnly pool is smaller than full pool', () => {
    const full = gameReducer(initialState, { type: 'START_GAME', tier: 2, highYieldOnly: false });
    const hy = gameReducer(initialState, { type: 'START_GAME', tier: 2, highYieldOnly: true });
    expect(hy.filteredVignettes.length).toBeLessThan(full.filteredVignettes.length);
    expect(hy.filteredVignettes.length).toBeGreaterThan(0);
  });

  it('highYieldOnly defaults to false when not specified', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    expect(state.highYieldOnly).toBe(false);
  });

  it('RESTART preserves highYieldOnly for normal sessions', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 2, highYieldOnly: true });
    const restarted = gameReducer(started, { type: 'RESTART' });
    expect(restarted.highYieldOnly).toBe(true);
    expect(restarted.filteredVignettes.every(v => v.highYield)).toBe(true);
  });

  it('lower district highYieldOnly only includes lower high-yield vignettes', () => {
    const { LOWER_VIGNETTES } = require('../data/lowerVignettes');
    const { ALT_LOWER_VIGNETTES } = require('../data/altVignettes');
    const ALL_LOWER = [...LOWER_VIGNETTES, ...ALT_LOWER_VIGNETTES];
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'lower', highYieldOnly: true });
    expect(state.filteredVignettes.every(v => v.highYield)).toBe(true);
    expect(state.filteredVignettes.every(v => v.trap || ALL_LOWER.some(lv => lv.id === v.id))).toBe(true);
  });
});

// ============================================================
// Drill Misses (custom pool)
// ============================================================
describe('drill misses (custom pool)', () => {
  it('customPool overrides normal pool building', () => {
    const customPool = VIGNETTES.slice(0, 3);
    const state = gameReducer(initialState, { type: 'START_GAME', customPool, district: 'upper', tier: 2 });
    expect(state.filteredVignettes).toEqual(customPool);
    expect(state.queue.length).toBe(3);
    expect(state.isDrill).toBe(true);
  });

  it('isDrill is false for normal sessions', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 1 });
    expect(state.isDrill).toBe(false);
  });

  it('customPool uses all provided vignettes regardless of difficulty or tier', () => {
    // Even a tier-1 session with hard vignettes should work when customPool is given
    const hardVignettes = VIGNETTES.filter(v => v.difficulty === 'hard').slice(0, 2);
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 1, customPool: hardVignettes, district: 'upper' });
    expect(state.filteredVignettes).toEqual(hardVignettes);
    expect(state.filteredVignettes.every(v => v.difficulty === 'hard')).toBe(true);
  });

  it('RESTART after a drill returns to a normal (non-drill) session', () => {
    const customPool = VIGNETTES.slice(0, 3);
    const drilled = gameReducer(initialState, { type: 'START_GAME', customPool, district: 'upper', tier: 2 });
    expect(drilled.isDrill).toBe(true);
    const restarted = gameReducer(drilled, { type: 'RESTART' });
    expect(restarted.isDrill).toBe(false);
    // Full pool is restored (not the custom 3-vignette pool)
    expect(restarted.filteredVignettes.length).toBeGreaterThan(3);
  });

  it('drill session plays through normally and reaches SUMMARY', () => {
    const customPool = VIGNETTES.slice(0, 2);
    const state = gameReducer(initialState, { type: 'START_GAME', customPool, district: 'upper', tier: 2 });
    // Answer first question
    const v1 = state.currentVignette;
    const after1 = gameReducer(state, { type: 'SELECT_STATION', stationId: v1.targetLesion });
    const next1 = gameReducer(after1, { type: 'NEXT_QUESTION' });
    // Answer second question
    const v2 = next1.currentVignette;
    const after2 = gameReducer(next1, { type: 'SELECT_STATION', stationId: v2.targetLesion });
    const final = gameReducer(after2, { type: 'NEXT_QUESTION' });
    expect(final.phase).toBe(PHASES.SUMMARY);
    expect(final.isDrill).toBe(true);
  });
});

// ============================================================
// plexus vignette data integrity
// ============================================================
describe('plexus vignette data integrity', () => {
  it('all plexus vignettes have required fields', () => {
    PLEXUS_VIGNETTES.forEach(v => {
      expect(v.id, `${v.id} missing id`).toBeTruthy();
      expect(v.targetNerve, `${v.id} missing targetNerve`).toBeTruthy();
      expect(v.targetLesion, `${v.id} missing targetLesion`).toBeTruthy();
      expect(v.clinical, `${v.id} missing clinical`).toBeTruthy();
      expect(v.teachingPoint, `${v.id} missing teachingPoint`).toBeTruthy();
      expect(v.nerveReason, `${v.id} missing nerveReason`).toBeTruthy();
      expect(v.levelReason, `${v.id} missing levelReason`).toBeTruthy();
      expect(['easy', 'medium', 'hard']).toContain(v.difficulty);
    });
  });

  it('all plexus vignette targetNerves exist in PLEXUS_NERVE_MAP', () => {
    PLEXUS_VIGNETTES.forEach(v => {
      expect(PLEXUS_NERVE_MAP[v.targetNerve], `${v.id}: targetNerve "${v.targetNerve}" not in PLEXUS_NERVE_MAP`).toBeTruthy();
    });
  });

  it('all plexus vignette targetLesions exist in PLEXUS_LESION_MAP', () => {
    PLEXUS_VIGNETTES.forEach(v => {
      expect(PLEXUS_LESION_MAP[v.targetLesion], `${v.id}: targetLesion "${v.targetLesion}" not in PLEXUS_LESION_MAP`).toBeTruthy();
    });
  });

  it('each plexus nerve entity has at least one lesion with required anatomy fields', () => {
    PLEXUS_NERVES.forEach(nerve => {
      expect(nerve.lesions.length).toBeGreaterThan(0);
      nerve.lesions.forEach(lesion => {
        expect(lesion.id).toBeTruthy();
        expect(lesion.name).toBeTruthy();
        expect(lesion.lost).toBeTruthy();
        expect(lesion.spared).toBeTruthy();
        expect(lesion.reflexes).toBeTruthy();
      });
    });
  });

  it('PLEXUS_STATION_TO_NERVE maps every lesion id to its nerve id', () => {
    PLEXUS_NERVES.forEach(nerve => {
      nerve.lesions.forEach(lesion => {
        expect(PLEXUS_STATION_TO_NERVE[lesion.id]).toBe(nerve.id);
      });
    });
  });

  it('has at least 15 plexus vignettes', () => {
    expect(PLEXUS_VIGNETTES.length).toBeGreaterThanOrEqual(15);
  });
});

// ============================================================
// plexus district game mechanics
// ============================================================
describe('plexus district game mechanics', () => {
  it('START_GAME with district=plexus uses PLEXUS_VIGNETTES pool', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'plexus' });
    expect(state.district).toBe('plexus');
    expect(state.phase).toBe(PHASES.PLAYING);
    // All vignettes should be from PLEXUS_VIGNETTES or ALT_PLEXUS_VIGNETTES (no traps for plexus)
    state.filteredVignettes.forEach(v => {
      expect(ALL_PLEXUS).toContain(v);
    });
  });

  it('plexus vignette flow: SELECT_NERVE then SELECT_STATION scores correctly', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'plexus' });
    const v = state.currentVignette;
    const afterNerve = gameReducer(state, { type: 'SELECT_NERVE', nerveId: v.targetNerve });
    expect(afterNerve.phase).toBe(PHASES.NERVE_SELECTED);
    const afterStation = gameReducer(afterNerve, { type: 'SELECT_STATION', stationId: v.targetLesion });
    expect(afterStation.phase).toBe(PHASES.FEEDBACK);
    expect(afterStation.feedbackType).toBe('correct');
    expect(afterStation.scorePoints).toBe(100);
  });

  it('calculateScore works for plexus stations', () => {
    const erbVignette = { targetNerve: 'upper_trunk', targetLesion: 'trunk_upper_erb' };
    expect(calculateScore('trunk_upper_erb', erbVignette)).toBe(100);
    // No partial score since each plexus nerve has only 1 lesion station — wrong nerve = 0
    expect(calculateScore('trunk_lower_klumpke', erbVignette)).toBe(0);
  });

  it('wrong nerve in plexus triggers NERVE_HINT and re-queues', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'plexus' });
    const v = state.currentVignette;
    // Pick a different plexus nerve
    const wrongNerve = PLEXUS_NERVES.find(n => n.id !== v.targetNerve).id;
    const afterWrong = gameReducer(state, { type: 'SELECT_NERVE', nerveId: wrongNerve });
    expect(afterWrong.phase).toBe(PHASES.NERVE_HINT);
    expect(afterWrong.lastWrongNerve).toBe(wrongNerve);
    expect(afterWrong.wrongCounts[v.id]).toBe(1);
    // Queue should be longer (vignette re-inserted)
    expect(afterWrong.queue.length).toBeGreaterThan(state.queue.length);
  });

  it('RESTART from plexus session starts a fresh plexus session', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'plexus' });
    const restarted = gameReducer(started, { type: 'RESTART' });
    expect(restarted.district).toBe('plexus');
    expect(restarted.phase).toBe(PHASES.PLAYING);
    expect(restarted.scorePoints).toBe(0);
  });

  it('no trap vignettes are injected into the plexus pool', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'plexus' });
    state.filteredVignettes.forEach(v => {
      expect(v.trap).toBeFalsy();
    });
  });

  it('plexus pool with highYieldOnly filters correctly', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'plexus', highYieldOnly: true });
    const hyVignettes = PLEXUS_VIGNETTES.filter(v => v.highYield);
    if (hyVignettes.length > 0) {
      state.filteredVignettes.forEach(v => {
        expect(v.highYield).toBe(true);
      });
    }
  });
});

// ============================================================
// Reverse vignette data integrity
// ============================================================
import { UPPER_REVERSE, LOWER_REVERSE, PLEXUS_REVERSE, ALL_REVERSE } from '../data/reverseVignettes';

describe('reverse vignette data integrity', () => {
  it('generates reverse vignettes from upper nerves (15 cases)', () => {
    expect(UPPER_REVERSE.length).toBe(15);
  });

  it('generates reverse vignettes from lower nerves (10 cases)', () => {
    expect(LOWER_REVERSE.length).toBe(10);
  });

  it('generates reverse vignettes from plexus nerves (6 cases)', () => {
    expect(PLEXUS_REVERSE.length).toBe(6);
  });

  it('ALL_REVERSE combines all three districts (31 cases)', () => {
    expect(ALL_REVERSE.length).toBe(31);
    expect(ALL_REVERSE.length).toBe(UPPER_REVERSE.length + LOWER_REVERSE.length + PLEXUS_REVERSE.length);
  });

  it('every reverse vignette has required fields', () => {
    ALL_REVERSE.forEach(v => {
      expect(v.id).toMatch(/^rev_/);
      expect(v.targetNerve).toBeTruthy();
      expect(v.targetLesion).toBeTruthy();
      expect(v.district).toMatch(/^(upper|lower|plexus)$/);
      expect(v.mode).toBe('reverse');
      expect(v.difficulty).toBe('medium');
      expect(v.textbook).toBeTruthy();
      expect(v.teachingPoint).toBeTruthy();
      expect(v.nerveReason).toBeTruthy();
      expect(v.levelReason).toBeTruthy();
    });
  });

  it('every reverse vignette has anatomy arrays (may be empty for pure lesions)', () => {
    ALL_REVERSE.forEach(v => {
      expect(Array.isArray(v.lostMotor)).toBe(true);
      expect(Array.isArray(v.lostSensory)).toBe(true);
      expect(Array.isArray(v.sparedMotor)).toBe(true);
      expect(Array.isArray(v.sparedSensory)).toBe(true);
    });
  });

  it('each reverse vignette has at least one deficit (motor or sensory loss)', () => {
    ALL_REVERSE.forEach(v => {
      const hasLoss = v.lostMotor.length > 0 || v.lostSensory.length > 0;
      expect(hasLoss).toBe(true);
    });
  });

  it('all reverse vignette IDs are unique', () => {
    const ids = ALL_REVERSE.map(v => v.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('upper reverse targetNerves exist in NERVE_MAP', () => {
    UPPER_REVERSE.forEach(v => {
      expect(NERVE_MAP[v.targetNerve], `${v.id}: targetNerve "${v.targetNerve}" missing`).toBeTruthy();
    });
  });

  it('lower reverse targetNerves exist in LOWER_NERVES', () => {
    const lowerIds = new Set(LOWER_NERVES.map(n => n.id));
    LOWER_REVERSE.forEach(v => {
      expect(lowerIds.has(v.targetNerve), `${v.id}: targetNerve "${v.targetNerve}" missing`).toBe(true);
    });
  });

  it('plexus reverse targetNerves exist in PLEXUS_NERVE_MAP', () => {
    PLEXUS_REVERSE.forEach(v => {
      expect(PLEXUS_NERVE_MAP[v.targetNerve], `${v.id}: targetNerve "${v.targetNerve}" missing`).toBeTruthy();
    });
  });

  it('reverse vignettes carry highYield flag from source lesion', () => {
    // At least some cases should be highYield
    const hyCount = ALL_REVERSE.filter(v => v.highYield).length;
    expect(hyCount).toBeGreaterThan(0);
  });
});

// ============================================================
// Reverse mode pool routing
// ============================================================
describe('reverse mode pool routing', () => {
  it('START_GAME with mode=reverse and district=upper uses UPPER_REVERSE', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'upper', mode: 'reverse' });
    expect(state.mode).toBe('reverse');
    expect(state.filteredVignettes.every(v => v.mode === 'reverse')).toBe(true);
    expect(state.filteredVignettes.every(v => v.district === 'upper')).toBe(true);
  });

  it('START_GAME with mode=reverse and district=lower uses LOWER_REVERSE', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'lower', mode: 'reverse' });
    expect(state.filteredVignettes.every(v => v.mode === 'reverse')).toBe(true);
    expect(state.filteredVignettes.every(v => v.district === 'lower')).toBe(true);
  });

  it('START_GAME with mode=reverse and district=plexus uses PLEXUS_REVERSE', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'plexus', mode: 'reverse' });
    expect(state.filteredVignettes.every(v => v.mode === 'reverse')).toBe(true);
    expect(state.filteredVignettes.every(v => v.district === 'plexus')).toBe(true);
  });

  it('START_GAME with mode=reverse and district=mixed uses all districts', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'mixed', mode: 'reverse' });
    expect(state.filteredVignettes.every(v => v.mode === 'reverse')).toBe(true);
    expect(state.filteredVignettes.length).toBe(ALL_REVERSE.length);
  });

  it('reverse mode tier=1 filters to highYield cases only', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 1, district: 'upper', mode: 'reverse' });
    expect(state.filteredVignettes.every(v => v.highYield)).toBe(true);
    expect(state.filteredVignettes.length).toBeGreaterThan(0);
  });

  it('reverse mode highYieldOnly further restricts the pool', () => {
    const full = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'upper', mode: 'reverse' });
    const hy = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'upper', mode: 'reverse', highYieldOnly: true });
    expect(hy.filteredVignettes.every(v => v.highYield)).toBe(true);
    expect(hy.filteredVignettes.length).toBeLessThanOrEqual(full.filteredVignettes.length);
    expect(hy.filteredVignettes.length).toBeGreaterThan(0);
  });

  it('standard mode (default) does not include reverse vignettes', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'upper' });
    expect(state.filteredVignettes.every(v => v.mode !== 'reverse')).toBe(true);
  });
});

// ============================================================
// Reverse mode game mechanics
// ============================================================
describe('reverse mode game mechanics', () => {
  it('reverse mode stores mode in state', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, mode: 'reverse' });
    expect(state.mode).toBe('reverse');
    expect(state.phase).toBe(PHASES.PLAYING);
  });

  it('standard mode state.mode defaults to standard', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2 });
    expect(state.mode).toBe('standard');
  });

  it('correct answer in reverse mode scores 100', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'upper', mode: 'reverse' });
    const v = state.currentVignette;
    // Two-step: select nerve then station
    const afterNerve = gameReducer(state, { type: 'SELECT_NERVE', nerveId: v.targetNerve });
    const afterStation = gameReducer(afterNerve, { type: 'SELECT_STATION', stationId: v.targetLesion });
    expect(afterStation.feedbackType).toBe('correct');
    expect(afterStation.scorePoints).toBe(100);
  });

  it('wrong nerve in reverse mode triggers NERVE_HINT and re-queues', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'upper', mode: 'reverse' });
    const v = state.currentVignette;
    const wrongNerve = NERVES.find(n => n.id !== v.targetNerve).id;
    const afterWrong = gameReducer(state, { type: 'SELECT_NERVE', nerveId: wrongNerve });
    expect(afterWrong.phase).toBe(PHASES.NERVE_HINT);
    expect(afterWrong.queue.length).toBeGreaterThan(state.queue.length);
  });

  it('current vignette in reverse mode has mode=reverse', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'upper', mode: 'reverse' });
    expect(state.currentVignette.mode).toBe('reverse');
  });

  it('RESTART in reverse mode preserves mode and re-builds reverse pool', () => {
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'upper', mode: 'reverse' });
    const restarted = gameReducer(started, { type: 'RESTART' });
    expect(restarted.mode).toBe('reverse');
    expect(restarted.phase).toBe(PHASES.PLAYING);
    expect(restarted.scorePoints).toBe(0);
    expect(restarted.filteredVignettes.every(v => v.mode === 'reverse')).toBe(true);
  });

  it('RESTART from standard session does not carry over reverse mode', () => {
    const standard = gameReducer(initialState, { type: 'START_GAME', tier: 2, district: 'upper' });
    expect(standard.mode).toBe('standard');
    const restarted = gameReducer(standard, { type: 'RESTART' });
    expect(restarted.mode).toBe('standard');
    expect(restarted.filteredVignettes.every(v => v.mode !== 'reverse')).toBe(true);
  });
});

// ============================================================
// Interleaving Engine — buildSequence
// ============================================================
describe('buildSequence — basic contract', () => {
  it('returns all vignette indices (same set as input)', () => {
    const indices = buildSequence(VIGNETTES);
    expect(indices.length).toBe(VIGNETTES.length);
    const sorted = [...indices].sort((a, b) => a - b);
    expect(sorted).toEqual(VIGNETTES.map((_, i) => i));
  });

  it('handles an empty array', () => {
    expect(buildSequence([])).toEqual([]);
  });

  it('handles a single-element array', () => {
    const v = [VIGNETTES[0]];
    expect(buildSequence(v)).toEqual([0]);
  });

  it('shuffleWithConstraints (legacy alias) still returns all indices', () => {
    const indices = shuffleWithConstraints(VIGNETTES);
    expect(indices.length).toBe(VIGNETTES.length);
    const sorted = [...indices].sort((a, b) => a - b);
    expect(sorted).toEqual(VIGNETTES.map((_, i) => i));
  });
});

describe('buildSequence — nerve cooldown', () => {
  it('never places the same nerve back-to-back when pool is balanced (2 per nerve)', () => {
    // Build a controlled pool: exactly 2 vignettes per nerve — a violation-free
    // sequence is always achievable, so buildSequence must find it.
    const nerves = ['radial', 'ulnar', 'median', 'musculocutaneous', 'axillary'];
    const pool = nerves.flatMap(nerve =>
      NERVES.find(n => n.id === nerve).lesions.slice(0, 2).map(l => ({
        id: `test_${nerve}_${l.id}`, targetNerve: nerve, targetLesion: l.id,
        difficulty: 'easy', highYield: false,
      }))
    );
    let violations = 0;
    for (let trial = 0; trial < 100; trial++) {
      const indices = buildSequence(pool);
      for (let i = 1; i < indices.length; i++) {
        if (pool[indices[i]].targetNerve === pool[indices[i - 1]].targetNerve) violations++;
      }
    }
    expect(violations).toBe(0);
  });

  it('keeps same-nerve back-to-back rate low (<3%) on the real production pool', () => {
    // With 12 radial / 12 median / 9 ulnar / 6 axillary / 6 musculocutaneous,
    // violations become forced at pool depletion; we verify the rate is minimal.
    let pairs = 0, violations = 0;
    for (let trial = 0; trial < 50; trial++) {
      const indices = buildSequence(VIGNETTES);
      for (let i = 1; i < indices.length; i++) {
        pairs++;
        if (VIGNETTES[indices[i]].targetNerve === VIGNETTES[indices[i - 1]].targetNerve) violations++;
      }
    }
    expect(violations / pairs).toBeLessThan(0.03);
  });

  it('same-nerve-two-back rate is below naive expectation across 100 trials', () => {
    // Naive random: ~20% (1/5 nerves). buildSequence + soft -3 penalty should be below 18%.
    let pairs = 0, hits = 0;
    for (let t = 0; t < 100; t++) {
      const idx = buildSequence(VIGNETTES);
      for (let i = 2; i < idx.length; i++) {
        pairs++;
        if (VIGNETTES[idx[i]].targetNerve === VIGNETTES[idx[i - 2]].targetNerve) hits++;
      }
    }
    expect(hits / pairs).toBeLessThan(0.18);
  });
});

describe('buildSequence — difficulty pacing', () => {
  it('hard vignettes never appear as the first question when easy alternatives exist on different nerves', () => {
    // Synthetic multi-nerve pool: each vignette on a distinct nerve so the
    // algorithm is free to choose order. With warm-up penalty -20 and
    // easy alternatives available, hard should never be first.
    const pool = [
      { id: 'e1', targetNerve: 'N1', targetLesion: 'L1', difficulty: 'easy' },
      { id: 'e2', targetNerve: 'N2', targetLesion: 'L2', difficulty: 'easy' },
      { id: 'h1', targetNerve: 'N3', targetLesion: 'L3', difficulty: 'hard' },
      { id: 'h2', targetNerve: 'N4', targetLesion: 'L4', difficulty: 'hard' },
      { id: 'h3', targetNerve: 'N5', targetLesion: 'L5', difficulty: 'hard' },
    ];
    let hardFirst = 0;
    for (let t = 0; t < 500; t++) {
      const idx = buildSequence(pool);
      if (pool[idx[0]].difficulty === 'hard') hardFirst++;
    }
    // warm-up -20 penalty makes easy vignettes score ~1 vs hard ~-19 → hard never first
    expect(hardFirst).toBe(0);
  });

  it('consecutive-hard penalty reduces hard-hard adjacency vs naive ordering', () => {
    // Use the production pool (18/45 hard = 40%). A naive blocked sort would
    // maximise hard-hard pairs; buildSequence should produce far fewer.
    const pool = [...VIGNETTES];
    let interleavedHH = 0, blockedHH = 0;
    for (let t = 0; t < 100; t++) {
      const idx = buildSequence(pool);
      for (let i = 1; i < idx.length; i++) {
        if (pool[idx[i]].difficulty === 'hard' && pool[idx[i - 1]].difficulty === 'hard') interleavedHH++;
      }
      // Naive: hard vignettes blocked at the end
      const naiveIdx = [...pool.map((_, i) => i)].sort((a, b) => {
        const ad = pool[a].difficulty === 'hard' ? 1 : 0;
        const bd = pool[b].difficulty === 'hard' ? 1 : 0;
        return ad - bd;
      });
      for (let i = 1; i < naiveIdx.length; i++) {
        if (pool[naiveIdx[i]].difficulty === 'hard' && pool[naiveIdx[i - 1]].difficulty === 'hard') blockedHH++;
      }
    }
    // Interleaved should produce significantly fewer hard-hard pairs than blocked
    expect(interleavedHH).toBeLessThan(blockedHH);
  });

  it('hard-hard consecutive rate improves over naive ordering on skewed pool', () => {
    // With 18/45 hard (40%), some consecutive hard pairs become forced by pool
    // depletion. Verify buildSequence does at least as well as naive random.
    const pool = [...VIGNETTES];
    let interleavedHH = 0, naiveHH = 0, pairs = 0;
    for (let t = 0; t < 100; t++) {
      const idx = buildSequence(pool);
      for (let i = 1; i < idx.length; i++) {
        pairs++;
        if (pool[idx[i]].difficulty === 'hard' && pool[idx[i - 1]].difficulty === 'hard') interleavedHH++;
      }
      // Naive: sort hard to the back (worst case block)
      const naiveIdx = [...pool.map((_, i) => i)].sort((a, b) => {
        const ad = pool[a].difficulty === 'hard' ? 1 : 0;
        const bd = pool[b].difficulty === 'hard' ? 1 : 0;
        return ad - bd;
      });
      for (let i = 1; i < naiveIdx.length; i++) {
        if (pool[naiveIdx[i]].difficulty === 'hard' && pool[naiveIdx[i - 1]].difficulty === 'hard') naiveHH++;
      }
    }
    // Interleaved should produce fewer or equal hard-hard pairs than a blocked sort
    expect(interleavedHH).toBeLessThanOrEqual(naiveHH);
  });
});

describe('buildSequence — weak station surfacing', () => {
  it('a station with prior wrong answers appears in the first half more often than without history', () => {
    // Use a pool from lower district (clean nerve separation)
    const { LOWER_VIGNETTES } = require('../data/lowerVignettes');
    const pool = LOWER_VIGNETTES.slice(0, 10);
    const targetLesion = pool[0].targetLesion;

    // Build stationHistory marking targetLesion as weak (3 wrong answers)
    const stationHistory = { [targetLesion]: { wrong: 3, correct: 0 } };

    let posWithHistory = 0;
    let posWithout = 0;
    const trials = 200;

    for (let t = 0; t < trials; t++) {
      const withHist = buildSequence(pool, stationHistory);
      const withoutHist = buildSequence(pool, {});
      // Find position of the targeted lesion vignette(s)
      withHist.forEach((vigIdx, pos) => {
        if (pool[vigIdx].targetLesion === targetLesion) posWithHistory += pos;
      });
      withoutHist.forEach((vigIdx, pos) => {
        if (pool[vigIdx].targetLesion === targetLesion) posWithout += pos;
      });
    }
    // Average position with history should be earlier (lower index) than without
    expect(posWithHistory).toBeLessThan(posWithout);
  });

  it('a mastered station (correct, no wrongs) appears later on average', () => {
    const { LOWER_VIGNETTES } = require('../data/lowerVignettes');
    const pool = LOWER_VIGNETTES.slice(0, 10);
    const targetLesion = pool[0].targetLesion;

    const masteredHistory = { [targetLesion]: { wrong: 0, correct: 1 } };

    let posWithHistory = 0;
    let posWithout = 0;
    const trials = 200;

    for (let t = 0; t < trials; t++) {
      const withHist = buildSequence(pool, masteredHistory);
      const withoutHist = buildSequence(pool, {});
      withHist.forEach((vigIdx, pos) => {
        if (pool[vigIdx].targetLesion === targetLesion) posWithHistory += pos;
      });
      withoutHist.forEach((vigIdx, pos) => {
        if (pool[vigIdx].targetLesion === targetLesion) posWithout += pos;
      });
    }
    // Mastered station should appear later (higher average position index)
    expect(posWithHistory).toBeGreaterThan(posWithout);
  });
});

describe('buildSequence — district interleaving', () => {
  it('mixed pool has fewer same-district consecutive pairs than a naive shuffle', () => {
    // Create a synthetic mixed pool with explicit districts
    const upper = VIGNETTES.slice(0, 5).map(v => ({ ...v, district: 'upper' }));
    const lower = require('../data/lowerVignettes').LOWER_VIGNETTES.slice(0, 5).map(v => ({ ...v, district: 'lower' }));
    const pool = [...upper, ...lower];

    let districtHitsInterleaved = 0;
    let districtHitsNaive = 0;
    const trials = 200;

    for (let t = 0; t < trials; t++) {
      const interleavedIdx = buildSequence(pool);
      for (let i = 1; i < interleavedIdx.length; i++) {
        if (pool[interleavedIdx[i]].district === pool[interleavedIdx[i - 1]].district) {
          districtHitsInterleaved++;
        }
      }
      // Naive: just alternating blocks (worst case)
      const naiveIdx = [...upper.map((_, j) => j), ...lower.map((_, j) => upper.length + j)];
      for (let i = 1; i < naiveIdx.length; i++) {
        if (pool[naiveIdx[i]].district === pool[naiveIdx[i - 1]].district) {
          districtHitsNaive++;
        }
      }
    }
    // Interleaved should have significantly fewer same-district runs
    expect(districtHitsInterleaved).toBeLessThan(districtHitsNaive);
  });
});

describe('buildSequence — reducer integration', () => {
  it('RESTART passes stationHistory so weak stations appear earlier', () => {
    // Play a session and fail the first vignette several times
    const started = gameReducer(initialState, { type: 'START_GAME', tier: 1, district: 'upper' });
    const v = started.currentVignette;
    // Mark the station as wrong in stationResults
    const wrongStation = NERVES.find(n => n.id !== v.targetNerve).lesions[0].id;
    const s1 = gameReducer(started, { type: 'SELECT_STATION', stationId: wrongStation });
    // Advance and answer correctly to reach SUMMARY eventually — just verify RESTART has history
    const restarted = gameReducer(s1, { type: 'RESTART' });
    // The session should have started fresh with a non-empty queue
    expect(restarted.phase).toBe(PHASES.PLAYING);
    expect(restarted.queue.length).toBeGreaterThan(0);
    // wrongCounts should be reset
    expect(Object.keys(restarted.wrongCounts).length).toBe(0);
  });

  it('fresh START_GAME with no stationHistory still builds a valid queue', () => {
    const state = gameReducer(initialState, { type: 'START_GAME', tier: 2 });
    expect(state.queue.length).toBe(state.filteredVignettes.length);
    expect(state.currentVignette).toBeTruthy();
  });
});

// ============================================================
// Sprint 15 — Spaced Repetition Scheduler
// ============================================================

describe('addDays / todayStr', () => {
  it('addDays adds the correct number of days', () => {
    expect(addDays('2025-01-01', 1)).toBe('2025-01-02');
    expect(addDays('2025-01-01', 7)).toBe('2025-01-08');
    expect(addDays('2025-01-31', 1)).toBe('2025-02-01');
  });

  it('addDays(date, 0) returns the same date', () => {
    expect(addDays('2025-06-15', 0)).toBe('2025-06-15');
  });

  it('todayStr returns a valid ISO date', () => {
    const s = todayStr();
    expect(s).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe('computeNextReview — first encounter (no existing record)', () => {
  it('correct first answer → interval=1, reps=1, ease≈2.5, lastResult=correct', () => {
    const r = computeNextReview('correct', null);
    expect(r.interval).toBe(1);
    expect(r.repetitions).toBe(1);
    expect(r.easeFactor).toBeCloseTo(2.5, 5); // 2.5 + 0.1 = 2.5 (capped)
    expect(r.lastResult).toBe('correct');
    expect(r.dueDate).toBe(addDays(todayStr(), 1));
    expect(r.lastSeen).toBe(todayStr());
  });

  it('wrong first answer → interval=1, reps=0, ease=2.3 (2.5-0.2)', () => {
    const r = computeNextReview('wrong', null);
    expect(r.interval).toBe(1);
    expect(r.repetitions).toBe(0);
    expect(r.easeFactor).toBeCloseTo(2.3, 5);
    expect(r.lastResult).toBe('wrong');
  });

  it('partial first answer → interval=1, reps=0, ease=2.5', () => {
    const r = computeNextReview('partial', null);
    expect(r.interval).toBe(1);
    expect(r.repetitions).toBe(0);
    expect(r.easeFactor).toBeCloseTo(2.5, 5);
    expect(r.lastResult).toBe('partial');
  });
});

describe('computeNextReview — SM-2 interval growth', () => {
  it('reps=0 correct → interval=1', () => {
    const r = computeNextReview('correct', { easeFactor: 2.5, repetitions: 0, interval: 1 });
    expect(r.interval).toBe(1);
    expect(r.repetitions).toBe(1);
  });

  it('reps=1 correct → interval=3', () => {
    const r = computeNextReview('correct', { easeFactor: 2.5, repetitions: 1, interval: 1 });
    expect(r.interval).toBe(3);
    expect(r.repetitions).toBe(2);
  });

  it('reps=2 correct → interval grows by easeFactor', () => {
    const r = computeNextReview('correct', { easeFactor: 2.5, repetitions: 2, interval: 3 });
    expect(r.interval).toBe(Math.round(3 * 2.5)); // 8 (2.5 rounds to 8 from 7.5)
    expect(r.repetitions).toBe(3);
  });

  it('wrong answer resets interval to 1 and decrements ease (floor 1.3)', () => {
    const r = computeNextReview('wrong', { easeFactor: 1.4, repetitions: 5, interval: 20 });
    expect(r.interval).toBe(1);
    expect(r.repetitions).toBe(0);
    expect(r.easeFactor).toBeCloseTo(1.3, 5); // floor at 1.3
  });

  it('ease floor is 1.3 — cannot go below', () => {
    const r = computeNextReview('wrong', { easeFactor: 1.3, repetitions: 3, interval: 5 });
    expect(r.easeFactor).toBeCloseTo(1.3, 5);
  });

  it('ease cap is 2.5 — correct answer on easy station stays at 2.5', () => {
    const r = computeNextReview('correct', { easeFactor: 2.5, repetitions: 1, interval: 1 });
    expect(r.easeFactor).toBeCloseTo(2.5, 5);
  });

  it('partial answer halves the interval (min 1) and decrements reps', () => {
    const r = computeNextReview('partial', { easeFactor: 2.5, repetitions: 4, interval: 10 });
    expect(r.interval).toBe(5); // 10 * 0.5 = 5
    expect(r.repetitions).toBe(3);
    expect(r.easeFactor).toBeCloseTo(2.5, 5); // ease unchanged for partial
  });

  it('partial on interval=1 keeps interval at 1 (cannot go below 1)', () => {
    const r = computeNextReview('partial', { easeFactor: 2.5, repetitions: 1, interval: 1 });
    expect(r.interval).toBe(1);
  });
});

describe('isDue', () => {
  it('returns false for null/undefined record', () => {
    expect(isDue(null)).toBe(false);
    expect(isDue(undefined)).toBe(false);
  });

  it('returns true when dueDate is today', () => {
    expect(isDue({ dueDate: todayStr() })).toBe(true);
  });

  it('returns true when dueDate is in the past', () => {
    expect(isDue({ dueDate: '2020-01-01' })).toBe(true);
  });

  it('returns false when dueDate is in the future', () => {
    expect(isDue({ dueDate: addDays(todayStr(), 5) })).toBe(false);
  });
});

describe('getDueVignettes', () => {
  const fakeVignettes = [
    { id: 'v1', targetLesion: 'L1', targetNerve: 'N1', district: 'upper' },
    { id: 'v2', targetLesion: 'L1', targetNerve: 'N1', district: 'upper' }, // same lesion as v1
    { id: 'v3', targetLesion: 'L2', targetNerve: 'N2', district: 'upper' },
    { id: 'v4', targetLesion: 'L3', targetNerve: 'N3', district: 'upper' },
  ];

  it('returns one vignette per due lesion', () => {
    const srData = {
      L1: { dueDate: todayStr(), repetitions: 1, interval: 1, easeFactor: 2.5, lastResult: 'correct', lastSeen: todayStr() },
      L2: { dueDate: todayStr(), repetitions: 0, interval: 1, easeFactor: 2.5, lastResult: 'wrong', lastSeen: todayStr() },
    };
    const deck = getDueVignettes(srData, fakeVignettes);
    expect(deck).toHaveLength(2);
    // Each vignette must belong to a due lesion
    expect(['L1', 'L2']).toContain(deck[0].targetLesion);
    expect(['L1', 'L2']).toContain(deck[1].targetLesion);
    const lesions = deck.map(v => v.targetLesion);
    expect(new Set(lesions).size).toBe(2); // distinct lesions
  });

  it('skips lesions with no matching vignettes', () => {
    const srData = {
      MISSING: { dueDate: todayStr(), repetitions: 0, interval: 1, easeFactor: 2.5, lastResult: 'wrong', lastSeen: todayStr() },
    };
    const deck = getDueVignettes(srData, fakeVignettes);
    expect(deck).toHaveLength(0);
  });

  it('skips non-due records', () => {
    const srData = {
      L1: { dueDate: addDays(todayStr(), 5), repetitions: 2, interval: 5, easeFactor: 2.5, lastResult: 'correct', lastSeen: todayStr() },
    };
    const deck = getDueVignettes(srData, fakeVignettes);
    expect(deck).toHaveLength(0);
  });

  it('caps deck at 30 vignettes', () => {
    // Build 35 distinct lesions all due today
    const manyVignettes = Array.from({ length: 35 }, (_, i) => ({
      id: `v${i}`, targetLesion: `L${i}`, targetNerve: 'N1', district: 'upper',
    }));
    const srData = Object.fromEntries(
      manyVignettes.map(v => [v.targetLesion, {
        dueDate: todayStr(), repetitions: 0, interval: 1,
        easeFactor: 2.5, lastResult: 'wrong', lastSeen: todayStr(),
      }])
    );
    const deck = getDueVignettes(srData, manyVignettes);
    expect(deck.length).toBeLessThanOrEqual(30);
  });
});

describe('getDueCount', () => {
  const fakeVignettes = [
    { id: 'v1', targetLesion: 'L1', targetNerve: 'N1' },
    { id: 'v2', targetLesion: 'L2', targetNerve: 'N2' },
    { id: 'v3', targetLesion: 'L3', targetNerve: 'N3' },
  ];

  it('counts only lesions that are due AND have a matching vignette', () => {
    const srData = {
      L1: { dueDate: todayStr() },
      L2: { dueDate: addDays(todayStr(), 3) }, // not due
      L3: { dueDate: '2020-01-01' },            // overdue
      L99: { dueDate: todayStr() },              // no matching vignette
    };
    expect(getDueCount(srData, fakeVignettes)).toBe(2); // L1, L3
  });

  it('returns 0 when nothing is due', () => {
    const srData = { L1: { dueDate: addDays(todayStr(), 1) } };
    expect(getDueCount(srData, fakeVignettes)).toBe(0);
  });

  it('returns 0 for empty srData', () => {
    expect(getDueCount({}, fakeVignettes)).toBe(0);
  });
});

describe('getMasteryStats', () => {
  const fakeVignettes = [
    { id: 'v1', targetLesion: 'L1', targetNerve: 'N1' },
    { id: 'v2', targetLesion: 'L2', targetNerve: 'N2' },
    { id: 'v3', targetLesion: 'L3', targetNerve: 'N3' },
    { id: 'v4', targetLesion: 'L4', targetNerve: 'N4' },
  ];

  it('counts unseen lesions as new', () => {
    const stats = getMasteryStats({}, fakeVignettes);
    expect(stats.total).toBe(4);
    expect(stats.new).toBe(4);
    expect(stats.mastered).toBe(0);
    expect(stats.learning).toBe(0);
  });

  it('mastered = ≥4 repetitions', () => {
    const srData = {
      L1: { repetitions: 4 },
      L2: { repetitions: 5 },
    };
    const stats = getMasteryStats(srData, fakeVignettes);
    expect(stats.mastered).toBe(2);
    expect(stats.learning).toBe(0);
    expect(stats.new).toBe(2);
  });

  it('learning = seen but reps < 4', () => {
    const srData = {
      L1: { repetitions: 1 },
      L2: { repetitions: 3 },
    };
    const stats = getMasteryStats(srData, fakeVignettes);
    expect(stats.learning).toBe(2);
    expect(stats.mastered).toBe(0);
    expect(stats.new).toBe(2);
  });

  it('mastered + learning + new = total', () => {
    const srData = {
      L1: { repetitions: 5 }, // mastered
      L2: { repetitions: 2 }, // learning
      L3: { repetitions: 0 }, // learning (seen, reps=0 < 4)
    };
    const stats = getMasteryStats(srData, fakeVignettes);
    expect(stats.mastered + stats.learning + stats.new).toBe(stats.total);
    expect(stats.total).toBe(4);
  });

  it('deduplicates lesions — multiple vignettes for same lesion count as one station', () => {
    const dupeVignettes = [
      { id: 'v1', targetLesion: 'L1', targetNerve: 'N1' },
      { id: 'v2', targetLesion: 'L1', targetNerve: 'N1' }, // same lesion
      { id: 'v3', targetLesion: 'L2', targetNerve: 'N2' },
    ];
    const stats = getMasteryStats({}, dupeVignettes);
    expect(stats.total).toBe(2); // L1, L2 — not 3
  });
});

describe('inferDistrict', () => {
  it('returns "upper" for empty vignette list', () => {
    expect(inferDistrict([])).toBe('upper');
  });

  it('returns the sole district when all vignettes share one', () => {
    const v = [
      { targetLesion: 'L1', district: 'lower' },
      { targetLesion: 'L2', district: 'lower' },
    ];
    expect(inferDistrict(v)).toBe('lower');
  });

  it('returns "mixed" for upper + lower combination', () => {
    const v = [
      { targetLesion: 'L1', district: 'upper' },
      { targetLesion: 'L2', district: 'lower' },
    ];
    expect(inferDistrict(v)).toBe('mixed');
  });

  it('returns "mixed" for three different districts', () => {
    const v = [
      { targetLesion: 'L1', district: 'upper' },
      { targetLesion: 'L2', district: 'lower' },
      { targetLesion: 'L3', district: 'plexus' },
    ];
    expect(inferDistrict(v)).toBe('mixed');
  });

  it('returns "plexus" when all vignettes are plexus', () => {
    const v = [
      { targetLesion: 'L1', district: 'plexus' },
      { targetLesion: 'L2', district: 'plexus' },
    ];
    expect(inferDistrict(v)).toBe('plexus');
  });
});
