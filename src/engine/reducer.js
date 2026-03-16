import { VIGNETTES } from '../data/vignettes.js';
import { LOWER_VIGNETTES } from '../data/lowerVignettes.js';
import { TRAP_VIGNETTES } from '../data/trapVignettes.js';
import { PLEXUS_VIGNETTES } from '../data/plexusVignettes.js';
import { UPPER_REVERSE, LOWER_REVERSE, PLEXUS_REVERSE, ALL_REVERSE } from '../data/reverseVignettes.js';
import { UPPER_POWER_GRID, LOWER_POWER_GRID, PLEXUS_POWER_GRID, ALL_POWER_GRID } from '../data/powerGridVignettes.js';
import { ALT_LOWER_VIGNETTES, ALT_PLEXUS_VIGNETTES } from '../data/altVignettes.js';
import { buildSequence, calculateScore } from './queue.js';
import { TIERS } from './storage.js';

// Combined vignette pool for mixed mode (upper + lower; plexus is its own district)
// Alt vignettes merged in — same format, different IDs
const ALL_LOWER_VIGNETTES = [...LOWER_VIGNETTES, ...ALT_LOWER_VIGNETTES];
const ALL_PLEXUS_VIGNETTES = [...PLEXUS_VIGNETTES, ...ALT_PLEXUS_VIGNETTES];
const ALL_VIGNETTES = [...VIGNETTES, ...ALL_LOWER_VIGNETTES];

// Build district-filtered vignette pools, injecting trap cases at Tier 2+
// customPool bypasses all filtering — used for Drill Misses mode
// mode = 'standard' | 'reverse' | 'powergrid'
function getPool(district, tier, highYieldOnly = false, customPool = null, mode = 'standard') {
  if (customPool) return customPool;

  // ── Power Grid mode: raw deficit table, no narrative ──────────
  if (mode === 'powergrid') {
    const source = district === 'upper'  ? UPPER_POWER_GRID
                 : district === 'lower'  ? LOWER_POWER_GRID
                 : district === 'plexus' ? PLEXUS_POWER_GRID
                 : ALL_POWER_GRID;
    if (highYieldOnly) {
      const hy = source.filter(v => v.highYield);
      return hy.length > 0 ? hy : source;
    }
    return source.length > 0 ? source : ALL_POWER_GRID;
  }

  // ── Reverse mode: serve auto-generated deficit-profile cases ──
  if (mode === 'reverse') {
    const source = district === 'upper'  ? UPPER_REVERSE
                 : district === 'lower'  ? LOWER_REVERSE
                 : district === 'plexus' ? PLEXUS_REVERSE
                 : ALL_REVERSE;
    // Tier 1 = high-yield only; Tier 2+ = all stations
    const pool = tier === 1 ? source.filter(v => v.highYield) : source;
    if (highYieldOnly) {
      const hy = pool.filter(v => v.highYield);
      return hy.length > 0 ? hy : pool;
    }
    return pool.length > 0 ? pool : source;
  }

  // ── Standard + Roots mode — same pool ────────────────────────
  const tierConfig = TIERS[tier] || TIERS[2];
  const source = district === 'upper' ? VIGNETTES
                : district === 'lower' ? ALL_LOWER_VIGNETTES
                : district === 'plexus' ? ALL_PLEXUS_VIGNETTES
                : ALL_VIGNETTES;
  const basePool = source.filter(v => tierConfig.difficulties.includes(v.difficulty));
  const pool = basePool.length > 0 ? basePool : source;
  let result = pool;
  if (tier >= 2) {
    const traps = TRAP_VIGNETTES.filter(t => district === 'mixed' || t.district === district);
    result = [...pool, ...traps];
  }
  if (highYieldOnly) {
    const hy = result.filter(v => v.highYield);
    return hy.length > 0 ? hy : result; // graceful fallback if filter empties pool
  }
  return result;
}

export const PHASES = { START: 'start', PLAYING: 'playing', NERVE_SELECTED: 'nerve_selected', NERVE_HINT: 'nerve_hint', FEEDBACK: 'feedback', SUMMARY: 'summary', BROWSE: 'browse' };

