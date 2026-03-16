import { useState } from 'react';
import { VIGNETTES } from '../data/vignettes';
import { LOWER_VIGNETTES } from '../data/lowerVignettes';
import { TRAP_VIGNETTES } from '../data/trapVignettes';
import { PLEXUS_VIGNETTES } from '../data/plexusVignettes';
import { UPPER_REVERSE, LOWER_REVERSE, PLEXUS_REVERSE, ALL_REVERSE } from '../data/reverseVignettes';
import { UPPER_POWER_GRID, LOWER_POWER_GRID, PLEXUS_POWER_GRID, ALL_POWER_GRID } from '../data/powerGridVignettes';
import { TIERS } from '../engine/storage';
import {
  FONT_MAIN, FONT_MONO, FONT_DISPLAY, COLOR_ACCENT, COLOR_TEXT, COLOR_TEXT_FAINT, COLOR_TEXT_GHOST,
  COLOR_BG, COLOR_BG_MUTED, COLOR_BORDER, COLOR_BORDER_LIGHT, COLOR_CORRECT,
} from '../theme';

const RING_RADIUS = 22;
const RING_STROKE = 4;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS; // ~138.23, constant since radius is fixed

/** Circular SVG progress ring showing today's study count vs daily goal. */
function DailyRing({ count, goal = 20 }) {
  const progress = Math.min(count / goal, 1);
  const dashOffset = RING_CIRCUMFERENCE * (1 - progress);
  const isComplete = count >= goal;
  const ringColor = isComplete ? COLOR_CORRECT : COLOR_ACCENT;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '16px' }}>
      <svg width={60} height={60} style={{ overflow: 'visible' }}>
        {/* Background track */}
        <circle cx={30} cy={30} r={RING_RADIUS} fill="none" stroke={COLOR_BORDER} strokeWidth={RING_STROKE} />
        {/* Progress arc */}
        <circle cx={30} cy={30} r={RING_RADIUS} fill="none"
          stroke={ringColor}
          strokeWidth={RING_STROKE}
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          transform="rotate(-90 30 30)"
          style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.3s ease' }}
        />
        {/* Center count */}
        <text x={30} y={27} textAnchor="middle"
          fill={COLOR_TEXT} fontSize="13" fontWeight="700" fontFamily={FONT_MONO}>
          {Math.min(count, goal)}
        </text>
        <text x={30} y={41} textAnchor="middle"
          fill={COLOR_TEXT_GHOST} fontSize="8.5" fontFamily={FONT_MONO}>
          /{goal}
        </text>
      </svg>
      <span style={{ fontSize: '9px', color: COLOR_TEXT_GHOST, fontFamily: FONT_MONO, letterSpacing: '1.5px', marginTop: '3px' }}>
        TODAY
      </span>
    </div>
  );
}

const DISTRICT_OPTIONS = [
  { id: 'upper',  label: 'Upper District',  sub: 'Brachial plexus · C5–T1' },
  { id: 'lower',  label: 'Lower District',  sub: 'Lumbosacral plexus · L2–S2' },
  { id: 'mixed',  label: 'Mixed Mode',      sub: 'Both districts combined' },
  { id: 'plexus', label: 'Plexus Level',    sub: 'Trunks & cords · C5–T1' },
];

function vignetteCount(district, tier, highYieldOnly = false) {
  const config = TIERS[tier];
  const pool = district === 'upper' ? VIGNETTES
             : district === 'lower' ? LOWER_VIGNETTES
             : district === 'plexus' ? PLEXUS_VIGNETTES
             : [...VIGNETTES, ...LOWER_VIGNETTES];
  const base = pool.filter(v => config.difficulties.includes(v.difficulty));
  // Trap vignettes only exist for upper/lower districts, not plexus
  const traps = (tier >= 2 && district !== 'plexus')
    ? TRAP_VIGNETTES.filter(t => district === 'mixed' || t.district === district)
    : [];
  const combined = [...base, ...traps];
  if (highYieldOnly) {
    const hy = combined.filter(v => v.highYield);
    return hy.length > 0 ? hy.length : combined.length;
  }
  return combined.length;
}

