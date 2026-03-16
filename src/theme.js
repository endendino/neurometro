// ============================================================
// THEME — All visual constants in one place.
// Nerve colors live in data/nerves.js (they're data, not theme).
// Everything else visual lives here.
// ============================================================

// Typography
export const FONT_MAIN = '"DM Sans", system-ui, sans-serif';
export const FONT_MONO = '"IBM Plex Mono", monospace';
export const FONT_DISPLAY = '"Instrument Serif", Georgia, serif';

// Colors — neutrals
export const COLOR_BG = '#F9F7F4';
export const COLOR_BG_SUBTLE = '#F2EFE9';
export const COLOR_BG_MUTED = '#F1F5F9';
export const COLOR_TEXT = '#1E293B';
export const COLOR_TEXT_SECONDARY = '#334155';
export const COLOR_TEXT_MUTED = '#475569';
export const COLOR_TEXT_FAINT = '#64748B';
export const COLOR_TEXT_GHOST = '#94A3B8';
export const COLOR_BORDER = '#E2E8F0';
export const COLOR_BORDER_LIGHT = '#E8ECF1';
export const COLOR_BORDER_MUTED = '#CBD5E1';

// Colors — semantic
export const COLOR_CORRECT = '#059669';
export const COLOR_WRONG = '#DC2626';
export const COLOR_PARTIAL = '#D97706';
export const COLOR_ACCENT = '#0891B2';
export const COLOR_REFLEX = '#6366F1';
export const COLOR_STREAK = '#EA580C';
export const COLOR_HINT_BG = '#FFFBEB';
export const COLOR_HINT_BORDER = '#FDE68A';
export const COLOR_HINT_TEXT = '#92400E';

// Mastery ring colors (subtle, map-appropriate)
export const MASTERY_COLORS = {
  unseen: 'transparent',
  learning: '#94A3B8',   // slate-400 — faint gray
  familiar: '#0891B2',   // cyan-600 — teal accent
  mastered: '#059669',   // emerald-600 — green
};

// Feedback backgrounds
export const FEEDBACK_BG = {
  correct: '#F0FDF4',
  partial: '#FFFBEB',
  wrong: '#FEF2F2',
};

// Feedback labels
export const FEEDBACK_LABELS = {
  correct: 'CORRECT',
  partial: 'CORRECT NERVE, WRONG SITE',
  wrong: 'WRONG NERVE',
};

export const FEEDBACK_SCORES = {
  correct: '+100',
  partial: '+60',
  wrong: '+0',
};

// Difficulty colors
export const DIFFICULTY_COLORS = {
  easy: COLOR_CORRECT,
  medium: COLOR_PARTIAL,
  hard: COLOR_WRONG,
};

// Spacing
export const PANEL_PADDING = '16px 18px';
export const BORDER_RADIUS = '12px';
export const BORDER_RADIUS_SM = '8px';
export const BORDER_RADIUS_XS = '6px';

// ── Animations ───────────────────────────────────────────────
export const ANIMATIONS_CSS = `
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes fadeSlideIn {
  from { opacity: 0; transform: translateX(14px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes feedbackSlideUp {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes wrongShake {
  0%,100% { transform: translateX(0); }
  15%     { transform: translateX(-6px); }
  35%     { transform: translateX(6px); }
  55%     { transform: translateX(-4px); }
  75%     { transform: translateX(4px); }
}
@keyframes titleGlow {
  0%,100% { opacity: 1; }
  50%     { opacity: 0.7; }
}
@keyframes correctPop {
  0%   { transform: scale(1); }
  40%  { transform: scale(1.18); }
  100% { transform: scale(1); }
}
@keyframes hudStreakPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
@keyframes nerveGlowFade {
  0%   { opacity: 0.6; transform: scale(0.95); }
  30%  { opacity: 0.35; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.05); }
}
@keyframes hardShimmer {
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
}
`;
