// ============================================================
// BROWSE PANEL — anatomy reference display for Browse/Study Mode
// Three view states:
//   1. Nothing selected   → welcome + district switcher
//   2. Nerve selected     → nerve overview (stations list)
//   3. Station selected   → full lesion anatomy
// ============================================================

import { NERVES } from '../data/nerves';
import { LOWER_NERVES } from '../data/lowerNerves';
import { PLEXUS_NERVES } from '../data/plexusNerves';
import { NERVE_MAP, LESION_MAP } from '../data/nerves';
import { LOWER_NERVE_MAP, LOWER_LESION_MAP } from '../data/lowerNerves';
import { PLEXUS_NERVE_MAP, PLEXUS_LESION_MAP } from '../data/plexusNerves';
import {
  FONT_MAIN, FONT_MONO,
  COLOR_BG, COLOR_BG_SUBTLE, COLOR_BG_MUTED,
  COLOR_TEXT, COLOR_TEXT_FAINT, COLOR_TEXT_GHOST, COLOR_TEXT_SECONDARY,
  COLOR_BORDER, COLOR_BORDER_LIGHT, COLOR_BORDER_MUTED,
  COLOR_ACCENT, COLOR_CORRECT, COLOR_PARTIAL,
} from '../theme';

const ALL_NERVE_MAP   = { ...NERVE_MAP,  ...LOWER_NERVE_MAP,  ...PLEXUS_NERVE_MAP  };
const ALL_LESION_MAP  = { ...LESION_MAP, ...LOWER_LESION_MAP, ...PLEXUS_LESION_MAP };

const DISTRICT_NERVES = {
  upper:  NERVES,
  lower:  LOWER_NERVES,
  plexus: PLEXUS_NERVES,
};

const DISTRICT_TABS = [
  { id: 'upper',  label: 'Upper',  sub: 'C5–T1'  },
  { id: 'lower',  label: 'Lower',  sub: 'L2–S2'  },
  { id: 'plexus', label: 'Plexus', sub: 'Trunks & Cords' },
];

// ── Sub-components ────────────────────────────────────────────

function SectionLabel({ children }) {
  return (
    <div style={{
      fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700, letterSpacing: '1.2px',
      color: COLOR_TEXT_GHOST, textTransform: 'uppercase',
      padding: '10px 0 4px',
    }}>{children}</div>
  );
}

function Divider() {
  return <div style={{ borderTop: `1px solid ${COLOR_BORDER_LIGHT}`, margin: '10px 0' }} />;
}

function BulletList({ items, color = COLOR_TEXT_FAINT }) {
  if (!items || items.length === 0) return (
    <span style={{ color: COLOR_TEXT_GHOST, fontStyle: 'italic', fontSize: '12px' }}>None</span>
  );
  return (
    <ul style={{ margin: 0, padding: '0 0 0 16px' }}>
      {items.map((item, i) => (
        <li key={i} style={{ color, fontSize: '12.5px', lineHeight: '1.6', fontFamily: FONT_MAIN }}>
          {item}
        </li>
      ))}
    </ul>
  );
}

// ── Welcome view ──────────────────────────────────────────────

