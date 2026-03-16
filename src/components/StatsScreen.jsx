// ============================================================
// STATS DASHBOARD — Sprint 18
// Reads from localStorage (sessions + stationHistory + srData).
// Pure CSS charts — no charting library needed.
// ============================================================

import { useMemo } from 'react';
import { loadHistory } from '../engine/storage';
import { getMasteryStats } from '../engine/spaced';
import { NERVES }       from '../data/nerves';
import { LOWER_NERVES } from '../data/lowerNerves';
import { PLEXUS_NERVES } from '../data/plexusNerves';
import { VIGNETTES }      from '../data/vignettes';
import { LOWER_VIGNETTES } from '../data/lowerVignettes';
import { PLEXUS_VIGNETTES } from '../data/plexusVignettes';
import {
  FONT_MAIN, FONT_MONO,
  COLOR_BG, COLOR_BG_SUBTLE, COLOR_BG_MUTED,
  COLOR_TEXT, COLOR_TEXT_SECONDARY, COLOR_TEXT_FAINT, COLOR_TEXT_GHOST,
  COLOR_BORDER, COLOR_BORDER_LIGHT,
  COLOR_CORRECT, COLOR_WRONG, COLOR_PARTIAL, COLOR_ACCENT,
  MASTERY_COLORS,
} from '../theme';

const ALL_NERVES = [...NERVES, ...LOWER_NERVES, ...PLEXUS_NERVES];
const ALL_VIGNETTES = [...VIGNETTES, ...LOWER_VIGNETTES, ...PLEXUS_VIGNETTES];

// ── Stat Card ─────────────────────────────────────────────────
function StatCard({ label, value, sub, color }) {
  return (
    <div style={{
      background: COLOR_BG_SUBTLE,
      border: `1px solid ${COLOR_BORDER_LIGHT}`,
      borderRadius: '10px',
      padding: '14px 16px',
      flex: 1,
      minWidth: 0,
    }}>
      <div style={{ color: COLOR_TEXT_GHOST, fontSize: '10px', fontFamily: FONT_MONO, letterSpacing: '1.5px', marginBottom: '6px' }}>
        {label}
      </div>
      <div style={{ color: color || COLOR_TEXT, fontSize: '24px', fontWeight: 800, fontFamily: FONT_MONO, lineHeight: 1 }}>
        {value}
      </div>
      {sub && (
        <div style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO, marginTop: '4px' }}>
          {sub}
        </div>
      )}
    </div>
  );
}

// ── Score History Bar Chart ────────────────────────────────────
function ScoreHistoryChart({ sessions }) {
  if (!sessions || sessions.length === 0) {
    return (
      <div style={{ color: COLOR_TEXT_GHOST, fontSize: '13px', fontFamily: FONT_MONO, textAlign: 'center', padding: '20px 0' }}>
        No sessions yet
      </div>
    );
  }
  const recent = sessions.slice(-12);
  const maxPct = 100;

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '80px' }}>
      {recent.map((s, i) => {
        const pct = s.maxPoints > 0 ? Math.round((s.scorePoints / s.maxPoints) * 100) : 0;
        const barH = Math.max(4, Math.round((pct / maxPct) * 80));
        const color = pct >= 85 ? COLOR_CORRECT : pct >= 70 ? COLOR_ACCENT : pct >= 50 ? COLOR_PARTIAL : COLOR_WRONG;
        const isLast = i === recent.length - 1;
        // Use date+index as key — sessions can share dates but not (date, index) tuples
        const key = `${s.date || 'session'}-${i}`;
        return (
          <div key={key} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
            {isLast && (
              <span style={{ fontSize: '9px', color, fontFamily: FONT_MONO, fontWeight: 700 }}>{pct}%</span>
            )}
            <div style={{
              width: '100%', height: `${barH}px`,
              background: isLast ? color : `${color}60`,
              borderRadius: '2px 2px 0 0',
              transition: 'height 0.3s ease',
            }} />
          </div>
        );
      })}
    </div>
  );
}

