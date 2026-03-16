// ============================================================
// SESSION HUD — in-game stats strip
// Displays Q progress, live score, and streak.
// Sits between the TimerBar and VignetteCard in the left panel.
// ============================================================

import {
  FONT_MAIN, FONT_MONO,
  COLOR_BG_SUBTLE, COLOR_BORDER_LIGHT, COLOR_TEXT, COLOR_TEXT_FAINT, COLOR_TEXT_GHOST,
  COLOR_CORRECT, COLOR_PARTIAL, COLOR_WRONG, COLOR_ACCENT, COLOR_STREAK,
} from '../theme';

// hudStreakPulse keyframe is injected globally via ANIMATIONS_CSS in theme.js

/** Returns a streak accent colour that escalates with count. */
function streakColor(streak) {
  if (streak >= 7) return COLOR_WRONG;       // red — on fire
  if (streak >= 4) return COLOR_STREAK;      // orange
  if (streak >= 2) return COLOR_PARTIAL;     // amber
  return '#CA8A04';                          // dim amber for streak = 1
}

/** Score percentage colour. */
function scoreColor(pct) {
  if (pct >= 80) return COLOR_CORRECT;
  if (pct >= 50) return COLOR_PARTIAL;
  return COLOR_WRONG;
}

/** Maps a stationResult string to a segment colour. */
function resultColor(result) {
  if (result === 'correct') return COLOR_CORRECT;
  if (result === 'partial') return COLOR_PARTIAL;
  if (result === 'wrong')   return COLOR_WRONG;
  return COLOR_ACCENT; // answered but result unknown (shouldn't happen)
}

/**
 * Mini segmented progress track.
 * Answered segments are colored by result (green/amber/red).
 * Current segment is dark/accent. Future segments are ghost.
 */
const MAX_SEGS = 20;
function ProgressTrack({ answered, total, queue, filteredVignettes, stationResults }) {
  const segs = Math.min(total, MAX_SEGS);
  const ratio = total / segs;

  return (
    <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
      {Array.from({ length: segs }, (_, i) => {
        const segStart = i * ratio;
        const segEnd   = (i + 1) * ratio;
        const isFilled  = answered >= segEnd;
        const isCurrent = !isFilled && answered >= segStart;

        // Determine color for filled segments from stationResults
        let bg = COLOR_BORDER_LIGHT;
        if (isFilled) {
          // Use the midpoint vignette index for this segment
          const midPos = Math.floor((segStart + segEnd) / 2);
          const vigIdx = queue?.[midPos];
          const vignette = (vigIdx !== undefined) ? filteredVignettes?.[vigIdx] : null;
          const result = vignette ? stationResults?.[vignette.targetLesion] : null;
          bg = result ? resultColor(result) : COLOR_ACCENT;
        } else if (isCurrent) {
          bg = COLOR_TEXT;
        }

        return (
          <div
            key={i}
            style={{
              width: isCurrent ? '7px' : '5px',
              height: isCurrent ? '7px' : '5px',
              borderRadius: '1px',
              background: bg,
              border: isCurrent ? `1px solid ${COLOR_TEXT}` : 'none',
              transition: 'background 0.3s ease, width 0.2s ease, height 0.2s ease',
            }}
          />
        );
      })}
    </div>
  );
}

export default function SessionHUD({ state }) {
  const total    = state.filteredVignettes?.length || 0;
  const answered = state.questionsAnswered || 0;
  const qDisplay = Math.min(answered + 1, total);

  const pts    = state.scorePoints || 0;
  const maxPts = state.maxPoints   || 0;
  const pct    = maxPts > 0 ? Math.round((pts / maxPts) * 100) : null;
  const sColor = pct !== null ? scoreColor(pct) : COLOR_TEXT_FAINT;

  const streak   = state.streak || 0;
  const stkColor = streakColor(streak);
  const stkPulse = streak >= 5;

  return (
    <div style={{
      background: COLOR_BG_SUBTLE,
      borderBottom: `1px solid ${COLOR_BORDER_LIGHT}`,
      padding: '8px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '12px',
      flexShrink: 0,
    }}>
      {/* Left — question progress */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
        <span style={{
          fontFamily: FONT_MONO, fontSize: '12px', fontWeight: 700,
          color: COLOR_TEXT, letterSpacing: '0.3px', whiteSpace: 'nowrap',
        }}>
          Q&nbsp;{qDisplay}&nbsp;<span style={{ color: COLOR_TEXT_GHOST, fontWeight: 400 }}>/ {total}</span>
        </span>
        <ProgressTrack
          answered={answered}
          total={total}
          queue={state.queue}
          filteredVignettes={state.filteredVignettes}
          stationResults={state.stationResults}
        />
      </div>

      {/* Right — score + streak */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>

        {/* Score */}
        {maxPts > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{
              fontFamily: FONT_MONO, fontSize: '12px', color: COLOR_TEXT_FAINT,
              fontWeight: 500,
            }}>
              {pts}
              <span style={{ color: COLOR_TEXT_GHOST, fontSize: '11px' }}> pts</span>
            </span>
            <span style={{
              fontFamily: FONT_MONO, fontSize: '11px', fontWeight: 700,
              color: sColor,
              background: `${sColor}12`,
              border: `1px solid ${sColor}25`,
              borderRadius: '4px', padding: '1px 5px',
              letterSpacing: '0.5px',
            }}>
              {pct}%
            </span>
          </div>
        )}

        {/* Streak — only shown when ≥ 1 */}
        {streak >= 1 && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '3px',
            background: `${stkColor}10`,
            border: `1px solid ${stkColor}30`,
            borderRadius: '5px',
            padding: '2px 7px',
            animation: stkPulse ? 'hudStreakPulse 1.2s ease-in-out infinite' : 'none',
          }}>
            <span style={{ fontSize: '11px' }}>
              {streak >= 5 ? '🔥' : '⚡'}
            </span>
            <span style={{
              fontFamily: FONT_MONO, fontSize: '12px', fontWeight: 700,
              color: stkColor,
              letterSpacing: '0.5px',
            }}>
              {streak}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