function WelcomeView({ district, onChangeDistrict, onStartQuiz }) {
  const nerves = DISTRICT_NERVES[district] || NERVES;
  const stationCount = nerves.reduce((n, nerve) => n + nerve.lesions.length, 0);

  return (
    <div>
      <div style={{
        background: `${COLOR_ACCENT}08`, border: `1px solid ${COLOR_ACCENT}20`,
        borderRadius: '10px', padding: '14px 16px', marginBottom: '16px',
      }}>
        <div style={{ fontSize: '13px', color: COLOR_TEXT_FAINT, lineHeight: '1.6' }}>
          Click any <strong style={{ color: COLOR_TEXT }}>nerve line</strong> to see its anatomy,
          then click a <strong style={{ color: COLOR_TEXT }}>station dot</strong> for full lesion detail.
        </div>
      </div>

      {/* District tabs */}
      <SectionLabel>District</SectionLabel>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        {DISTRICT_TABS.map(d => (
          <button
            key={d.id}
            onClick={() => onChangeDistrict(d.id)}
            style={{
              padding: '6px 12px', borderRadius: '8px', border: '1px solid',
              borderColor: district === d.id ? COLOR_ACCENT : COLOR_BORDER,
              background: district === d.id ? `${COLOR_ACCENT}12` : COLOR_BG,
              color: district === d.id ? COLOR_ACCENT : COLOR_TEXT_FAINT,
              fontFamily: FONT_MAIN, fontSize: '12px', fontWeight: 600,
              cursor: 'pointer', transition: 'all 0.15s',
            }}
          >
            {d.label}
            <span style={{ marginLeft: '5px', fontWeight: 400, opacity: 0.7, fontSize: '11px' }}>{d.sub}</span>
          </button>
        ))}
      </div>

      {/* District summary */}
      <Divider />
      <div style={{ display: 'flex', gap: '12px' }}>
        {[
          { label: 'Nerves', value: nerves.length },
          { label: 'Stations', value: stationCount },
          { label: 'High Yield', value: nerves.reduce((n, nerve) => n + nerve.lesions.filter(l => l.highYield).length, 0) },
        ].map(stat => (
          <div key={stat.label} style={{
            flex: 1, background: COLOR_BG_SUBTLE, borderRadius: '8px',
            border: `1px solid ${COLOR_BORDER_LIGHT}`, padding: '10px',
            textAlign: 'center',
          }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: '20px', fontWeight: 700, color: COLOR_TEXT }}>{stat.value}</div>
            <div style={{ fontFamily: FONT_MAIN, fontSize: '11px', color: COLOR_TEXT_GHOST, marginTop: '2px' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Nerve list preview */}
      <SectionLabel>Nerves</SectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {nerves.map(nerve => (
          <div key={nerve.id} style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '7px 10px', borderRadius: '7px',
            background: COLOR_BG_SUBTLE, border: `1px solid ${COLOR_BORDER_LIGHT}`,
          }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: nerve.color, flexShrink: 0 }} />
            <span style={{ fontFamily: FONT_MAIN, fontSize: '13px', color: COLOR_TEXT, fontWeight: 600 }}>{nerve.name}</span>
            <span style={{ fontFamily: FONT_MONO, fontSize: '11px', color: COLOR_TEXT_GHOST, marginLeft: 'auto' }}>{nerve.roots}</span>
          </div>
        ))}
      </div>

      <Divider />
      <button
        onClick={() => onStartQuiz(district)}
        style={{
          width: '100%', padding: '11px', borderRadius: '9px',
          background: COLOR_ACCENT, color: '#fff', border: 'none',
          fontFamily: FONT_MAIN, fontSize: '13px', fontWeight: 700,
          cursor: 'pointer', letterSpacing: '0.3px',
        }}
      >
        Quiz me on this district →
      </button>
    </div>
  );
}

// ── Nerve overview view ───────────────────────────────────────

