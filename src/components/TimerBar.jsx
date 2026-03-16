import { FONT_MONO } from '../theme';

/**
 * Thin horizontal countdown bar displayed at the top of the left panel.
 * Color shifts green → amber → red as time runs out.
 */
export default function TimerBar({ timeRemaining, timeLimit }) {
  if (!timeLimit || timeLimit <= 0) return null;

  const pct = Math.max(0, Math.min(1, timeRemaining / timeLimit));
  const isUrgent = pct <= 0.2;
  const isWarning = pct <= 0.5 && pct > 0.2;

  // Color: green → amber → red
  const barColor = isUrgent ? '#EF4444' : isWarning ? '#EAB308' : '#22C55E';
  const textColor = isUrgent ? '#EF4444' : isWarning ? '#CA8A04' : '#16A34A';

  return (
    <div style={{
      flexShrink: 0,
      padding: '6px 16px 4px',
      display: 'flex', alignItems: 'center', gap: '10px',
    }}>
      {/* Progress bar track */}
      <div style={{
        flex: 1, height: '4px', background: '#E5E7EB', borderRadius: '2px', overflow: 'hidden',
      }}>
        <div style={{
          width: `${pct * 100}%`, height: '100%', background: barColor,
          borderRadius: '2px',
          transition: pct > 0 ? 'width 0.9s linear, background-color 0.4s ease' : 'none',
        }} />
      </div>

      {/* Countdown number — always visible, pulses red when urgent */}
      <span style={{
        color: textColor,
        fontSize: '11px',
        fontFamily: FONT_MONO,
        fontWeight: 700,
        minWidth: '28px',
        textAlign: 'right',
        animation: isUrgent && timeRemaining <= 10 ? 'pulse 0.8s ease-in-out infinite' : 'none',
      }}>
        {timeRemaining}s
      </span>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