export const initialState = {
  phase: PHASES.START,
  tier: 2,
  district: 'upper',             // 'upper' | 'lower' | 'mixed' | 'plexus'
  mode: 'standard',              // 'standard' | 'reverse' | 'powergrid' | 'roots'
  timedMode: false,              // true = per-question countdown active
  timeLimit: 60,                 // seconds per question (0 = unlimited)
  highYieldOnly: false,          // true = pool filtered to highYield vignettes only
  isDrill: false,                // true = session is a targeted Drill Misses run
  filteredVignettes: VIGNETTES,  // vignette pool for this session (filtered by tier + district)
  queue: [],
  queueIndex: 0,
  currentVignette: null,
  selectedNerve: null,
  selectedStation: null,
  feedbackType: null,
  timedOut: false,               // true = last question expired before answer
  scorePoints: 0,
  maxPoints: 0,
  questionsAnswered: 0,
  streak: 0,
  bestStreak: 0,
  canProceed: false,
  wrongCounts: {},
  nerveStats: {},
  stationResults: {},   // { [targetLesion]: 'correct'|'partial'|'wrong' } — best result per station this session
  hintShown: false,
  wrongNerveAttempts: 0, // count of wrong nerve picks for current question
  lastWrongNerve: null,  // nerveId of the most recently mis-selected nerve (for hint visuals)
  sessionStartTime: null,     // Date.now() when session began
  questionStartTime: null,    // Date.now() when current question was shown
  questionTimes: [],           // array of ms durations per answered question
  selectedRoots: [],           // for roots mode: currently toggled root selections
};