// ── Per-Nerve Performance Row ─────────────────────────────────
function NerveRow({ nerve, history }) {
  const lesionIds = nerve.lesions.map(l => l.id);
  const allAttempts = lesionIds.flatMap(id => history[id] || []);
  if (allAttempts.length === 0) return null;

  const correct = allAttempts.filter(r => r === 'correct').length;
  const partial = allAttempts.filter(r => r === 'partial').length;
  const wrong   = allAttempts.filter(r => r === 'wrong').length;
  const total   = allAttempts.length;
  const pct = Math.round(((correct * 100 + partial * 60) / (total * 100)) * 100);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
      <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: nerve.color, flexShrink: 0 }} />
      <span style={{ flex: 1, color: COLOR_TEXT_SECONDARY, fontSize: '13px', fontFamily: FONT_MAIN }}>{nerve.name}</span>
      {/* Mini bar */}
      <div style={{ width: '100px', height: '6px', borderRadius: '3px', background: COLOR_BORDER_LIGHT, overflow: 'hidden', position: 'relative' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: pct >= 80 ? COLOR_CORRECT : pct >= 50 ? COLOR_ACCENT : COLOR_PARTIAL, borderRadius: '3px', transition: 'width 0.4s ease' }} />
      </div>
      <span style={{ width: '34px', textAlign: 'right', color: COLOR_TEXT_FAINT, fontSize: '12px', fontFamily: FONT_MONO }}>{pct}%</span>
      <span style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO, width: '60px' }}>
        {correct}✓ {partial}~ {wrong}✗
      </span>
    </div>
  );
}

