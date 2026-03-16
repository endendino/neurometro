// ============================================================
// ROOTS SELECTOR — Roots Mode answer UI
// Shown after correct nerve selection instead of clicking a station.
// Player toggles spinal root buttons, then submits.
// ============================================================

import {
  FONT_MAIN, FONT_MONO, COLOR_BG, COLOR_BG_MUTED, COLOR_BORDER, COLOR_BORDER_LIGHT,
  COLOR_ACCENT, COLOR_TEXT, COLOR_TEXT_FAINT, COLOR_TEXT_GHOST, COLOR_CORRECT,
} from '../theme';

const ROOT_COLORS = {
  C5: '#0891B2', C6: '#0891B2', C7: '#0891B2', C8: '#0891B2', T1: '#0891B2',
  L2: '#7C3AED', L3: '#7C3AED', L4: '#7C3AED', L5: '#7C3AED', S1: '#7C3AED', S2: '#7C3AED',
};

export default function RootsSelector({ allRoots, selectedRoots, nerveName, nerveColor, onToggle, onSubmit }) {
  const hasSelection = selectedRoots.length > 0;

  return (
    <div style={{
      background: `${nerveColor}08`,
      border: `1px solid ${nerveColor}30`,
      borderLeft: `4px solid ${nerveColor}`,
      borderRadius: '12px',
      padding: '14px 16px',
      margin: '4px 0',
      animation: 'fadeSlideIn 0.2s ease-out',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: nerveColor }} />
        <span style={{ fontFamily: FONT_MAIN, fontSize: '13px', fontWeight: 700, color: COLOR_TEXT }}>
          {nerveName} nerve confirmed
        </span>
        <span style={{ color: COLOR_TEXT_GHOST, fontSize: '12px' }}>— now pick its spinal roots</span>
      </div>

      <div style={{ color: COLOR_TEXT_GHOST, fontSize: '10px', fontFamily: FONT_MONO, letterSpacing: '1.5px', marginBottom: '10px' }}>
        SELECT ALL THAT APPLY
      </div>

      {/* Root toggle buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '14px' }}>
        {allRoots.map(root => {
          const isSelected = selectedRoots.includes(root);
          const col = ROOT_COLORS[root] || COLOR_ACCENT;
          return (
            <button
              key={root}
              onClick={() => onToggle(root)}
              style={{
                padding: '7px 14px',
                borderRadius: '8px',
                border: isSelected ? `2px solid ${col}` : `1.5px solid ${COLOR_BORDER}`,
                background: isSelected ? `${col}15` : COLOR_BG,
                color: isSelected ? col : COLOR_TEXT_FAINT,
                fontFamily: FONT_MONO,
                fontSize: '13px',
                fontWeight: isSelected ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.12s ease',
                transform: isSelected ? 'scale(1.06)' : 'scale(1)',
              }}
            >
              {root}
            </button>
          );
        })}
      </div>

      {/* Submit button */}
      <button
        onClick={() => hasSelection && onSubmit(selectedRoots)}
        disabled={!hasSelection}
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '8px',
          border: 'none',
          background: hasSelection ? nerveColor : COLOR_BG_MUTED,
          color: hasSelection ? '#fff' : COLOR_TEXT_GHOST,
          fontFamily: FONT_MAIN,
          fontSize: '13px',
          fontWeight: 700,
          cursor: hasSelection ? 'pointer' : 'not-allowed',
          transition: 'all 0.15s ease',
          letterSpacing: '0.5px',
        }}
      >
        {hasSelection ? `Submit — ${selectedRoots.sort().join(', ')}` : 'Select root levels above'}
      </button>
    </div>
  );
}
