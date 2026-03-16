// ============================================================
// POWER GRID CARD — Mode C question display
// Shows the structured deficit profile: lost motor, spared motor,
// sensory changes, and reflex findings.
// Player must identify nerve + lesion from this data alone.
// ============================================================

import {
  FONT_MAIN, FONT_MONO,
  COLOR_BG, COLOR_BORDER, COLOR_TEXT, COLOR_TEXT_FAINT, COLOR_TEXT_GHOST,
  COLOR_CORRECT, COLOR_WRONG, COLOR_PARTIAL, COLOR_REFLEX, COLOR_ACCENT,
  COLOR_BG_MUTED, BORDER_RADIUS,
} from '../theme';

function GridRow({ label, items, color, emptyLabel = '—' }) {
  if (!items || items.length === 0) {
    return (
      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
        <span style={{ width: '110px', flexShrink: 0, color: COLOR_TEXT_GHOST, fontSize: '11px', fontWeight: 700, fontFamily: FONT_MONO, letterSpacing: '1px', paddingTop: '2px' }}>
          {label}
        </span>
        <span style={{ color: COLOR_TEXT_GHOST, fontSize: '13px', fontStyle: 'italic' }}>{emptyLabel}</span>
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
      <span style={{ width: '110px', flexShrink: 0, color: COLOR_TEXT_GHOST, fontSize: '11px', fontWeight: 700, fontFamily: FONT_MONO, letterSpacing: '1px', paddingTop: '2px' }}>
        {label}
      </span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
        {items.map((item) => (
          <span key={item} style={{
            background: `${color}0F`,
            border: `1px solid ${color}30`,
            borderRadius: '5px',
            padding: '2px 8px',
            fontSize: '12px',
            color,
            fontFamily: FONT_MAIN,
            fontWeight: 500,
          }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function PowerGridCard({ vignette }) {
  const reflexIsNormal = !vignette.reflexes || vignette.reflexes === 'Normal' || vignette.reflexes === 'All normal' || vignette.reflexes === 'None specific' || vignette.reflexes === 'None';

  return (
    <div style={{
      background: `radial-gradient(ellipse at 85% 10%, #f0ede6 0%, ${COLOR_BG} 50%), ${COLOR_BG}`,
      border: `1px solid ${COLOR_BORDER}`,
      borderRadius: BORDER_RADIUS,
      margin: '4px 0',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
      transform: 'rotate(-0.2deg)',
      animation: 'fadeSlideIn 0.22s ease-out',
    }}>
      {/* Header */}
      <div style={{
        background: COLOR_BG_MUTED,
        borderBottom: `1px solid ${COLOR_BORDER}`,
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            background: `${COLOR_ACCENT}18`,
            border: `1px solid ${COLOR_ACCENT}40`,
            borderRadius: '5px',
            padding: '2px 8px',
            fontSize: '11px',
            fontWeight: 800,
            fontFamily: FONT_MONO,
            letterSpacing: '1.5px',
            color: COLOR_ACCENT,
          }}>
            ⚡ POWER GRID
          </span>
          <span style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO }}>
            Identify nerve + lesion from deficit profile
          </span>
        </div>
        <span style={{
          fontSize: '10px', fontFamily: FONT_MONO, fontWeight: 700,
          ...(vignette.difficulty === 'hard'
            ? {
                background: `linear-gradient(90deg, #94A3B8 30%, #DC2626ee 50%, #94A3B8 70%)`,
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'hardShimmer 3s ease-in-out infinite',
              }
            : { color: COLOR_TEXT_GHOST }
          ),
        }}>
          {vignette.highYield ? '⭐ HY' : vignette.difficulty.toUpperCase()}
        </span>
      </div>

      {/* Deficit table */}
      <div style={{ padding: '14px 16px' }}>

        {/* Lost Motor */}
        <GridRow
          label="LOST MOTOR"
          items={vignette.lostMotor}
          color={COLOR_WRONG}
          emptyLabel="No motor deficit"
        />

        {/* Spared Motor — only show if meaningful */}
        {vignette.sparedMotor && vignette.sparedMotor.length > 0 && (
          <GridRow
            label="SPARED MOTOR"
            items={vignette.sparedMotor}
            color={COLOR_CORRECT}
          />
        )}

        {/* Lost Sensory */}
        <GridRow
          label="SENSORY LOSS"
          items={vignette.lostSensory}
          color={COLOR_PARTIAL}
          emptyLabel="No sensory loss"
        />

        {/* Reflexes */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <span style={{ width: '110px', flexShrink: 0, color: COLOR_TEXT_GHOST, fontSize: '11px', fontWeight: 700, fontFamily: FONT_MONO, letterSpacing: '1px', paddingTop: '2px' }}>
            REFLEXES
          </span>
          <span style={{
            fontSize: '13px',
            fontFamily: FONT_MAIN,
            color: reflexIsNormal ? COLOR_TEXT_FAINT : COLOR_REFLEX,
            fontStyle: reflexIsNormal ? 'italic' : 'normal',
            fontWeight: reflexIsNormal ? 400 : 600,
          }}>
            {vignette.reflexes || 'Normal'}
          </span>
        </div>
      </div>
    </div>
  );
}
