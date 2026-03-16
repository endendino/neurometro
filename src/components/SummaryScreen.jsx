import { useState, useEffect, useRef } from 'react';
import { NERVES, NERVE_MAP, LESION_MAP } from '../data/nerves';
import { LOWER_NERVES, LOWER_NERVE_MAP, LOWER_LESION_MAP } from '../data/lowerNerves';
import { PLEXUS_NERVES, PLEXUS_NERVE_MAP, PLEXUS_LESION_MAP } from '../data/plexusNerves';
import { getPreviousSession } from '../engine/storage';
import { FONT_MAIN, FONT_MONO, COLOR_ACCENT, COLOR_CORRECT, COLOR_PARTIAL, COLOR_WRONG, COLOR_TEXT, COLOR_TEXT_SECONDARY, COLOR_TEXT_FAINT, COLOR_TEXT_GHOST, COLOR_BG, COLOR_BORDER, COLOR_BORDER_LIGHT, MASTERY_COLORS } from '../theme';
import GlossaryText from './GlossaryText';

// Combined lookups used for missed-cases review
const ALL_NERVE_MAP = { ...NERVE_MAP, ...LOWER_NERVE_MAP, ...PLEXUS_NERVE_MAP };
const ALL_LESION_MAP = { ...LESION_MAP, ...LOWER_LESION_MAP, ...PLEXUS_LESION_MAP };

const DISTRICT_LABELS = { upper: 'Upper District', lower: 'Lower District', mixed: 'Mixed Mode', plexus: 'Plexus Level' };

function DeltaBadge({ current, previous }) {
  if (previous === null || previous === undefined) return null;
  const diff = current - previous;
  if (diff === 0) return null;
  const color = diff > 0 ? COLOR_CORRECT : COLOR_WRONG;
  return (
    <span style={{ color, fontSize: '13px', fontWeight: 600, fontFamily: FONT_MONO, marginLeft: '8px' }}>
      {diff > 0 ? '↑' : '↓'}{Math.abs(diff)}%
    </span>
  );
}

function MasteryPill({ level }) {
  const labels = { unseen: 'Unseen', learning: 'Learning', familiar: 'Familiar', mastered: 'Mastered' };
  return (
    <span style={{
      display: 'inline-block', padding: '2px 8px', borderRadius: '10px', fontSize: '10px', fontWeight: 600,
      fontFamily: FONT_MAIN, color: MASTERY_COLORS[level] === 'transparent' ? COLOR_TEXT_GHOST : MASTERY_COLORS[level],
      border: `1px solid ${MASTERY_COLORS[level] === 'transparent' ? COLOR_BORDER_LIGHT : MASTERY_COLORS[level]}`,
      opacity: 0.85,
    }}>
      {labels[level]}
    </span>
  );
}

function DifficultyBadge({ difficulty }) {
  const colors = { easy: '#16A34A', medium: '#D97706', hard: '#DC2626' };
  return (
    <span style={{
      fontSize: '9px', fontWeight: 700, fontFamily: FONT_MONO, letterSpacing: '0.5px',
      color: colors[difficulty] || COLOR_TEXT_GHOST, textTransform: 'uppercase', opacity: 0.8,
    }}>
      {difficulty}
    </span>
  );
}