function trapCount(district, tier) {
  if (tier < 2 || district === 'plexus') return 0;
  return TRAP_VIGNETTES.filter(t => district === 'mixed' || t.district === district).length;
}

function stationCount(district) {
  return district === 'upper' ? 15 : district === 'lower' ? 10 : district === 'plexus' ? 6 : 25;
}
function nerveCount(district) {
  return district === 'upper' ? 5 : district === 'lower' ? 5 : district === 'plexus' ? 6 : 10;
}
function reverseCount(district, tier, highYieldOnly = false) {
  const source = district === 'upper' ? UPPER_REVERSE
               : district === 'lower' ? LOWER_REVERSE
               : district === 'plexus' ? PLEXUS_REVERSE
               : ALL_REVERSE;
  const pool = tier === 1 ? source.filter(v => v.highYield) : source;
  if (highYieldOnly) {
    const hy = pool.filter(v => v.highYield);
    return hy.length > 0 ? hy.length : pool.length;
  }
  return pool.length;
}
function powerGridCount(district, highYieldOnly = false) {
  const source = district === 'upper' ? UPPER_POWER_GRID
               : district === 'lower' ? LOWER_POWER_GRID
               : district === 'plexus' ? PLEXUS_POWER_GRID
               : ALL_POWER_GRID;
  if (highYieldOnly) {
    const hy = source.filter(v => v.highYield);
    return hy.length > 0 ? hy.length : source.length;
  }
  return source.length;
}

const TIME_OPTIONS = [
  { label: '∞', value: 0, sub: 'Unlimited' },
  { label: '60s', value: 60, sub: 'Relaxed' },
  { label: '45s', value: 45, sub: 'Standard' },
  { label: '30s', value: 30, sub: 'Exam-like' },
];


