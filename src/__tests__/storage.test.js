import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock localStorage before importing storage module
const store = {};
const localStorageMock = {
  getItem: vi.fn((key) => store[key] || null),
  setItem: vi.fn((key, value) => { store[key] = value; }),
  removeItem: vi.fn((key) => { delete store[key]; }),
};
Object.defineProperty(globalThis, 'localStorage', { value: localStorageMock, writable: true });

// Now import storage functions (they'll use our mock)
const { loadHistory, saveSession, getStationMastery, getAllMastery, getPreviousSession, clearAll, recommendTier } = await import('../engine/storage');

beforeEach(() => {
  // Clear store and mock call history
  for (const key of Object.keys(store)) delete store[key];
  vi.clearAllMocks();
});

describe('loadHistory', () => {
  it('returns default data when nothing stored', () => {
    const data = loadHistory();
    expect(data.version).toBe(1);
    expect(data.sessions).toEqual([]);
    expect(data.stationHistory).toEqual({});
  });

  it('returns stored data when valid', () => {
    store['neurometro_data'] = JSON.stringify({
      version: 1,
      sessions: [{ date: '2026-01-01', scorePoints: 50, maxPoints: 100 }],
      stationHistory: { rad_spiral: ['correct'] },
    });
    const data = loadHistory();
    expect(data.sessions.length).toBe(1);
    expect(data.stationHistory.rad_spiral).toEqual(['correct']);
  });

  it('returns default data for corrupted JSON', () => {
    store['neurometro_data'] = 'not json';
    const data = loadHistory();
    expect(data.sessions).toEqual([]);
  });

  it('returns default data for wrong schema version', () => {
    store['neurometro_data'] = JSON.stringify({ version: 999, sessions: [] });
    const data = loadHistory();
    expect(data.version).toBe(1);
    expect(data.sessions).toEqual([]);
  });
});

describe('saveSession', () => {
  it('appends session and updates station history', () => {
    saveSession({ scorePoints: 80, maxPoints: 100, stationResults: { rad_spiral: 'correct', uln_cubital: 'wrong' } });
    const data = JSON.parse(store['neurometro_data']);
    expect(data.sessions.length).toBe(1);
    expect(data.sessions[0].scorePoints).toBe(80);
    expect(data.stationHistory.rad_spiral).toEqual(['correct']);
    expect(data.stationHistory.uln_cubital).toEqual(['wrong']);
  });

  it('caps station history at 10 entries', () => {
    // Pre-fill with 10 entries
    store['neurometro_data'] = JSON.stringify({
      version: 1,
      sessions: [],
      stationHistory: { rad_spiral: Array(10).fill('wrong') },
    });
    saveSession({ scorePoints: 100, maxPoints: 100, stationResults: { rad_spiral: 'correct' } });
    const data = JSON.parse(store['neurometro_data']);
    expect(data.stationHistory.rad_spiral.length).toBe(10);
    expect(data.stationHistory.rad_spiral[9]).toBe('correct');
  });
});

describe('getStationMastery', () => {
  it('returns unseen for unknown station', () => {
    expect(getStationMastery('nonexistent')).toBe('unseen');
  });

  it('returns learning for 1 attempt', () => {
    store['neurometro_data'] = JSON.stringify({
      version: 1, sessions: [],
      stationHistory: { rad_spiral: ['correct'] },
    });
    expect(getStationMastery('rad_spiral')).toBe('learning');
  });

  it('returns mastered for 3 consecutive correct', () => {
    store['neurometro_data'] = JSON.stringify({
      version: 1, sessions: [],
      stationHistory: { rad_spiral: ['correct', 'correct', 'correct'] },
    });
    expect(getStationMastery('rad_spiral')).toBe('mastered');
  });

  it('returns familiar for 2/3 correct', () => {
    store['neurometro_data'] = JSON.stringify({
      version: 1, sessions: [],
      stationHistory: { rad_spiral: ['correct', 'wrong', 'correct'] },
    });
    expect(getStationMastery('rad_spiral')).toBe('familiar');
  });

  it('returns learning for 1/3 correct', () => {
    store['neurometro_data'] = JSON.stringify({
      version: 1, sessions: [],
      stationHistory: { rad_spiral: ['wrong', 'wrong', 'correct'] },
    });
    expect(getStationMastery('rad_spiral')).toBe('learning');
  });
});

describe('getAllMastery', () => {
  it('returns mastery for all stations with history', () => {
    store['neurometro_data'] = JSON.stringify({
      version: 1, sessions: [],
      stationHistory: {
        rad_spiral: ['correct', 'correct', 'correct'],
        uln_cubital: ['wrong'],
      },
    });
    const m = getAllMastery();
    expect(m.rad_spiral).toBe('mastered');
    expect(m.uln_cubital).toBe('learning');
  });
});

describe('getPreviousSession', () => {
  it('returns null with fewer than 2 sessions', () => {
    expect(getPreviousSession()).toBeNull();
    store['neurometro_data'] = JSON.stringify({
      version: 1, sessions: [{ scorePoints: 50, maxPoints: 100, date: '2026-01-01' }],
      stationHistory: {},
    });
    expect(getPreviousSession()).toBeNull();
  });

  it('returns second-to-last session when 2+ exist', () => {
    store['neurometro_data'] = JSON.stringify({
      version: 1,
      sessions: [
        { scorePoints: 50, maxPoints: 100, date: '2026-01-01' },
        { scorePoints: 80, maxPoints: 100, date: '2026-01-02' },
      ],
      stationHistory: {},
    });
    const prev = getPreviousSession();
    expect(prev.scorePoints).toBe(50);
  });
});

describe('clearAll', () => {
  it('removes stored data', () => {
    store['neurometro_data'] = JSON.stringify({ version: 1, sessions: [], stationHistory: {} });
    clearAll();
    expect(store['neurometro_data']).toBeUndefined();
  });
});

describe('recommendTier', () => {
  it('returns 1 for empty mastery', () => {
    expect(recommendTier({}, 15)).toBe(1);
  });

  it('returns 1 when fewer than half stations seen', () => {
    const mastery = {};
    for (let i = 0; i < 6; i++) mastery[`s${i}`] = 'learning';
    expect(recommendTier(mastery, 15)).toBe(1);
  });

  it('returns 2 when half seen but not mostly familiar', () => {
    const mastery = {};
    for (let i = 0; i < 8; i++) mastery[`s${i}`] = 'learning';
    expect(recommendTier(mastery, 15)).toBe(2);
  });

  it('returns 3 when 60%+ are familiar/mastered', () => {
    const mastery = {};
    for (let i = 0; i < 10; i++) mastery[`s${i}`] = 'familiar';
    expect(recommendTier(mastery, 15)).toBe(3);
  });

  it('returns 3 when mostly mastered', () => {
    const mastery = {};
    for (let i = 0; i < 12; i++) mastery[`s${i}`] = 'mastered';
    expect(recommendTier(mastery, 15)).toBe(3);
  });
});