function NerveView({ nerve, onSelectStation, onBack, onStartQuiz, district }) {
  return (
    <div>
      {/* Nerve header */}
      <div style={{
        background: `${nerve.color}10`, border: `1px solid ${nerve.color}30`,
        borderLeft: `4px solid ${nerve.color}`,
        borderRadius: '10px', padding: '14px 16px', marginBottom: '4px',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
          <span style={{ fontFamily: FONT_MAIN, fontSize: '18px', fontWeight: 800, color: nerve.color }}>{nerve.name}</span>
          <span style={{ fontFamily: FONT_MONO, fontSize: '12px', color: COLOR_TEXT_FAINT }}>{nerve.roots}</span>
        </div>
        {nerve.cord && (
          <div style={{ fontFamily: FONT_MAIN, fontSize: '12px', color: COLOR_TEXT_FAINT }}>
            Cord: <strong>{nerve.cord}</strong>
          </div>
        )}
      </div>

      {/* Stations list */}
      <SectionLabel>Stations — proximal → distal</SectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {nerve.lesions.map(lesion => (
          <button
            key={lesion.id}
            onClick={() => onSelectStation(lesion.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '10px 12px', borderRadius: '8px', textAlign: 'left',
              background: COLOR_BG_SUBTLE, border: `1px solid ${COLOR_BORDER_LIGHT}`,
              cursor: 'pointer', transition: 'all 0.15s', width: '100%',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = nerve.color; e.currentTarget.style.background = `${nerve.color}08`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = COLOR_BORDER_LIGHT; e.currentTarget.style.background = COLOR_BG_SUBTLE; }}
          >
            <div style={{
              width: '10px', height: '10px', borderRadius: '2px',
              background: nerve.color, flexShrink: 0,
            }} />
            <span style={{ fontFamily: FONT_MAIN, fontSize: '13px', color: COLOR_TEXT, fontWeight: 600, flex: 1 }}>
              {lesion.name}
            </span>
            {lesion.highYield && (
              <span style={{
                fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700,
                color: COLOR_CORRECT, background: `${COLOR_CORRECT}12`,
                border: `1px solid ${COLOR_CORRECT}25`, borderRadius: '4px',
                padding: '1px 5px', letterSpacing: '0.5px',
              }}>HY</span>
            )}
            <span style={{ color: COLOR_TEXT_GHOST, fontSize: '14px' }}>›</span>
          </button>
        ))}
      </div>

      <div style={{
        fontFamily: FONT_MAIN, fontSize: '12px', color: COLOR_TEXT_GHOST,
        textAlign: 'center', margin: '12px 0 4px',
      }}>
        Click a station above or on the map
      </div>

      <Divider />
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={onBack}
          style={{
            flex: 1, padding: '10px', borderRadius: '8px',
            background: COLOR_BG, color: COLOR_TEXT_FAINT,
            border: `1px solid ${COLOR_BORDER}`,
            fontFamily: FONT_MAIN, fontSize: '12px', fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          ← All nerves
        </button>
        <button
          onClick={() => onStartQuiz(district)}
          style={{
            flex: 2, padding: '10px', borderRadius: '8px',
            background: COLOR_ACCENT, color: '#fff', border: 'none',
            fontFamily: FONT_MAIN, fontSize: '12px', fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Quiz me →
        </button>
      </div>
    </div>
  );
}

// ── Station anatomy view ──────────────────────────────────────

function AnatomySection({ label, color, bg, items }) {
  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{
        fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700,
        letterSpacing: '1px', color, marginBottom: '4px',
      }}>{label}</div>
      <div style={{ background: bg, borderRadius: '6px', padding: '8px 10px' }}>
        <BulletList items={items} color={COLOR_TEXT_SECONDARY} />
      </div>
    </div>
  );
}

function StationView({ lesion, nerve, onBack, onBackToNerve, onStartQuiz, district }) {
  return (
    <div>
      {/* Station header */}
      <div style={{
        background: `${nerve.color}10`, border: `1px solid ${nerve.color}30`,
        borderLeft: `4px solid ${nerve.color}`, borderRadius: '10px',
        padding: '12px 16px', marginBottom: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
          <span style={{ fontFamily: FONT_MAIN, fontSize: '11px', color: nerve.color, fontWeight: 600 }}>
            {nerve.name}
          </span>
          <span style={{ color: COLOR_BORDER_MUTED }}>›</span>
          <span style={{ fontFamily: FONT_MAIN, fontSize: '15px', fontWeight: 800, color: COLOR_TEXT }}>
            {lesion.name}
          </span>
          {lesion.highYield && (
            <span style={{
              fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700,
              color: COLOR_CORRECT, background: `${COLOR_CORRECT}12`,
              border: `1px solid ${COLOR_CORRECT}25`, borderRadius: '4px',
              padding: '1px 5px', letterSpacing: '0.5px', marginLeft: 'auto',
            }}>HIGH YIELD</span>
          )}
        </div>
      </div>

      {/* Lost motor */}
      <AnatomySection
        label="MOTOR LOST"
        color="#DC2626"
        bg="#FEF2F2"
        items={lesion.lost?.motor}
      />

      {/* Lost sensory */}
      <AnatomySection
        label="SENSORY LOST"
        color="#7C3AED"
        bg="#FAF5FF"
        items={lesion.lost?.sensory}
      />

      {/* Spared */}
      <AnatomySection
        label="SPARED"
        color={COLOR_CORRECT}
        bg="#F0FDF4"
        items={[...(lesion.spared?.motor || []), ...(lesion.spared?.sensory || [])]}
      />

      {/* Reflexes */}
      {lesion.reflexes && (
        <div style={{ marginBottom: '10px' }}>
          <div style={{
            fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700,
            letterSpacing: '1px', color: '#6366F1', marginBottom: '4px',
          }}>REFLEXES</div>
          <div style={{
            background: '#EEF2FF', borderRadius: '6px', padding: '8px 10px',
            fontFamily: FONT_MAIN, fontSize: '12.5px', color: COLOR_TEXT_SECONDARY,
          }}>
            {lesion.reflexes}
          </div>
        </div>
      )}

      <Divider />
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={onBackToNerve}
          style={{
            flex: 1, padding: '10px', borderRadius: '8px',
            background: COLOR_BG, color: COLOR_TEXT_FAINT,
            border: `1px solid ${COLOR_BORDER}`,
            fontFamily: FONT_MAIN, fontSize: '12px', fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          ← {nerve.name}
        </button>
        <button
          onClick={() => onStartQuiz(district)}
          style={{
            flex: 2, padding: '10px', borderRadius: '8px',
            background: COLOR_ACCENT, color: '#fff', border: 'none',
            fontFamily: FONT_MAIN, fontSize: '12px', fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Quiz me →
        </button>
      </div>
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────

export default function BrowsePanel({ state, onSelectStation, onChangeDistrict, onStartQuiz, onBack }) {
  const { selectedNerve, selectedStation, district } = state;

  const nerve   = selectedNerve   ? ALL_NERVE_MAP[selectedNerve]   : null;
  const lesion  = selectedStation ? ALL_LESION_MAP[selectedStation] : null;

  const handleBackToNerve = () => onSelectStation(null); // clears station, keeps nerve

  if (lesion && nerve) {
    return (
      <StationView
        lesion={lesion}
        nerve={nerve}
        onBack={onBack}
        onBackToNerve={handleBackToNerve}
        onStartQuiz={onStartQuiz}
        district={district}
      />
    );
  }

  if (nerve) {
    return (
      <NerveView
        nerve={nerve}
        onSelectStation={onSelectStation}
        onBack={onBack}
        onStartQuiz={onStartQuiz}
        district={district}
      />
    );
  }

  return (
    <WelcomeView
      district={district}
      onChangeDistrict={onChangeDistrict}
      onStartQuiz={onStartQuiz}
    />
  );
}