/** Animated mini subway map — draws nerve lines in one by one on mount. */
function MetroSketch() {
  const LINES = [
    { color: '#0891B2', y: 10, x1: 24,  x2: 244, stations: [78,  154, 237] },
    { color: '#7C3AED', y: 26, x1: 40,  x2: 218, stations: [96,  174]      },
    { color: '#D97706', y: 42, x1: 16,  x2: 232, stations: [70,  138, 218] },
    { color: '#059669', y: 58, x1: 50,  x2: 228, stations: [106, 194]      },
    { color: '#E11D48', y: 74, x1: 28,  x2: 198, stations: [86,  154]      },
  ];

  return (
    <svg
      viewBox="0 0 260 84"
      style={{ width: '220px', marginBottom: '20px', display: 'block', overflow: 'visible' }}
      aria-hidden="true"
    >
      <defs>
        <style>{`
          @keyframes nmLine { to { stroke-dashoffset: 0; } }
          @keyframes nmDot  { to { opacity: 1; transform: scale(1); } }
        `}</style>
      </defs>

      {LINES.map((ln, i) => {
        const len = ln.x2 - ln.x1;
        const lineDelay = i * 0.28;
        const dotDelay  = lineDelay + 0.38;
        return (
          <g key={i}>
            <line
              x1={ln.x1} y1={ln.y} x2={ln.x2} y2={ln.y}
              stroke={ln.color} strokeWidth="2.5" strokeLinecap="round"
              style={{
                strokeDasharray: len,
                strokeDashoffset: len,
                animation: `nmLine 0.48s cubic-bezier(0.4,0,0.2,1) ${lineDelay}s forwards`,
              }}
            />
            {ln.stations.map((sx, j) => (
              <circle
                key={j}
                cx={sx} cy={ln.y} r={4.5}
                fill={COLOR_BG} stroke={ln.color} strokeWidth="2"
                style={{
                  opacity: 0,
                  transformBox: 'fill-box',
                  transformOrigin: 'center',
                  transform: 'scale(0)',
                  animation: `nmDot 0.22s ease-out ${dotDelay + j * 0.07}s forwards`,
                }}
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export default function StartScreen({ onStart, onBrowse, onStartReview, onStudy, dueCount = 0, recommendedTier = 2, isMobile = false, dailyCount = 0 }) {
  const [selectedTier, setSelectedTier] = useState(recommendedTier);
  const [selectedDistrict, setSelectedDistrict] = useState('upper');
  const [selectedTime, setSelectedTime] = useState(0); // 0 = unlimited
  const [highYieldOnly, setHighYieldOnly] = useState(false);
  // 'standard' | 'reverse' | 'powergrid'
  const [gameMode, setGameMode] = useState('standard');
  const [showCustomize, setShowCustomize] = useState(false);

  const handleQuickStart = () => {
    onStart(recommendedTier, 'upper', false, 0, false, 'standard');
  };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      minHeight: '500px', textAlign: 'center',
      padding: isMobile ? '24px 16px' : '32px 40px',
    }}>
      <MetroSketch />
      <div style={{ color: COLOR_ACCENT, fontSize: '44px', fontWeight: 400, letterSpacing: '7px', fontFamily: FONT_DISPLAY, marginBottom: '8px', animation: 'titleGlow 4s ease-in-out infinite' }}>
        NEUROMETRO
      </div>
      <div style={{ color: COLOR_TEXT_GHOST, fontSize: '12px', letterSpacing: '3.5px', marginBottom: '28px', fontFamily: FONT_MONO }}>
        PERIPHERAL NERVOUS SYSTEM
      </div>

      {/* Daily progress ring — shows today's study count */}
      <DailyRing count={dailyCount} />

      {/* Quick Start button */}
      <button
        onClick={handleQuickStart}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = `0 4px 20px ${COLOR_ACCENT}55`; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}
        style={{
          background: COLOR_ACCENT, color: COLOR_BG, border: 'none', borderRadius: '10px',
          padding: '14px 48px', fontSize: '16px', fontWeight: 700, cursor: 'pointer',
          fontFamily: FONT_MAIN, letterSpacing: '1px', marginBottom: '6px',
          transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        }}
      >
        QUICK START
      </button>
      <div style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO, marginBottom: '20px' }}>
        Upper District · {TIERS[recommendedTier]?.name || 'Tier 2'} · Standard · Unlimited time
      </div>

      {/* Review Due button — shown prominently when there are due cases */}
      {onStartReview && dueCount > 0 && (
        <button
          onClick={onStartReview}
          style={{
            marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px',
            background: '#0F766E0A', color: '#0F766E',
            border: '1.5px solid #0F766E', borderRadius: '8px',
            padding: '10px 28px', fontSize: '13px', fontWeight: 700, cursor: 'pointer',
            fontFamily: FONT_MAIN, letterSpacing: '0.3px', transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#0F766E18'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#0F766E0A'; }}
        >
          <span style={{ fontSize: '15px' }}>🔁</span>
          <span>Review Due</span>
          <span style={{
            background: '#0F766E', color: '#fff', borderRadius: '10px',
            padding: '1px 7px', fontSize: '11px', fontWeight: 800, fontFamily: FONT_MONO,
          }}>
            {dueCount}
          </span>
        </button>
      )}

      {/* Customize toggle */}
      <button
        onClick={() => setShowCustomize(c => !c)}
        style={{
          background: 'transparent', border: `1px solid ${COLOR_BORDER_LIGHT}`,
          borderRadius: '8px', padding: '8px 24px', fontSize: '13px',
          color: showCustomize ? COLOR_ACCENT : COLOR_TEXT_FAINT,
          cursor: 'pointer', fontFamily: FONT_MAIN, fontWeight: 600,
          transition: 'all 0.15s', marginBottom: '16px',
          borderColor: showCustomize ? COLOR_ACCENT : COLOR_BORDER_LIGHT,
        }}
        onMouseEnter={e => { if (!showCustomize) { e.currentTarget.style.borderColor = COLOR_ACCENT; e.currentTarget.style.color = COLOR_ACCENT; } }}
        onMouseLeave={e => { if (!showCustomize) { e.currentTarget.style.borderColor = COLOR_BORDER_LIGHT; e.currentTarget.style.color = COLOR_TEXT_FAINT; } }}
      >
        {showCustomize ? '▾ Hide Options' : '▸ Customize'}
      </button>

      {/* Collapsible configuration section */}
      {showCustomize && (
        <div style={{ animation: 'fadeSlideIn 0.2s ease-out' }}>

      {/* District selector */}
      <div style={{ marginBottom: '24px', width: '100%', maxWidth: '360px' }}>
        <div style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO, letterSpacing: '2px', marginBottom: '10px' }}>
          DISTRICT
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          {DISTRICT_OPTIONS.map(d => {
            const isSelected = selectedDistrict === d.id;
            return (
              <button key={d.id} onClick={() => setSelectedDistrict(d.id)} style={{
                flex: 1, padding: '9px 6px', borderRadius: '8px', cursor: 'pointer',
                background: isSelected ? `${COLOR_ACCENT}0D` : COLOR_BG,
                border: isSelected ? `1.5px solid ${COLOR_ACCENT}` : `1px solid ${COLOR_BORDER_LIGHT}`,
                transition: 'all 0.15s ease', fontFamily: FONT_MAIN, textAlign: 'center',
              }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: isSelected ? COLOR_ACCENT : COLOR_TEXT_FAINT }}>
                  {d.label}
                </div>
                <div style={{ fontSize: '10px', color: COLOR_TEXT_GHOST, marginTop: '2px' }}>
                  {d.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tier selector */}
      <div style={{ marginBottom: '24px', width: '100%', maxWidth: '360px' }}>
        <div style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO, letterSpacing: '2px', marginBottom: '10px' }}>
          DIFFICULTY
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {[1, 2, 3].map(tier => {
            const config = TIERS[tier];
            const isSelected = selectedTier === tier;
            const isRecommended = recommendedTier === tier;
            const count = vignetteCount(selectedDistrict, tier);
            return (
              <button key={tier} onClick={() => setSelectedTier(tier)} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '10px 14px', borderRadius: '8px', cursor: 'pointer',
                background: isSelected ? `${COLOR_ACCENT}0D` : COLOR_BG,
                border: isSelected ? `1.5px solid ${COLOR_ACCENT}` : `1px solid ${COLOR_BORDER_LIGHT}`,
                transition: 'all 0.15s ease', fontFamily: FONT_MAIN,
              }}>
                <div style={{
                  width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0,
                  border: `2px solid ${isSelected ? COLOR_ACCENT : COLOR_BORDER}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {isSelected && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: COLOR_ACCENT }} />}
                </div>
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: isSelected ? COLOR_TEXT : COLOR_TEXT_FAINT }}>
                    {config.name}
                    {isRecommended && (
                      <span style={{ fontSize: '10px', fontWeight: 600, color: COLOR_CORRECT, marginLeft: '8px', fontFamily: FONT_MONO }}>
                        RECOMMENDED
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '12px', color: COLOR_TEXT_GHOST, marginTop: '2px' }}>
                    {config.label} · {count} cases
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time limit selector */}
      <div style={{ marginBottom: '24px', width: '100%', maxWidth: '360px' }}>
        <div style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO, letterSpacing: '2px', marginBottom: '10px' }}>
          TIME LIMIT
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {TIME_OPTIONS.map(opt => {
            const isSelected = selectedTime === opt.value;
            return (
              <button key={opt.value} onClick={() => setSelectedTime(opt.value)} style={{
                flex: 1, padding: '9px 6px', borderRadius: '8px', cursor: 'pointer',
                background: isSelected ? `${COLOR_ACCENT}0D` : COLOR_BG,
                border: isSelected ? `1.5px solid ${COLOR_ACCENT}` : `1px solid ${COLOR_BORDER_LIGHT}`,
                transition: 'all 0.15s ease', fontFamily: FONT_MAIN, textAlign: 'center',
              }}>
                <div style={{ fontSize: '14px', fontWeight: 700, color: isSelected ? COLOR_ACCENT : COLOR_TEXT_FAINT, fontFamily: FONT_MONO }}>
                  {opt.label}
                </div>
                <div style={{ fontSize: '10px', color: COLOR_TEXT_GHOST, marginTop: '2px' }}>
                  {opt.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* High-Yield Only toggle */}
      <div style={{ marginBottom: '20px', width: '100%', maxWidth: '360px' }}>
        <button
          onClick={() => setHighYieldOnly(h => !h)}
          style={{
            display: 'flex', alignItems: 'center', gap: '10px', width: '100%',
            padding: '10px 14px', borderRadius: '8px', cursor: 'pointer',
            background: highYieldOnly ? '#EAB30808' : COLOR_BG,
            border: highYieldOnly ? '1.5px solid #EAB308' : `1px solid ${COLOR_BORDER_LIGHT}`,
            transition: 'all 0.15s ease', fontFamily: FONT_MAIN, textAlign: 'left',
          }}
        >
          <div style={{
            width: '18px', height: '18px', borderRadius: '4px', flexShrink: 0,
            border: `2px solid ${highYieldOnly ? '#EAB308' : COLOR_BORDER}`,
            background: highYieldOnly ? '#EAB308' : 'transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {highYieldOnly && <span style={{ color: '#000', fontSize: '11px', fontWeight: 900, lineHeight: 1 }}>✓</span>}
          </div>
          <div style={{ flex: 1 }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: highYieldOnly ? '#92400E' : COLOR_TEXT_FAINT }}>
              ⭐ High-Yield Only
            </span>
            <span style={{ fontSize: '11px', color: COLOR_TEXT_GHOST, marginLeft: '10px' }}>
              Top-priority USMLE content · {vignetteCount(selectedDistrict, selectedTier, true)} cases
            </span>
          </div>
        </button>
      </div>

      {/* Game Mode selector */}
      <div style={{ marginBottom: '20px', width: '100%', maxWidth: '360px' }}>
        <div style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO, letterSpacing: '2px', marginBottom: '10px' }}>
          MODE
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {[
            { id: 'standard',  label: 'Standard',    icon: '→', desc: 'Clinical vignette → identify nerve + site', count: vignetteCount(selectedDistrict, selectedTier, highYieldOnly), color: COLOR_ACCENT },
            { id: 'reverse',   label: 'Reverse',     icon: '←', desc: 'Deficit profile narrative → identify lesion', count: reverseCount(selectedDistrict, selectedTier, highYieldOnly), color: '#0891B2' },
            { id: 'powergrid', label: 'Power Grid',  icon: '⚡', desc: 'Raw deficit table — no narrative, no hints', count: powerGridCount(selectedDistrict, highYieldOnly), color: '#7C3AED' },
            { id: 'roots',     label: 'Root Levels', icon: '⊕', desc: 'Clinical vignette → identify spinal roots', count: vignetteCount(selectedDistrict, selectedTier, highYieldOnly), color: '#059669' },
          ].map(opt => {
            const isSelected = gameMode === opt.id;
            return (
              <button key={opt.id} onClick={() => setGameMode(opt.id)} style={{
                display: 'flex', alignItems: 'center', gap: '10px', width: '100%',
                padding: '10px 14px', borderRadius: '8px', cursor: 'pointer',
                background: isSelected ? `${opt.color}0D` : COLOR_BG,
                border: isSelected ? `1.5px solid ${opt.color}` : `1px solid ${COLOR_BORDER_LIGHT}`,
                transition: 'all 0.15s ease', fontFamily: FONT_MAIN, textAlign: 'left',
              }}>
                <div style={{
                  width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0,
                  border: `2px solid ${isSelected ? opt.color : COLOR_BORDER}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {isSelected && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: opt.color }} />}
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: isSelected ? opt.color : COLOR_TEXT_FAINT }}>
                    {opt.icon} {opt.label}
                  </span>
                  <span style={{ fontSize: '11px', color: COLOR_TEXT_GHOST, marginLeft: '10px' }}>
                    {opt.desc} · {opt.count} cases
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '24px', marginBottom: '28px', fontSize: '12px', color: COLOR_TEXT_GHOST, fontFamily: FONT_MONO, flexWrap: 'wrap', justifyContent: 'center' }}>
        <span>{nerveCount(selectedDistrict)} NERVES</span>
        <span>·</span>
        <span>{stationCount(selectedDistrict)} SITES</span>
        <span>·</span>
        <span>
          {gameMode === 'reverse'   ? reverseCount(selectedDistrict, selectedTier, highYieldOnly)
         : gameMode === 'powergrid' ? powerGridCount(selectedDistrict, highYieldOnly)
         : vignetteCount(selectedDistrict, selectedTier, highYieldOnly)} CASES
        </span>
        {gameMode === 'standard' && trapCount(selectedDistrict, selectedTier) > 0 && (
          <>
            <span>·</span>
            <span style={{ color: '#7C3AED' }}>⚡ {trapCount(selectedDistrict, selectedTier)} TRAPS</span>
          </>
        )}
        {highYieldOnly && <span style={{ color: '#92400E' }}>⭐ HY ONLY</span>}
        {gameMode === 'reverse'   && <span style={{ color: '#0891B2' }}>← REVERSE</span>}
        {gameMode === 'powergrid' && <span style={{ color: '#7C3AED' }}>⚡ POWER GRID</span>}
        {gameMode === 'roots'     && <span style={{ color: '#059669' }}>⊕ ROOT LEVELS</span>}
      </div>

      <button
        onClick={() => onStart(selectedTier, selectedDistrict, selectedTime > 0, selectedTime, highYieldOnly, gameMode)}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = `0 4px 20px ${COLOR_ACCENT}55`; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}
        style={{
          background: COLOR_ACCENT, color: COLOR_BG, border: 'none', borderRadius: '10px',
          padding: '14px 48px', fontSize: '16px', fontWeight: 700, cursor: 'pointer',
          fontFamily: FONT_MAIN, letterSpacing: '1px',
          transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        }}
      >
        START
      </button>

        </div>
      )}

      {/* Secondary action buttons */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {onStudy && (
          <button
            onClick={onStudy}
            style={{
              background: 'transparent', color: '#7C3AED',
              border: '1px solid #7C3AED60', borderRadius: '8px',
              padding: '9px 24px', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
              fontFamily: FONT_MAIN, letterSpacing: '0.3px', transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#7C3AED10'; e.currentTarget.style.borderColor = '#7C3AED'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#7C3AED60'; }}
          >
            📖 Study
          </button>
        )}
        {onBrowse && (
          <button
            onClick={() => onBrowse(selectedDistrict)}
            style={{
              background: 'transparent', color: COLOR_TEXT_FAINT,
              border: `1px solid ${COLOR_BORDER_LIGHT}`, borderRadius: '8px',
              padding: '9px 24px', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
              fontFamily: FONT_MAIN, letterSpacing: '0.3px', transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = COLOR_ACCENT; e.currentTarget.style.color = COLOR_ACCENT; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = COLOR_BORDER_LIGHT; e.currentTarget.style.color = COLOR_TEXT_FAINT; }}
          >
            Browse Anatomy
          </button>
        )}
      </div>
    </div>
  );
}
