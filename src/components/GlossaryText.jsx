import { GLOSSARY } from '../data/glossary';
import { COLOR_TEXT_GHOST } from '../theme';

// Matches sequences of 2–6 uppercase letters, optionally joined by /
// e.g. "FCU", "EPL/EPB", "AIN", "TA"
const ABBR_RE = /\b([A-Z]{2,6}(?:\/[A-Z]{2,6})*)\b/g;

/**
 * Renders text with hover tooltips for known medical abbreviations.
 * Abbreviations get a subtle dotted underline; full name appears on hover.
 * Passes unknown all-caps tokens through untouched.
 */
export default function GlossaryText({ text, style }) {
  if (!text) return null;

  const parts = [];
  let lastIndex = 0;
  let match;

  const re = new RegExp(ABBR_RE.source, 'g');
  while ((match = re.exec(text)) !== null) {
    // Text before this match
    if (match.index > lastIndex) {
      parts.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }
    // The matched token (may be "EPL/EPB" style)
    const token = match[1];
    const keys = token.split('/');
    const allKnown = keys.every(k => GLOSSARY[k]);
    if (allKnown) {
      const fullName = keys.map(k => GLOSSARY[k]).join(' / ');
      parts.push({ type: 'abbr', value: token, title: fullName });
    } else {
      parts.push({ type: 'text', value: token });
    }
    lastIndex = match.index + match[0].length;
  }
  // Trailing text
  if (lastIndex < text.length) {
    parts.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return (
    <span style={style}>
      {parts.map((p, i) =>
        p.type === 'abbr' ? (
          <abbr key={i} title={p.title} style={{
            textDecoration: 'underline dotted',
            textDecorationColor: COLOR_TEXT_GHOST,
            textUnderlineOffset: '2px',
            cursor: 'help',
            fontStyle: 'normal',
          }}>
            {p.value}
          </abbr>
        ) : (
          <span key={i}>{p.value}</span>
        )
      )}
    </span>
  );
}
