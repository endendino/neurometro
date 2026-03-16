import {
  FONT_MAIN, FONT_MONO, COLOR_BG, COLOR_BORDER, COLOR_TEXT, COLOR_TEXT_GHOST,
  COLOR_BG_MUTED, COLOR_TEXT_FAINT, COLOR_HINT_BG, COLOR_HINT_BORDER, COLOR_HINT_TEXT,
  DIFFICULTY_COLORS, PANEL_PADDING, BORDER_RADIUS,
} from '../theme';

export default function VignetteCard({ vignette, hintShown, onHint, feedbackType }) {
  // Shake on wrong answer; otherwise slide in fresh on each new vignette (key-driven remount)
  const anim = feedbackType === 'wrong'
    ? 'wrongShake 0.35s ease-out'
    : 'fadeSlideIn 0.22s ease-out';

  return (
    <div style={{
      background: `radial-gradient(ellipse at 80% 20%, #f5f0e8 0%, ${COLOR_BG} 50%), ${COLOR_BG}`,
      border: `1px solid ${COLOR_BORDER}`, borderRadius: BORDER_RADIUS,
      padding: PANEL_PADDING, margin: '4px 0',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
      transform: 'rotate(-0.3deg)',
      animation: anim,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: DIFFICULTY_COLORS[vignette.difficulty] }} />
          <span style={{
            fontSize: '12px', fontFamily: FONT_MONO,
            ...(vignette.difficulty === 'hard' || vignette.trap
              ? {
                  background: `linear-gradient(90deg, ${COLOR_TEXT_GHOST} 30%, ${DIFFICULTY_COLORS.hard}ee 50%, ${COLOR_TEXT_GHOST} 70%)`,
                  backgroundSize: '200% 100%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'hardShimmer 3s ease-in-out infinite',
                  fontWeight: 700,
                }
              : { color: COLOR_TEXT_GHOST }
            ),
          }}>
            {vignette.difficulty.toUpperCase()} {vignette.highYield ? '· HIGH YIELD' : ''} {vignette.trap ? '· ⚡ TRAP' : ''}
          </span>
        </div>
        {!hintShown && (
          <button onClick={onHint} style={{
            background: COLOR_BG_MUTED, border: `1px solid ${COLOR_BORDER}`, borderRadius: '6px',
            padding: '4px 12px', fontSize: '12px', color: COLOR_TEXT_FAINT, cursor: 'pointer',
            fontFamily: FONT_MAIN,
          }}>
            Hint
          </button>
        )}
      </div>
      <p style={{ color: COLOR_TEXT, fontSize: '15px', lineHeight: '1.65', margin: 0, fontFamily: FONT_MAIN }}>
        {vignette.clinical}
      </p>
      {hintShown && (
        <div style={{
          marginTop: '12px', padding: '10px 14px', background: COLOR_HINT_BG, border: `1px solid ${COLOR_HINT_BORDER}`,
          borderRadius: '8px', fontSize: '13px', color: COLOR_HINT_TEXT, lineHeight: '1.5',
          fontStyle: 'italic',
        }}>
          {vignette.hint}
        </div>
      )}
    </div>
  );
}
