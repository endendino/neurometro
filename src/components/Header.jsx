import { PHASES } from '../engine/reducer';
import { TIERS } from '../engine/storage';
import { FONT_MAIN, FONT_MONO, COLOR_ACCENT, COLOR_BORDER, COLOR_TEXT_FAINT, COLOR_TEXT_GHOST, COLOR_BG_MUTED, COLOR_BORDER_MUTED } from '../theme';

const DISTRICT_INFO = {
  upper:  { label: 'Upper',  sub: 'C5–T1'  },
  lower:  { label: 'Lower',  sub: 'L2–S2'  },
  mixed:  { label: 'Mixed',  sub: 'Both'   },
  plexus: { label: 'Plexus', sub: 'Trunks & Cords' },
};

const TIER_BADGE_COLOR = {
  1: '#059669',   // Learning — green
  2: '#0891B2',   // Standard — teal/accent
  3: '#7C3AED',   // Challenge — purple
};

function Badge({ label, sub, color }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '5px',
      background: `${color}10`, border: `1px solid ${color}25`,
      borderRadius: '6px', padding: '2px 8px',
    }}>
      <span style={{
        fontFamily: FONT_MONO, fontSize: '11px', fontWeight: 700,
        color, letterSpacing: '0.5px',
      }}>{label}</span>
      {sub && (
        <span style={{
          fontFamily: FONT_MAIN, fontSize: '11px',
          color: COLOR_TEXT_FAINT,
        }}>{sub}</span>
      )}
    </div>
  );
}

export default function Header({ state, onShowStats, isMobile = false }) {
  const isPlaying = state.phase !== PHASES.START && state.phase !== PHASES.SUMMARY;
  const district = DISTRICT_INFO[state.district] || DISTRICT_INFO.upper;
  const tier = state.tier || 2;
  const tierLabel = TIERS[tier]?.name || 'Standard';
  const tierColor = TIER_BADGE_COLOR[tier] || '#0891B2';

  const isDrill = state.isDrill;
  const isHighYield = state.highYieldOnly;
  const showStatsBtn = state.phase === PHASES.START || state.phase === PHASES.SUMMARY;

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: isMobile ? '0 12px' : '0 20px',
      height: isMobile ? '44px' : '52px',
      borderBottom: `1px solid ${COLOR_BORDER}`,
      flexShrink: 0,
    }}>
      {/* Left: logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span style={{
          color: COLOR_ACCENT, fontWeight: 800,
          fontSize: isMobile ? '15px' : '18px',
          letterSpacing: isMobile ? '1px' : '2px',
          fontFamily: FONT_MAIN,
        }}>NEUROMETRO</span>
        {!isMobile && <span style={{ color: COLOR_BORDER, fontSize: '12px' }}>v0.1</span>}
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        {/* Stats button — visible from start/summary screens */}
        {showStatsBtn && onShowStats && (
          <button
            onClick={onShowStats}
            style={{
              background: 'transparent', border: `1px solid ${COLOR_BORDER_MUTED}`,
              borderRadius: '6px', padding: isMobile ? '3px 8px' : '4px 10px',
              fontSize: '12px', fontFamily: FONT_MAIN, fontWeight: 600,
              color: COLOR_TEXT_FAINT, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '4px',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = COLOR_ACCENT; e.currentTarget.style.color = COLOR_ACCENT; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = COLOR_BORDER_MUTED; e.currentTarget.style.color = COLOR_TEXT_FAINT; }}
          >
            📊 Stats
          </button>
        )}

        {/* Context badges shown during gameplay */}
        {isPlaying && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'nowrap' }}>
            {isDrill && <Badge label="DRILL" sub={null} color="#7C3AED" />}
            {isHighYield && !isDrill && <Badge label="HY" sub={null} color="#CA8A04" />}
            {state.mode === 'reverse'   && !isMobile && <Badge label="REVERSE"    sub={null} color={COLOR_ACCENT} />}
            {state.mode === 'powergrid' && !isMobile && <Badge label="POWER GRID" sub={null} color="#7C3AED" />}
            {state.mode === 'roots'     && !isMobile && <Badge label="ROOTS"      sub={null} color="#059669" />}
            {/* On mobile: show district sub only if space allows */}
            <Badge label={district.label} sub={isMobile ? null : district.sub} color={COLOR_TEXT_FAINT} />
            <Badge label={tierLabel.toUpperCase()} sub={null} color={tierColor} />
          </div>
        )}
      </div>
    </div>
  );
}