function MissedCaseRow({ vignette, errorCount, stationResult }) {
  const [expanded, setExpanded] = useState(false);
  const nerve = ALL_NERVE_MAP[vignette.targetNerve];
  const lesion = ALL_LESION_MAP[vignette.targetLesion];
  const resultColor = stationResult === 'wrong' ? COLOR_WRONG : stationResult === 'partial' ? COLOR_PARTIAL : COLOR_TEXT_GHOST;
  const resultLabel = stationResult === 'wrong' ? '✗ WRONG' : stationResult === 'partial' ? '~ PARTIAL' : '✓ CORRECTED';

  return (
    <div style={{
      border: `1px solid ${COLOR_BORDER_LIGHT}`,
      borderRadius: '8px',
      marginBottom: '6px',
      overflow: 'hidden',
      background: '#FAFAFA',
    }}>
      {/* Row header */}
      <div
        onClick={() => setExpanded(e => !e)}
        style={{
          display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 12px',
          cursor: 'pointer', userSelect: 'none',
        }}
      >
        {/* Nerve color dot */}
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: nerve?.color || '#888', flexShrink: 0 }} />

        {/* Nerve — Station */}
        <span style={{ color: COLOR_TEXT, fontSize: '13px', fontWeight: 600, flex: 1 }}>
          {nerve?.name || vignette.targetNerve}
          <span style={{ color: COLOR_TEXT_GHOST, fontWeight: 400 }}>
            {' — '}{lesion?.name || vignette.targetLesion}
          </span>
        </span>

        {/* Badges */}
        <DifficultyBadge difficulty={vignette.difficulty} />
        {vignette.trap && (
          <span style={{ color: '#7C3AED', fontSize: '10px', fontWeight: 700, fontFamily: FONT_MONO }}>⚡</span>
        )}
        {errorCount > 1 && (
          <span style={{ color: COLOR_WRONG, fontSize: '10px', fontFamily: FONT_MONO }}>×{errorCount}</span>
        )}

        {/* Final result */}
        <span style={{ color: resultColor, fontSize: '10px', fontWeight: 700, fontFamily: FONT_MONO, letterSpacing: '0.5px' }}>
          {resultLabel}
        </span>

        {/* Expand chevron */}
        <span style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' }}>▼</span>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div style={{ borderTop: `1px solid ${COLOR_BORDER_LIGHT}`, padding: '12px 14px', background: '#FFFFFF' }}>
          {/* Clinical excerpt */}
          <p style={{ color: COLOR_TEXT_FAINT, fontSize: '12.5px', lineHeight: '1.6', margin: '0 0 10px 0', fontStyle: 'italic' }}>
            <GlossaryText text={vignette.clinical.length > 220 ? vignette.clinical.slice(0, 220) + '…' : vignette.clinical} />
          </p>

          {/* Correct answer */}
          <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '6px', padding: '7px 10px', marginBottom: '8px' }}>
            <span style={{ color: '#166534', fontSize: '11px', fontWeight: 700, fontFamily: FONT_MONO, letterSpacing: '0.5px' }}>
              CORRECT ANSWER:
            </span>
            <span style={{ color: '#15803D', fontSize: '12.5px', marginLeft: '8px', fontWeight: 600 }}>
              {nerve?.name} — {lesion?.name}
            </span>
          </div>

          {/* Teaching point */}
          <p style={{ color: COLOR_TEXT_FAINT, fontSize: '12px', lineHeight: '1.6', margin: '0 0 6px 0' }}>
            <GlossaryText text={vignette.teachingPoint} />
          </p>

          {/* Trap-specific: why the obvious answer is wrong */}
          {vignette.trap && vignette.mimicReason && (
            <div style={{ background: '#7C3AED11', border: '1px solid #7C3AED33', borderRadius: '6px', padding: '7px 10px', marginTop: '6px' }}>
              <span style={{ color: '#7C3AED', fontSize: '10px', fontWeight: 700, fontFamily: FONT_MONO, letterSpacing: '1px', display: 'block', marginBottom: '3px' }}>WHY THE OBVIOUS ANSWER IS WRONG</span>
              <p style={{ color: COLOR_TEXT_FAINT, fontSize: '12px', lineHeight: '1.6', margin: 0 }}>
                <GlossaryText text={vignette.mimicReason} />
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function SummaryScreen({ state, mastery = {}, srStats = null, onRestart, onDrill, isMobile = false }) {
  const pct = state.maxPoints > 0 ? Math.round((state.scorePoints / state.maxPoints) * 100) : 0;
  const gradeColor = pct >= 85 ? COLOR_CORRECT : pct >= 70 ? COLOR_ACCENT : pct >= 50 ? COLOR_PARTIAL : COLOR_WRONG;
  const prev = getPreviousSession();

  // Animated score counter: counts up from 0 → pct over ~700ms
  const [displayPct, setDisplayPct] = useState(0);
  const rafRef = useRef(null);
  useEffect(() => {
    const duration = 700;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayPct(Math.round(eased * pct));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [pct]);
  const prevPct = prev ? Math.round((prev.scorePoints / prev.maxPoints) * 100) : null;

  // Nerve list based on district
  const nerveList = state.district === 'lower' ? LOWER_NERVES
                  : state.district === 'mixed' ? [...NERVES, ...LOWER_NERVES]
                  : state.district === 'plexus' ? PLEXUS_NERVES
                  : NERVES;

  // Mastery summary counts
  const masteryLevels = Object.values(mastery);
  const masteredCount = masteryLevels.filter(l => l === 'mastered').length;
  const familiarCount = masteryLevels.filter(l => l === 'familiar').length;
  const learningCount = masteryLevels.filter(l => l === 'learning').length;

  // Trap stats
  const trapInPool = (state.filteredVignettes || []).filter(v => v.trap);
  const trapCorrect = trapInPool.filter(v => state.stationResults[v.targetLesion] === 'correct');
  const trapMissed = trapInPool.filter(v => state.stationResults[v.targetLesion] !== 'correct');

  // Missed cases: vignettes with ≥1 wrong attempt, sorted by error count descending
  const missedVignettes = (state.filteredVignettes || [])
    .filter(v => (state.wrongCounts[v.id] || 0) > 0)
    .sort((a, b) => (state.wrongCounts[b.id] || 0) - (state.wrongCounts[a.id] || 0));

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: isMobile ? '20px 16px 32px' : '32px 20px 40px',
      overflowY: 'auto',
      maxHeight: isMobile ? 'none' : 'calc(100vh - 52px)',
    }}>
      {/* District label */}
      <div style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO, letterSpacing: '2px', marginBottom: '10px' }}>
        {DISTRICT_LABELS[state.district] || 'UPPER DISTRICT'}
      </div>

      {/* Score */}
      <div style={{ color: gradeColor, fontSize: '64px', fontWeight: 800, fontFamily: FONT_MONO, marginBottom: '4px', lineHeight: 1, animation: 'correctPop 0.5s ease-out' }}>
        {displayPct}%
        {displayPct === pct && <DeltaBadge current={pct} previous={prevPct} />}
      </div>
      <div style={{ color: COLOR_TEXT_FAINT, fontSize: '14px', marginBottom: '8px' }}>
        {state.scorePoints} / {state.maxPoints} points · Best streak: {state.bestStreak}
      </div>

      {/* Session timer + speed stats */}
      {state.sessionStartTime && (() => {
        const totalMs = Date.now() - state.sessionStartTime;
        const totalSec = Math.round(totalMs / 1000);
        const mins = Math.floor(totalSec / 60);
        const secs = totalSec % 60;
        const timeStr = mins > 0 ? `${mins}m ${secs.toString().padStart(2, '0')}s` : `${secs}s`;
        const qTimes = state.questionTimes || [];
        const avgMs = qTimes.length > 0 ? Math.round(qTimes.reduce((a, b) => a + b, 0) / qTimes.length) : 0;
        const avgSec = Math.round(avgMs / 1000);
        return (
          <div style={{ display: 'flex', gap: '16px', color: COLOR_TEXT_GHOST, fontSize: '12px', fontFamily: FONT_MONO, marginBottom: '16px' }}>
            <span>Session: {timeStr}</span>
            {avgSec > 0 && <span>Avg: {avgSec}s/question</span>}
          </div>
        );
      })()}

      {/* Trap stats (only if traps were in this session) */}
      {trapInPool.length > 0 && (
        <div style={{ color: COLOR_TEXT_GHOST, fontSize: '12px', fontFamily: FONT_MONO, marginBottom: '16px' }}>
          <span style={{ color: '#7C3AED', fontWeight: 700 }}>⚡</span>
          {' '}Trap cases: {trapCorrect.length}/{trapInPool.length} correct
          {trapMissed.length > 0 && (
            <span style={{ color: COLOR_WRONG }}>{' '}· {trapMissed.length} missed</span>
          )}
        </div>
      )}

      {/* SR Mastery Progress Bar */}
      {srStats && srStats.total > 0 && (
        <div style={{ width: '100%', maxWidth: '360px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO, letterSpacing: '2px' }}>
              LONG-TERM MASTERY
            </span>
            <span style={{ color: COLOR_TEXT_FAINT, fontSize: '11px', fontFamily: FONT_MONO }}>
              {srStats.mastered}/{srStats.total} stations
            </span>
          </div>
          {/* Segmented bar: mastered | learning | new */}
          <div style={{ display: 'flex', height: '8px', borderRadius: '4px', overflow: 'hidden', background: COLOR_BORDER_LIGHT }}>
            {srStats.mastered > 0 && (
              <div style={{
                width: `${(srStats.mastered / srStats.total) * 100}%`,
                background: COLOR_CORRECT, transition: 'width 0.4s ease',
              }} />
            )}
            {srStats.learning > 0 && (
              <div style={{
                width: `${(srStats.learning / srStats.total) * 100}%`,
                background: COLOR_ACCENT, transition: 'width 0.4s ease',
              }} />
            )}
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '6px', fontSize: '11px', color: COLOR_TEXT_GHOST, fontFamily: FONT_MONO }}>
            <span><span style={{ color: COLOR_CORRECT, fontWeight: 700 }}>{srStats.mastered}</span> mastered</span>
            <span><span style={{ color: COLOR_ACCENT, fontWeight: 700 }}>{srStats.learning}</span> learning</span>
            <span><span style={{ color: COLOR_BORDER, fontWeight: 700 }}>{srStats.new}</span> new</span>
          </div>
        </div>
      )}

      {/* Session mastery overview */}
      {(masteredCount + familiarCount + learningCount) > 0 && (
        <div style={{ display: 'flex', gap: '14px', marginBottom: '20px', fontSize: '12px', color: COLOR_TEXT_FAINT }}>
          {masteredCount > 0 && <span><span style={{ color: MASTERY_COLORS.mastered, fontWeight: 700 }}>{masteredCount}</span> mastered</span>}
          {familiarCount > 0 && <span><span style={{ color: MASTERY_COLORS.familiar, fontWeight: 700 }}>{familiarCount}</span> familiar</span>}
          {learningCount > 0 && <span><span style={{ color: MASTERY_COLORS.learning, fontWeight: 700 }}>{learningCount}</span> learning</span>}
        </div>
      )}

      {/* Per-nerve stats */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '28px', width: '100%', maxWidth: '360px' }}>
        {nerveList.map(nerve => {
          const ns = state.nerveStats[nerve.id] || { correct: 0, partial: 0, wrong: 0 };
          const total = ns.correct + ns.partial + ns.wrong;
          if (total === 0) return null;
          const nervePct = Math.round(((ns.correct * 100 + ns.partial * 60) / (total * 100)) * 100);
          return (
            <div key={nerve.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: nerve.color, flexShrink: 0 }} />
              <span style={{ color: COLOR_TEXT_SECONDARY, flex: 1, textAlign: 'left' }}>{nerve.name}</span>
              <span style={{ color: COLOR_TEXT_FAINT, fontFamily: FONT_MONO }}>{nervePct}%</span>
              <span style={{ color: COLOR_TEXT_GHOST, fontFamily: FONT_MONO, fontSize: '11px' }}>
                ({ns.correct}✓ {ns.partial}~ {ns.wrong}✗)
              </span>
            </div>
          );
        })}
      </div>

      {/* Missed cases section */}
      {missedVignettes.length > 0 && (
        <div style={{ width: '100%', maxWidth: '420px', marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <span style={{ color: COLOR_TEXT_FAINT, fontSize: '11px', fontFamily: FONT_MONO, letterSpacing: '1.5px', fontWeight: 700 }}>
              REVIEW · {missedVignettes.length} CASE{missedVignettes.length !== 1 ? 'S' : ''}
            </span>
            <div style={{ flex: 1, height: '1px', background: COLOR_BORDER_LIGHT }} />
          </div>
          {missedVignettes.map(v => (
            <MissedCaseRow
              key={v.id}
              vignette={v}
              errorCount={state.wrongCounts[v.id] || 1}
              stationResult={state.stationResults[v.targetLesion]}
            />
          ))}
        </div>
      )}

      {/* Action buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
        {/* Drill Misses — only shown when there are misses and a drill handler */}
        {missedVignettes.length > 0 && onDrill && !state.isDrill && (
          <button
            onClick={() => onDrill(missedVignettes)}
            style={{
              background: 'transparent', color: COLOR_WRONG,
              border: `1.5px solid ${COLOR_WRONG}55`, borderRadius: '10px',
              padding: '11px 36px', fontSize: '14px', fontWeight: 700, cursor: 'pointer',
              fontFamily: FONT_MAIN, letterSpacing: '0.5px', transition: 'all 0.15s',
            }}
          >
            DRILL {missedVignettes.length} MISS{missedVignettes.length !== 1 ? 'ES' : ''}
          </button>
        )}
        {/* Drill finished — back to full session */}
        {state.isDrill && (
          <p style={{ color: COLOR_TEXT_GHOST, fontSize: '12px', fontFamily: FONT_MONO, margin: '0 0 4px', letterSpacing: '1px' }}>
            DRILL COMPLETE
          </p>
        )}
        <button onClick={onRestart} style={{
          background: COLOR_ACCENT, color: COLOR_BG, border: 'none', borderRadius: '10px',
          padding: '14px 48px', fontSize: '16px', fontWeight: 700, cursor: 'pointer',
          fontFamily: FONT_MAIN,
        }}>
          {state.isDrill ? 'BACK TO FULL SESSION' : 'PLAY AGAIN'}
        </button>
      </div>
    </div>
  );
}