// ── Main StatsScreen ──────────────────────────────────────────
export default function StatsScreen({ srData = {}, onBack }) {
  const { sessions, stationHistory } = useMemo(() => loadHistory(), []);

  // Top-line numbers
  const totalSessions = sessions.length;
  const scores = sessions
    .filter(s => s.maxPoints > 0)
    .map(s => Math.round((s.scorePoints / s.maxPoints) * 100));
  const bestScore = scores.length > 0 ? Math.max(...scores) : null;
  const avgScore  = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
  const stationsSeen = Object.keys(stationHistory).length;

  // SR mastery stats
  const srStats = useMemo(() => getMasteryStats(srData, ALL_VIGNETTES), [srData]);

  // Color for scores
  const scoreColor = (s) => s >= 85 ? COLOR_CORRECT : s >= 70 ? COLOR_ACCENT : s >= 50 ? COLOR_PARTIAL : COLOR_WRONG;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: 'calc(100vh - 52px)',
      overflowY: 'auto',
      padding: '24px 28px 40px',
      maxWidth: '640px',
      margin: '0 auto',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <div style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO, letterSpacing: '2px', marginBottom: '4px' }}>
            OVERVIEW
          </div>
          <div style={{ color: COLOR_TEXT, fontSize: '20px', fontWeight: 800, fontFamily: FONT_MAIN }}>
            Your Statistics
          </div>
        </div>
        <button onClick={onBack} style={{
          background: 'transparent', border: `1px solid ${COLOR_BORDER_LIGHT}`,
          borderRadius: '8px', padding: '7px 16px', fontSize: '13px',
          color: COLOR_TEXT_FAINT, cursor: 'pointer', fontFamily: FONT_MAIN,
          transition: 'all 0.15s',
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = COLOR_ACCENT; e.currentTarget.style.color = COLOR_ACCENT; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = COLOR_BORDER_LIGHT; e.currentTarget.style.color = COLOR_TEXT_FAINT; }}
        >
          ← Back
        </button>
      </div>

      {/* Stat cards row */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '28px' }}>
        <StatCard label="SESSIONS" value={totalSessions} sub="total played" />
        <StatCard
          label="BEST SCORE"
          value={bestScore !== null ? `${bestScore}%` : '—'}
          sub={bestScore !== null ? 'all time' : 'no sessions yet'}
          color={bestScore !== null ? scoreColor(bestScore) : undefined}
        />
        <StatCard
          label="AVERAGE"
          value={avgScore !== null ? `${avgScore}%` : '—'}
          sub="across sessions"
          color={avgScore !== null ? scoreColor(avgScore) : undefined}
        />
        <StatCard label="STATIONS SEEN" value={stationsSeen} sub={`of all stations`} />
      </div>

      {/* Score history */}
      <div style={{ marginBottom: '28px' }}>
        <SectionHeader label="SCORE HISTORY" sub={`last ${Math.min(sessions.length, 12)} sessions`} />
        <div style={{ background: COLOR_BG_SUBTLE, border: `1px solid ${COLOR_BORDER_LIGHT}`, borderRadius: '10px', padding: '16px 16px 10px' }}>
          <ScoreHistoryChart sessions={sessions} />
          {sessions.length > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
              <span style={{ color: COLOR_TEXT_GHOST, fontSize: '10px', fontFamily: FONT_MONO }}>oldest</span>
              <span style={{ color: COLOR_TEXT_GHOST, fontSize: '10px', fontFamily: FONT_MONO }}>latest</span>
            </div>
          )}
        </div>
      </div>

      {/* Long-term SR mastery */}
      {srStats.total > 0 && (
        <div style={{ marginBottom: '28px' }}>
          <SectionHeader label="LONG-TERM MASTERY" sub={`${srStats.mastered} of ${srStats.total} stations mastered`} />
          <div style={{ background: COLOR_BG_SUBTLE, border: `1px solid ${COLOR_BORDER_LIGHT}`, borderRadius: '10px', padding: '16px' }}>
            <div style={{ display: 'flex', height: '10px', borderRadius: '5px', overflow: 'hidden', background: COLOR_BORDER_LIGHT, marginBottom: '10px' }}>
              {srStats.mastered > 0 && (
                <div style={{ width: `${(srStats.mastered / srStats.total) * 100}%`, background: COLOR_CORRECT }} />
              )}
              {srStats.learning > 0 && (
                <div style={{ width: `${(srStats.learning / srStats.total) * 100}%`, background: COLOR_ACCENT }} />
              )}
            </div>
            <div style={{ display: 'flex', gap: '20px', fontSize: '12px', color: COLOR_TEXT_GHOST, fontFamily: FONT_MONO }}>
              <span><span style={{ color: COLOR_CORRECT, fontWeight: 700 }}>{srStats.mastered}</span> mastered (≥4 reps)</span>
              <span><span style={{ color: COLOR_ACCENT, fontWeight: 700 }}>{srStats.learning}</span> in progress</span>
              <span><span style={{ color: COLOR_BORDER, fontWeight: 700 }}>{srStats.new}</span> not yet seen</span>
            </div>
          </div>
        </div>
      )}

      {/* Per-nerve performance */}
      {Object.keys(stationHistory).length > 0 && (
        <div style={{ marginBottom: '28px' }}>
          <SectionHeader label="PER-NERVE PERFORMANCE" sub="based on session history" />
          <div style={{ background: COLOR_BG_SUBTLE, border: `1px solid ${COLOR_BORDER_LIGHT}`, borderRadius: '10px', padding: '16px' }}>
            {ALL_NERVES.map(nerve => (
              <NerveRow key={nerve.id} nerve={nerve} history={stationHistory} />
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {totalSessions === 0 && (
        <div style={{ textAlign: 'center', color: COLOR_TEXT_GHOST, fontSize: '14px', fontFamily: FONT_MONO, padding: '40px 0' }}>
          No data yet — complete a session to see your stats.
        </div>
      )}
    </div>
  );
}

function SectionHeader({ label, sub }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '10px' }}>
      <span style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO, letterSpacing: '2px', fontWeight: 700 }}>
        {label}
      </span>
      {sub && <span style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO }}>{sub}</span>}
    </div>
  );
}
