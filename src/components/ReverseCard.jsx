// ============================================================
// REVERSE CARD — question display for Reverse Mode
// Shows a deficit profile (lost/spared/reflexes) and asks
// the player to identify the nerve + lesion on the map.
// ============================================================

import {
  FONT_MAIN, FONT_MONO,
  COLOR_BG, COLOR_BG_SUBTLE,
  COLOR_TEXT, COLOR_TEXT_FAINT, COLOR_TEXT_GHOST, COLOR_TEXT_SECONDARY,
  COLOR_BORDER, COLOR_BORDER_LIGHT,
  COLOR_CORRECT, COLOR_WRONG, COLOR_PARTIAL, COLOR_REFLEX,
  COLOR_ACCENT,
} from '../theme';

function DeficitSection({ label, items, color, bg }) {
  if (!items || items.length === 0) return null;
  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{
        fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700,
        letterSpacing: '1.2px', color, marginBottom: '4px',
      }}>{label}</div>
      <div style={{ background: bg, borderRadius: '6px', padding: '7px 10px' }}>
        <ul style={{ margin: 0, padding: '0 0 0 14px' }}>
          {items.map((item, i) => (
            <li key={i} style={{
              fontFamily: FONT_MAIN, fontSize: '13px',
              color: COLOR_TEXT_SECONDARY, lineHeight: '1.65',
            }}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ReverseCard({ vignette }) {
  if (!vignette || vignette.mode !== 'reverse') return null;

  const { lostMotor, lostSensory, sparedMotor, sparedSensory, reflexes } = vignette;

  // Combine spared lists — both motor and sensory together
  const sparedAll = [...(sparedMotor || []), ...(sparedSensory || [])];

  return (
    <div style={{
      border: `1px solid ${COLOR_ACCENT}30`,
      borderLeft: `4px solid ${COLOR_ACCENT}`,
      borderRadius: '12px',
      background: `radial-gradient(ellipse at 90% 15%, #e8f0f5 0%, transparent 45%), ${COLOR_ACCENT}05`,
      padding: '14px 16px',
      margin: '4px 0',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)',
      transform: 'rotate(0.2deg)',
      animation: 'fadeSlideIn 0.22s ease-out',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <span style={{
          fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700,
          color: COLOR_ACCENT, background: `${COLOR_ACCENT}15`,
          border: `1px solid ${COLOR_ACCENT}30`,
          borderRadius: '4px', padding: '2px 7px', letterSpacing: '1px',
        }}>
          ← REVERSE MODE
        </span>
      </div>

      <p style={{
        fontFamily: FONT_MAIN, fontSize: '13px', color: COLOR_TEXT_FAINT,
        margin: '0 0 14px 0', lineHeight: '1.5',
      }}>
        A patient presents with the following deficit profile. Identify the nerve and lesion level on the map.
      </p>

      {/* Deficit sections */}
      <DeficitSection
        label="MOTOR LOST"
        items={lostMotor}
        color={COLOR_WRONG}
        bg="#FEF2F2"
      />
      <DeficitSection
        label="SENSORY LOST"
        items={lostSensory}
        color="#7C3AED"
        bg="#FAF5FF"
      />
      <DeficitSection
        label="SPARED"
        items={sparedAll}
        color={COLOR_CORRECT}
        bg="#F0FDF4"
      />

      {/* Reflexes */}
      {reflexes && reflexes !== 'None' && reflexes !== 'None specific' && (
        <div>
          <div style={{
            fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700,
            letterSpacing: '1.2px', color: COLOR_REFLEX, marginBottom: '4px',
          }}>REFLEXES</div>
          <div style={{
            background: '#EEF2FF', borderRadius: '6px', padding: '7px 10px',
            fontFamily: FONT_MAIN, fontSize: '13px', color: COLOR_TEXT_SECONDARY,
          }}>
            {reflexes}
          </div>
        </div>
      )}

      {/* Footer prompt */}
      <p style={{
        fontFamily: FONT_MAIN, fontSize: '11px', color: COLOR_TEXT_GHOST,
        margin: '12px 0 0 0', fontStyle: 'italic', textAlign: 'center',
      }}>
        Click the nerve line, then the station on the map →
      </p>
    </div>
  );
}
