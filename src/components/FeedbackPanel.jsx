import { NERVE_MAP, LESION_MAP } from '../data/nerves';
import { LOWER_NERVE_MAP, LOWER_LESION_MAP } from '../data/lowerNerves';
import { PLEXUS_NERVE_MAP, PLEXUS_LESION_MAP } from '../data/plexusNerves';

// Combined lookups covering all districts
const ALL_NERVE_MAP = { ...NERVE_MAP, ...LOWER_NERVE_MAP, ...PLEXUS_NERVE_MAP };
const ALL_LESION_MAP = { ...LESION_MAP, ...LOWER_LESION_MAP, ...PLEXUS_LESION_MAP };
import GlossaryText from './GlossaryText';
import {
  FONT_MAIN, FONT_MONO, COLOR_TEXT, COLOR_TEXT_MUTED, COLOR_TEXT_FAINT, COLOR_TEXT_GHOST,
  COLOR_CORRECT, COLOR_WRONG, COLOR_PARTIAL, COLOR_REFLEX,
  FEEDBACK_BG, FEEDBACK_LABELS, FEEDBACK_SCORES,
  PANEL_PADDING, BORDER_RADIUS,
} from '../theme';

// ── Feature A: Differential Comparison ────────────────────────
function DifferentialComparison({ selectedData, correctData }) {
  if (!selectedData || !correctData) return null;

  const truncateList = (items, limit = 3) => {
    if (items.length <= limit) return items.join(', ');
    return items.slice(0, limit).join(', ') + ', …';
  };

  const selectedLostMotor = selectedData?.lost?.motor || [];
  const selectedLostSensory = selectedData?.lost?.sensory || [];
  const selectedReflexes = selectedData?.reflexes || '';

  const correctLostMotor = correctData?.lost?.motor || [];
  const correctLostSensory = correctData?.lost?.sensory || [];
  const correctReflexes = correctData?.reflexes || '';

  return (
    <div style={{ marginBottom: '12px' }}>
      {/* Column headers */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
        <div style={{ fontSize: '10px', fontFamily: FONT_MONO, color: COLOR_WRONG, fontWeight: 700, letterSpacing: '0.5px' }}>
          YOU PICKED
        </div>
        <div style={{ fontSize: '10px', fontFamily: FONT_MONO, color: COLOR_CORRECT, fontWeight: 700, letterSpacing: '0.5px' }}>
          CORRECT ANSWER
        </div>
      </div>

      {/* Data grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        {/* Left column: YOU PICKED */}
        <div style={{ background: '#FEF2F2', borderRadius: '8px', padding: '10px 12px', fontSize: '12px', color: COLOR_TEXT_FAINT }}>
          <div style={{ fontWeight: 700, color: COLOR_TEXT, marginBottom: '6px' }}>{selectedData.name}</div>
          {selectedLostMotor.length > 0 && (
            <div style={{ marginBottom: '4px' }}>
              <span style={{ color: COLOR_WRONG, fontWeight: 600 }}>Lost:</span> {truncateList(selectedLostMotor, 3)}
            </div>
          )}
          {selectedLostSensory.length > 0 && (
            <div style={{ marginBottom: '4px' }}>
              <span style={{ color: COLOR_PARTIAL, fontWeight: 600 }}>Sensory:</span> {truncateList(selectedLostSensory, 2)}
            </div>
          )}
          {selectedReflexes && selectedReflexes !== 'None' && selectedReflexes !== 'None specific' && (
            <div>
              <span style={{ color: COLOR_REFLEX, fontWeight: 600 }}>Reflexes:</span> {selectedReflexes}
            </div>
          )}
        </div>

        {/* Right column: CORRECT */}
        <div style={{ background: '#F0FDF4', borderRadius: '8px', padding: '10px 12px', fontSize: '12px', color: COLOR_TEXT_FAINT }}>
          <div style={{ fontWeight: 700, color: COLOR_TEXT, marginBottom: '6px' }}>{correctData.name}</div>
          {correctLostMotor.length > 0 && (
            <div style={{ marginBottom: '4px' }}>
              <span style={{ color: COLOR_WRONG, fontWeight: 600 }}>Lost:</span> {truncateList(correctLostMotor, 3)}
            </div>
          )}
          {correctLostSensory.length > 0 && (
            <div style={{ marginBottom: '4px' }}>
              <span style={{ color: COLOR_PARTIAL, fontWeight: 600 }}>Sensory:</span> {truncateList(correctLostSensory, 2)}
            </div>
          )}
          {correctReflexes && correctReflexes !== 'None' && correctReflexes !== 'None specific' && (
            <div>
              <span style={{ color: COLOR_REFLEX, fontWeight: 600 }}>Reflexes:</span> {correctReflexes}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Feature B: Nerve Illustration Overlay ─────────────────────
function NerveIllustration({ nerve }) {
  if (!nerve?.lesions || nerve.lesions.length <= 1) return null;

  const lesions = nerve.lesions;
  const SVG_WIDTH = 280;
  const SVG_HEIGHT = 72;
  const CY = 32;
  const X_MIN = 24;
  const X_MAX = 256;

  // Normalize x-coordinates
  const xValues = lesions.map(l => l.x);
  const minX = Math.min(...xValues);
  const maxX = Math.max(...xValues);
  const xRange = maxX - minX || 1;

  const normalizeX = (x) => X_MIN + ((x - minX) / xRange) * (X_MAX - X_MIN);

  // Sort lesions by x for drawing
  const sortedLesions = [...lesions].sort((a, b) => a.x - b.x);

  return (
    <div style={{ marginBottom: '12px' }}>
      {/* Header */}
      <div style={{ fontSize: '10px', fontFamily: FONT_MONO, color: COLOR_TEXT_GHOST, letterSpacing: '1px', marginBottom: '4px', fontWeight: 700 }}>
        NERVE MAP · {nerve.name.toUpperCase()}
      </div>

      {/* SVG */}
      <svg viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`} style={{ width: '100%', maxWidth: '280px', display: 'block' }}>
        {/* Horizontal line */}
        <line x1="4" y1={CY} x2="270" y2={CY} stroke={nerve.color} strokeWidth="1.5" opacity="0.4" />

        {/* Dashed stub */}
        <line x1="270" y1={CY} x2="278" y2={CY} stroke={nerve.color} strokeWidth="1.5" strokeDasharray="3 2" opacity="0.4" />

        {/* HUB label */}
        <text x="4" y={CY + 14} fontSize="8" fontFamily={FONT_MAIN} fill={COLOR_TEXT_GHOST} textAnchor="start">
          HUB
        </text>

        {/* Lesion circles and labels */}
        {sortedLesions.map((lesion, idx) => {
          const nx = normalizeX(lesion.x);
          const isTarget = idx === sortedLesions.length - 1; // Assume last is target (or match by ID if needed)
          const radius = isTarget ? 8 : 6;
          const fill = isTarget ? COLOR_CORRECT : nerve.color;
          const labelY = idx % 2 === 0 ? CY + 20 : CY - 13;
          const labelFill = isTarget ? COLOR_CORRECT : COLOR_TEXT_FAINT;
          const labelWeight = isTarget ? 700 : 400;

          return (
            <g key={lesion.id || idx}>
              {/* Outer ring for target */}
              {isTarget && (
                <circle cx={nx} cy={CY} r="12" fill="none" stroke={COLOR_CORRECT} strokeWidth="1.5" opacity="0.5" />
              )}

              {/* Main circle */}
              <circle cx={nx} cy={CY} r={radius} fill={fill} stroke="white" strokeWidth="2" />

              {/* Label */}
              <text
                x={nx}
                y={labelY}
                fontSize="8.5"
                fontFamily={FONT_MAIN}
                fill={labelFill}
                textAnchor="middle"
                fontWeight={labelWeight}
              >
                {lesion.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function FeedbackPanel({ state, onAcknowledge }) {
  const { feedbackType, currentVignette: v, wrongCounts, timedOut } = state;
  if (!feedbackType || !v) return null;

  // correctData may be null for power-grid vignettes (lesion id prefix `pg_` doesn't map to lesion db)
  const correctData  = ALL_LESION_MAP[v.targetLesion] || null;
  const correctNerve = ALL_NERVE_MAP[v.targetNerve]   || { name: v.targetNerve };
  const timesWrong   = wrongCounts[v.id] || 0;

  const isPowerGrid = v.mode === 'powergrid';
  const isReverse   = v.mode === 'reverse';
  const lesionName  = correctData?.name || v.targetLesion;

  // ── Build explanation text ───────────────────────────────────
  let explanation = '';
  if (feedbackType === 'correct') {
    explanation = v.teachingPoint || '';
  } else if (feedbackType === 'partial') {
    // Correct nerve, wrong site
    explanation = isPowerGrid || isReverse
      ? `You matched the correct nerve. The lesion site is ${lesionName}.`
      : `You identified the ${correctNerve.name} nerve correctly. ${v.levelReason || ''}`.trim();
  } else {
    // Wrong nerve
    if (isPowerGrid) {
      explanation = `The deficit profile maps to the ${correctNerve.name} nerve at the ${lesionName} level.`;
    } else if (timesWrong >= 3) {
      explanation = `${correctNerve.name} nerve — ${lesionName}.`;
    } else if (timesWrong === 2) {
      explanation = v.nerveReason || `${correctNerve.name} nerve — ${lesionName}.`;
    } else {
      explanation = `${v.nerveReason || ''} ${v.levelReason || ''}`.trim()
                    || `${correctNerve.name} nerve — ${lesionName}.`;
    }
  }

  const isRootsMode = state.mode === 'roots';
  const isTrap = !!v.trap;
  const scoreDisplay = isTrap && feedbackType === 'correct' ? '+120' : FEEDBACK_SCORES[feedbackType];
  const feedbackLabel = timedOut        ? "⏱ TIME'S UP"
    : isRootsMode && feedbackType === 'partial' ? 'PARTIAL ROOT MATCH'
    : isRootsMode && feedbackType === 'wrong'   ? 'WRONG ROOTS'
    : isRootsMode && feedbackType === 'correct' ? 'CORRECT ROOTS'
    : FEEDBACK_LABELS[feedbackType];

  // Anatomy summary fields — only valid for standard vignettes with correctData
  const lostMotor   = correctData?.lost?.motor   || [];
  const sparedMotor = correctData?.spared?.motor || [];
  const lostSensory = correctData?.lost?.sensory  || [];
  const reflexes    = correctData?.reflexes        || '';
  const showAnatomy = !isPowerGrid && !isReverse
                   && !!correctData
                   && (feedbackType === 'correct' || timesWrong <= 1);

  const accentColor = feedbackType === 'correct' ? COLOR_CORRECT
                    : feedbackType === 'partial'  ? COLOR_PARTIAL : COLOR_WRONG;

  // Nerve color for glow effect on correct answers
  const nerveColor = correctNerve?.color || accentColor;

  // Feature A: Get selected lesion data (if applicable)
  const selectedData = state.selectedStation ? ALL_LESION_MAP[state.selectedStation] : null;
  const showDifferential = feedbackType === 'wrong' && !timedOut && state.selectedStation && selectedData && correctData;

  // Feature B: Show nerve illustration on correct/partial
  const showNerveIllustration = (feedbackType === 'correct' || feedbackType === 'partial')
                              && !isPowerGrid
                              && !isReverse
                              && correctNerve?.lesions
                              && correctNerve.lesions.length > 1;

  return (
    <div style={{ position: 'relative', margin: '4px 0' }}>
      {/* Nerve color glow — radial wash behind the panel on correct */}
      {feedbackType === 'correct' && (
        <div style={{
          position: 'absolute', inset: '-12px -8px', borderRadius: '16px',
          background: `radial-gradient(ellipse at 30% 40%, ${nerveColor}30 0%, transparent 70%)`,
          animation: 'nerveGlowFade 1.2s ease-out forwards',
          pointerEvents: 'none', zIndex: 0,
        }} />
      )}
    <div style={{
      position: 'relative', zIndex: 1,
      background: FEEDBACK_BG[feedbackType],
      border: `1px solid ${accentColor}33`,
      borderRadius: BORDER_RADIUS, padding: PANEL_PADDING,
      borderLeft: `4px solid ${accentColor}`,
      animation: 'feedbackSlideUp 0.2s ease-out',
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: accentColor, fontWeight: 700, fontSize: '13px', letterSpacing: '1px', fontFamily: FONT_MONO }}>
            {feedbackLabel}
          </span>
          {isTrap && (
            <span style={{ background: '#7C3AED22', color: '#7C3AED', border: '1px solid #7C3AED55', borderRadius: '4px', padding: '1px 6px', fontSize: '10px', fontWeight: 700, fontFamily: FONT_MONO, letterSpacing: '1px' }}>
              ⚡ TRAP CASE
            </span>
          )}
        </div>
        <span style={{ color: accentColor, fontSize: '14px', fontFamily: FONT_MONO }}>
          {scoreDisplay}
        </span>
      </div>

      {/* Answer */}
      <p style={{ color: COLOR_TEXT, fontSize: '14px', fontWeight: 600, margin: '0 0 8px 0' }}>
        {correctNerve.name} Nerve{correctData ? ` — ${correctData.name}` : ''}
      </p>

      {/* Explanation */}
      <p style={{ color: COLOR_TEXT_MUTED, fontSize: '13.5px', lineHeight: '1.6', margin: '0 0 10px 0' }}>
        <GlossaryText text={explanation} />
      </p>

      {/* "Got it" acknowledgment gate — required before Next unlocks on partial/wrong answers */}
      {feedbackType !== 'correct' && !timedOut && !state.canProceed && onAcknowledge && (
        <button
          onClick={onAcknowledge}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: `${accentColor}12`, border: `1px solid ${accentColor}40`,
            borderRadius: '6px', padding: '7px 14px', fontSize: '12px', fontWeight: 600,
            color: accentColor, cursor: 'pointer', fontFamily: FONT_MAIN,
            transition: 'all 0.15s', marginBottom: '12px',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = `${accentColor}22`; e.currentTarget.style.borderColor = `${accentColor}80`; }}
          onMouseLeave={e => { e.currentTarget.style.background = `${accentColor}12`; e.currentTarget.style.borderColor = `${accentColor}40`; }}
        >
          Got it →
        </button>
      )}

      {/* Trap mimic reason */}
      {isTrap && feedbackType !== 'correct' && v.mimicReason && (
        <div style={{ background: '#7C3AED11', border: '1px solid #7C3AED33', borderRadius: '6px', padding: '8px 12px', marginBottom: '12px' }}>
          <span style={{ color: '#7C3AED', fontSize: '10px', fontWeight: 700, fontFamily: FONT_MONO, letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>WHY THE OBVIOUS ANSWER IS WRONG</span>
          <p style={{ color: COLOR_TEXT_MUTED, fontSize: '12.5px', lineHeight: '1.6', margin: 0 }}>
            <GlossaryText text={v.mimicReason} />
          </p>
        </div>
      )}

      {/* Feature B: Nerve Illustration */}
      {showNerveIllustration && (
        <NerveIllustration nerve={correctNerve} />
      )}

      {/* Feature A: Differential Comparison */}
      {showDifferential && (
        <DifferentialComparison selectedData={selectedData} correctData={correctData} />
      )}

      {/* Anatomy summary — only for standard mode with valid lesion data */}
      {showAnatomy && (
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '12px', color: COLOR_TEXT_FAINT, marginBottom: '12px' }}>
          {lostMotor.length   > 0 && <div><span style={{ color: COLOR_WRONG    }}>Lost:</span>    <GlossaryText text={lostMotor.join(', ')}   /></div>}
          {sparedMotor.length > 0 && <div><span style={{ color: COLOR_CORRECT  }}>Spared:</span>  <GlossaryText text={sparedMotor.join(', ')} /></div>}
          {lostSensory.length > 0 && <div><span style={{ color: COLOR_PARTIAL  }}>Sensory:</span> <GlossaryText text={lostSensory.join(', ')} /></div>}
          {reflexes && reflexes !== 'None' && reflexes !== 'None specific' && (
            <div><span style={{ color: COLOR_REFLEX }}>Reflexes:</span> {reflexes}</div>
          )}
        </div>
      )}

      {/* Textbook key concept */}
      {v.textbook && (
        <p style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', margin: '0 0 14px 0', fontStyle: 'italic' }}>
          {isReverse ? 'Answer: ' : 'Key concept: '}{v.textbook}
        </p>
      )}
    </div>
    </div>
  );
}
