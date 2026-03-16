import { useState, useEffect, useRef } from 'react';
import { PHASES } from '../engine/reducer';
import { TIERS } from '../engine/storage';
import { FONT_MAIN, FONT_MONO, COLOR_ACCENT, COLOR_BORDER, COLOR_TEXT_FAINT, COLOR_TEXT_GHOST, COLOR_BG, COLOR_BG_SUBTLE, COLOR_BORDER_MUTED, COLOR_BORDER_LIGHT } from '../theme';

const DISTRICT_INFO = {
  upper:  { label: 'Upper',  sub: 'C5–T1'  },
  lower:  { label: 'Lower',  sub: 'L2–S2'  },
  mixed:  { label: 'Mixed',  sub: 'Both'   },
  plexus: { label: 'Plexus', sub: 'Trunks & Cords' },
};

const DISTRICTS = [
  { id: 'upper',  label: 'Upper',  sub: 'C5–T1',         color: COLOR_TEXT_FAINT },
  { id: 'lower',  label: 'Lower',  sub: 'L2–S2',         color: COLOR_TEXT_FAINT },
  { id: 'plexus', label: 'Plexus', sub: 'Trunks & Cords', color: COLOR_TEXT_FAINT },
  { id: 'mixed',  label: 'Mixed',  sub: 'Upper + Lower',  color: COLOR_TEXT_FAINT },
];

const MODES = [
  { id: 'standard',  label: 'Standard',   sub: 'Identify the lesion',   color: COLOR_TEXT_FAINT },
  { id: 'reverse',   label: 'Reverse',    sub: 'Name the nerve',        color: COLOR_ACCENT },
  { id: 'powergrid', label: 'Power Grid', sub: 'Batch all deficits',    color: '#7C3AED' },
  { id: 'roots',     label: 'Roots',      sub: 'Select spinal levels',  color: '#059669' },
];

const TIER_BADGE_COLOR = {
  1: '#059669',
  2: '#0891B2',
  3: '#7C3AED',
};

// A static badge (no interaction)
function Badge({ label, sub, color }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '5px',
      background: `${color}10`, border: `1px solid ${color}25`,
      borderRadius: '6px', padding: '2px 8px',
    }}>
      <span style={{ fontFamily: FONT_MONO, fontSize: '11px', fontWeight: 700, color, letterSpacing: '0.5px' }}>{label}</span>
      {sub && <span style={{ fontFamily: FONT_MAIN, fontSize: '11px', color: COLOR_TEXT_FAINT }}>{sub}</span>}
    </div>
  );
}

// A clickable badge that opens a dropdown
function SwitchBadge({ label, sub, color, options, currentId, onSelect, isMobile }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(o => !o)}
        title="Click to switch"
        style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          background: open ? `${color}18` : `${color}10`,
          border: `1px solid ${open ? color : `${color}40`}`,
          borderRadius: '6px', padding: '2px 8px',
          cursor: 'pointer', transition: 'all 0.15s',
        }}
        onMouseEnter={e => { if (!open) e.currentTarget.style.borderColor = `${color}80`; }}
        onMouseLeave={e => { if (!open) e.currentTarget.style.borderColor = `${color}40`; }}
      >
        <span style={{ fontFamily: FONT_MONO, fontSize: '11px', fontWeight: 700, color, letterSpacing: '0.5px' }}>{label}</span>
        {sub && !isMobile && <span style={{ fontFamily: FONT_MAIN, fontSize: '11px', color: COLOR_TEXT_FAINT }}>{sub}</span>}
        <span style={{ fontSize: '9px', color, opacity: 0.6, marginLeft: '1px' }}>▾</span>
      </button>

      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 200,
          background: COLOR_BG, border: `1px solid ${COLOR_BORDER_LIGHT}`,
          borderRadius: '10px', padding: '6px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          minWidth: '170px',
        }}>
          {options.map(opt => {
            const isCurrent = opt.id === currentId;
            return (
              <button
                key={opt.id}
                onClick={() => { if (!isCurrent) { onSelect(opt.id); setOpen(false); } else setOpen(false); }}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                  width: '100%', padding: '7px 10px',
                  background: isCurrent ? `${opt.color}14` : 'transparent',
                  border: 'none', borderRadius: '7px', cursor: isCurrent ? 'default' : 'pointer',
                  transition: 'background 0.12s',
                }}
                onMouseEnter={e => { if (!isCurrent) e.currentTarget.style.background = COLOR_BG_SUBTLE; }}
                onMouseLeave={e => { if (!isCurrent) e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{
                    fontFamily: FONT_MONO, fontSize: '11px', fontWeight: 700,
                    color: isCurrent ? opt.color : COLOR_TEXT_FAINT, letterSpacing: '0.4px',
                  }}>{opt.label}</span>
                  {isCurrent && <span style={{ fontSize: '10px', color: opt.color }}>✓</span>}
                </div>
                <span style={{ fontFamily: FONT_MAIN, fontSize: '10px', color: COLOR_TEXT_GHOST, marginTop: '1px' }}>{opt.sub}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Header({ state, onShowStats, onSwitchDistrict, onSwitchMode, isMobile = false }) {
  const isPlaying = state.phase !== PHASES.START && state.phase !== PHASES.SUMMARY;
  const district = DISTRICT_INFO[state.district] || DISTRICT_INFO.upper;
  const tier = state.tier || 2;
  const tierLabel = TIERS[tier]?.name || 'Standard';
  const tierColor = TIER_BADGE_COLOR[tier] || '#0891B2';

  const isDrill = state.isDrill;
  const isHighYield = state.highYieldOnly;
  const showStatsBtn = state.phase === PHASES.START || state.phase === PHASES.SUMMARY;

  // Mode badge label/color for the current mode
  const modeInfo = MODES.find(m => m.id === (state.mode || 'standard')) || MODES[0];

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
        {/* Stats button */}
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

        {/* Context badges during gameplay */}
        {isPlaying && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'nowrap' }}>
            {isDrill && <Badge label="DRILL" sub={null} color="#7C3AED" />}
            {isHighYield && !isDrill && <Badge label="HY" sub={null} color="#CA8A04" />}

            {/* Mode switcher — always visible during play */}
            {!isDrill && onSwitchMode && (
              <SwitchBadge
                label={modeInfo.label.toUpperCase().replace(' ', '\u00A0')}
                sub={null}
                color={modeInfo.color}
                options={MODES}
                currentId={state.mode || 'standard'}
                onSelect={onSwitchMode}
                isMobile={isMobile}
              />
            )}
            {!isDrill && !onSwitchMode && state.mode !== 'standard' && (
              <Badge label={modeInfo.label.toUpperCase()} sub={null} color={modeInfo.color} />
            )}

            {/* District switcher */}
            {!isDrill && onSwitchDistrict && (
              <SwitchBadge
                label={district.label.toUpperCase()}
                sub={isMobile ? null : district.sub}
                color={COLOR_TEXT_FAINT}
                options={DISTRICTS}
                currentId={state.district || 'upper'}
                onSelect={onSwitchDistrict}
                isMobile={isMobile}
              />
            )}
            {(!onSwitchDistrict || isDrill) && (
              <Badge label={district.label.toUpperCase()} sub={isMobile ? null : district.sub} color={COLOR_TEXT_FAINT} />
            )}

            <Badge label={tierLabel.toUpperCase()} sub={null} color={tierColor} />
          </div>
        )}
      </div>
    </div>
  );
}