export function gameReducer(state, action) {
  switch (action.type) {
    case 'START_GAME': {
      const tier = action.tier || 2;
      const district = action.district || 'upper';
      const mode = action.mode || 'standard';
      const timedMode = action.timedMode || false;
      const timeLimit = action.timeLimit ?? 60;
      const highYieldOnly = action.highYieldOnly || false;
      const customPool = action.customPool || null;
      const isDrill = !!customPool;
      const pool = getPool(district, tier, highYieldOnly, customPool, mode);
      const stationHistory = action.stationHistory || {};
      const queue = buildSequence(pool, stationHistory);
      const now = Date.now();
      return { ...initialState, phase: PHASES.PLAYING, tier, district, mode, timedMode, timeLimit, highYieldOnly, isDrill, filteredVignettes: pool, queue, queueIndex: 0, currentVignette: pool[queue[0]], sessionStartTime: now, questionStartTime: now, questionTimes: [] };
    }
    case 'SELECT_NERVE': {
      const targetNerve = state.currentVignette?.targetNerve;
      if (targetNerve && action.nerveId !== targetNerve) {
        // Wrong nerve — enter hint phase, track mistake, re-queue vignette
        const newWrongCounts = { ...state.wrongCounts };
        newWrongCounts[state.currentVignette.id] = (newWrongCounts[state.currentVignette.id] || 0) + 1;
        const nerveStats = { ...state.nerveStats };
        const ns = nerveStats[targetNerve] || { correct: 0, partial: 0, wrong: 0 };
        nerveStats[targetNerve] = { ...ns, wrong: ns.wrong + 1 };
        // Re-queue this vignette 3 positions ahead
        let newQueue = [...state.queue];
        const insertPos = Math.min(state.queueIndex + 3, newQueue.length);
        newQueue.splice(insertPos, 0, state.filteredVignettes.indexOf(state.currentVignette));
        return {
          ...state, phase: PHASES.NERVE_HINT,
          lastWrongNerve: action.nerveId,
          wrongNerveAttempts: state.wrongNerveAttempts + 1,
          wrongCounts: newWrongCounts, nerveStats, queue: newQueue,
        };
      }
      // Correct nerve — proceed to station selection
      return { ...state, phase: PHASES.NERVE_SELECTED, selectedNerve: action.nerveId };
    }
    case 'DISMISS_NERVE_HINT': {
      return { ...state, phase: PHASES.PLAYING, lastWrongNerve: null };
    }
    case 'SELECT_STATION': {
      const { stationId } = action;
      const v = state.currentVignette;
      const score = calculateScore(stationId, v);
      const feedbackType = score === 100 ? 'correct' : score === 60 ? 'partial' : 'wrong';
      const newWrongCounts = { ...state.wrongCounts };
      if (feedbackType !== 'correct') newWrongCounts[v.id] = (newWrongCounts[v.id] || 0) + 1;
      const newStreak = feedbackType === 'correct' ? state.streak + 1 : feedbackType === 'partial' ? state.streak : 0;
      const nerveStats = { ...state.nerveStats };
      const ns = nerveStats[v.targetNerve] || { correct: 0, partial: 0, wrong: 0 };
      nerveStats[v.targetNerve] = {
        correct: ns.correct + (feedbackType === 'correct' ? 1 : 0),
        partial: ns.partial + (feedbackType === 'partial' ? 1 : 0),
        wrong: ns.wrong + (feedbackType === 'wrong' ? 1 : 0),
      };
      let newQueue = [...state.queue];
      if (feedbackType !== 'correct') {
        const insertPos = Math.min(state.queueIndex + 3, newQueue.length);
        newQueue.splice(insertPos, 0, state.filteredVignettes.indexOf(v));
      }
      // Track best result per station (correct > partial > wrong)
      const RESULT_RANK = { correct: 2, partial: 1, wrong: 0 };
      const stationResults = { ...state.stationResults };
      const prev = stationResults[v.targetLesion];
      if (!prev || RESULT_RANK[feedbackType] > RESULT_RANK[prev]) {
        stationResults[v.targetLesion] = feedbackType;
      }
      const trapBonus = v.trap && feedbackType === 'correct' ? 20 : 0;
      const questionMax = v.trap ? 120 : 100;
      const qTime = state.questionStartTime ? Date.now() - state.questionStartTime : 0;
      return {
        ...state, phase: PHASES.FEEDBACK, selectedStation: stationId, feedbackType,
        scorePoints: state.scorePoints + score + trapBonus, maxPoints: state.maxPoints + questionMax,
        questionsAnswered: state.questionsAnswered + 1, streak: newStreak,
        bestStreak: Math.max(state.bestStreak, newStreak),
        canProceed: false, wrongCounts: newWrongCounts, nerveStats, stationResults, queue: newQueue,
        questionTimes: [...state.questionTimes, qTime],
      };
    }
    case 'TIMER_EXPIRED': {
      // Guard: only process if question is still active (prevents double-dispatch)
      if (state.phase !== PHASES.PLAYING && state.phase !== PHASES.NERVE_SELECTED) return state;
      const v = state.currentVignette;
      const newWrongCounts = { ...state.wrongCounts };
      newWrongCounts[v.id] = (newWrongCounts[v.id] || 0) + 1;
      const nerveStats = { ...state.nerveStats };
      const ns = nerveStats[v.targetNerve] || { correct: 0, partial: 0, wrong: 0 };
      nerveStats[v.targetNerve] = { ...ns, wrong: ns.wrong + 1 };
      let newQueue = [...state.queue];
      const insertPos = Math.min(state.queueIndex + 3, newQueue.length);
      newQueue.splice(insertPos, 0, state.filteredVignettes.indexOf(v));
      const stationResults = { ...state.stationResults };
      if (!stationResults[v.targetLesion] || stationResults[v.targetLesion] === 'wrong') {
        stationResults[v.targetLesion] = 'wrong';
      }
      const questionMax = v.trap ? 120 : 100;
      const qTime = state.questionStartTime ? Date.now() - state.questionStartTime : 0;
      return {
        ...state, phase: PHASES.FEEDBACK, selectedStation: null, feedbackType: 'wrong',
        timedOut: true,
        scorePoints: state.scorePoints, maxPoints: state.maxPoints + questionMax,
        questionsAnswered: state.questionsAnswered + 1, streak: 0,
        bestStreak: state.bestStreak,
        canProceed: false, wrongCounts: newWrongCounts, nerveStats, stationResults, queue: newQueue,
        questionTimes: [...state.questionTimes, qTime],
      };
    }
    case 'TOGGLE_ROOT': {
      const r = action.root;
      const already = state.selectedRoots.includes(r);
      return { ...state, selectedRoots: already ? state.selectedRoots.filter(x => x !== r) : [...state.selectedRoots, r] };
    }
    case 'SUBMIT_ROOTS': {
      // action.correctRoots: string[] of correct root labels computed in neurometro.jsx
      const { correctRoots } = action;
      const selected = state.selectedRoots;
      const correctSet = new Set(correctRoots);
      const selectedSet = new Set(selected);
      const matches = [...selectedSet].filter(r => correctSet.has(r)).length;
      const extra = [...selectedSet].filter(r => !correctSet.has(r)).length;
      // Exact match = correct; missing ≤1 and no extras = partial; else wrong
      let score, feedbackType;
      if (matches === correctRoots.length && extra === 0) {
        score = 100; feedbackType = 'correct';
      } else if (matches >= Math.ceil(correctRoots.length / 2) && extra <= 1) {
        score = 60; feedbackType = 'partial';
      } else {
        score = 0; feedbackType = 'wrong';
      }
      const v = state.currentVignette;
      const newWrongCounts = { ...state.wrongCounts };
      if (feedbackType !== 'correct') newWrongCounts[v.id] = (newWrongCounts[v.id] || 0) + 1;
      const newStreak = feedbackType === 'correct' ? state.streak + 1 : feedbackType === 'partial' ? state.streak : 0;
      const nerveStats = { ...state.nerveStats };
      const ns = nerveStats[v.targetNerve] || { correct: 0, partial: 0, wrong: 0 };
      nerveStats[v.targetNerve] = {
        correct: ns.correct + (feedbackType === 'correct' ? 1 : 0),
        partial: ns.partial + (feedbackType === 'partial' ? 1 : 0),
        wrong: ns.wrong + (feedbackType === 'wrong' ? 1 : 0),
      };
      let newQueue = [...state.queue];
      if (feedbackType !== 'correct') {
        const insertPos = Math.min(state.queueIndex + 3, newQueue.length);
        newQueue.splice(insertPos, 0, state.filteredVignettes.indexOf(v));
      }
      const stationResults = { ...state.stationResults };
      const RESULT_RANK = { correct: 2, partial: 1, wrong: 0 };
      const prev = stationResults[v.targetLesion];
      if (!prev || RESULT_RANK[feedbackType] > RESULT_RANK[prev]) {
        stationResults[v.targetLesion] = feedbackType;
      }
      const qTime = state.questionStartTime ? Date.now() - state.questionStartTime : 0;
      return {
        ...state, phase: PHASES.FEEDBACK, feedbackType,
        scorePoints: state.scorePoints + score, maxPoints: state.maxPoints + 100,
        questionsAnswered: state.questionsAnswered + 1, streak: newStreak,
        bestStreak: Math.max(state.bestStreak, newStreak),
        canProceed: false, wrongCounts: newWrongCounts, nerveStats, stationResults, queue: newQueue,
        questionTimes: [...state.questionTimes, qTime],
      };
    }
    case 'ENABLE_PROCEED':
      return { ...state, canProceed: true };
    case 'SHOW_HINT':
      return { ...state, hintShown: true };
    case 'NEXT_QUESTION': {
      const nextIndex = state.queueIndex + 1;
      if (nextIndex >= state.queue.length) return { ...state, phase: PHASES.SUMMARY };
      return {
        ...state, phase: PHASES.PLAYING, queueIndex: nextIndex,
        currentVignette: state.filteredVignettes[state.queue[nextIndex]],
        selectedNerve: null, selectedStation: null, feedbackType: null, timedOut: false,
        canProceed: false, hintShown: false, wrongNerveAttempts: 0, lastWrongNerve: null,
        questionStartTime: Date.now(), selectedRoots: [],
      };
    }
    case 'RESTART': {
      // Build station history from this session so the sequencer surfaces weak stations first
      const restartHistory = {};
      state.filteredVignettes.forEach(v => {
        const wrong = state.wrongCounts[v.id] || 0;
        const best = state.stationResults[v.targetLesion];
        if (wrong > 0 || best) {
          restartHistory[v.targetLesion] = {
            wrong,
            correct: best === 'correct' ? 1 : 0,
          };
        }
      });
      // Drill sessions restart as normal sessions (same tier/district/mode/settings, no custom pool)
      return gameReducer(initialState, {
        type: 'START_GAME',
        tier: action.tier || state.tier,
        district: action.district || state.district,
        mode: state.isDrill ? 'standard' : (state.mode || 'standard'),
        timedMode: state.timedMode,
        timeLimit: state.timeLimit,
        highYieldOnly: state.isDrill ? false : state.highYieldOnly,
        stationHistory: restartHistory,
      });
    }

    // ── Browse / Study Mode ──────────────────────────────────────────────
    case 'START_BROWSE':
      return { ...initialState, phase: PHASES.BROWSE, district: action.district || 'upper' };
    case 'BROWSE_SELECT_NERVE':
      // nerveId = null clears selection back to welcome view
      return { ...state, selectedNerve: action.nerveId || null, selectedStation: null };
    case 'BROWSE_SELECT_STATION':
      return { ...state, selectedStation: action.stationId };
    case 'BROWSE_CHANGE_DISTRICT':
      return { ...state, district: action.district, selectedNerve: null, selectedStation: null };
    case 'BROWSE_EXIT':
      return { ...initialState };

    default:
      return state;
  }
}
