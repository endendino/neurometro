import { useState, useRef, useCallback, useEffect } from 'react';
import { FRAMEWORK_TOURS, NERVE_TOURS } from '../data/studyModules';
import { NERVES, ALL_ROOTS } from '../data/nerves';
import { LOWER_NERVES, LOWER_ROOTS } from '../data/lowerNerves';
import { PLEXUS_NERVES, PLEXUS_ROOTS } from '../data/plexusNerves';
import { VIGNETTES } from '../data/vignettes';
import { LOWER_VIGNETTES } from '../data/lowerVignettes';
import {
  FONT_MAIN, FONT_MONO,
  COLOR_ACCENT, COLOR_BG, COLOR_BG_SUBTLE, COLOR_TEXT, COLOR_TEXT_FAINT,
  COLOR_TEXT_GHOST, COLOR_BORDER, COLOR_BORDER_LIGHT, COLOR_CORRECT,
  COLOR_PARTIAL, COLOR_WRONG,
} from '../theme';
import SubwayMap from './SubwayMap';

// Dummy state for the map in tour mode (no game in progress)
const TOUR_MAP_STATE = {
  phase: 'tour',
  selectedNerve: null,
  selectedStation: null,
  feedbackType: null,
  stationResults: {},
  wrongCounts: {},
  lastWrongNerve: null,
  wrongNerveAttempts: 0,
  currentVignette: null,
  mode: 'standard',
  district: 'upper',
};

// ─── Module card for the list view ──────────────────────────────────────────

function TourCard({ tour, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
        padding: '16px', borderRadius: '10px', cursor: 'pointer', textAlign: 'left',
        background: hovered ? `${tour.color}08` : COLOR_BG,
        border: `1.5px solid ${hovered ? tour.color : COLOR_BORDER_LIGHT}`,
        transition: 'all 0.15s ease',
        transform: hovered ? 'translateY(-1px)' : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', width: '100%' }}>
        <span style={{ fontSize: '18px' }}>{tour.icon}</span>
        <div style={{
          fontFamily: FONT_MONO, fontSize: '9px', fontWeight: 700,
          color: tour.color, letterSpacing: '1px',
          background: `${tour.color}15`, borderRadius: '4px', padding: '2px 6px',
        }}>
          {tour.nerveId ? tour.district?.toUpperCase() : 'FRAMEWORK'}
        </div>
        <div style={{ marginLeft: 'auto', fontFamily: FONT_MONO, fontSize: '9px', color: COLOR_TEXT_GHOST }}>
          ~{tour.estimatedMinutes}m
        </div>
      </div>
      <div style={{ fontFamily: FONT_MAIN, fontSize: '14px', fontWeight: 700, color: hovered ? tour.color : COLOR_TEXT, marginBottom: '3px' }}>
        {tour.title}
      </div>
      <div style={{ fontFamily: FONT_MAIN, fontSize: '12px', color: COLOR_TEXT_FAINT }}>
        {tour.subtitle}
      </div>
    </button>
  );
}

// ─── Inline micro-quiz ───────────────────────────────────────────────────────

function QuickCheck({ qc, tourColor }) {
  const [selected, setSelected] = useState(null);
  const revealed = selected !== null;

  return (
    <div style={{
      margin: '16px 0', padding: '14px 16px', borderRadius: '10px',
      background: COLOR_BG_SUBTLE, border: `1px solid ${COLOR_BORDER_LIGHT}`,
      borderLeft: `3px solid ${tourColor}`,
    }}>
      <div style={{ fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700, color: tourColor, letterSpacing: '1px', marginBottom: '10px' }}>
        QUICK CHECK
      </div>
      <p style={{ fontFamily: FONT_MAIN, fontSize: '13px', color: COLOR_TEXT, lineHeight: '1.5', marginBottom: '12px', margin: '0 0 12px 0' }}>
        {qc.question}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {qc.choices.map((choice, i) => {
          const isSelected = selected === i;
          const isCorrect = i === qc.answer;
          let bg = COLOR_BG, borderColor = COLOR_BORDER_LIGHT, textColor = COLOR_TEXT_FAINT;
          if (revealed) {
            if (isCorrect) { bg = '#ECFDF5'; borderColor = COLOR_CORRECT; textColor = '#065F46'; }
            else if (isSelected && !isCorrect) { bg = '#FEF2F2'; borderColor = COLOR_WRONG; textColor = '#991B1B'; }
          } else if (isSelected) {
            bg = `${tourColor}10`; borderColor = tourColor;
          }

          return (
            <button key={i} onClick={() => !revealed && setSelected(i)} style={{
              padding: '8px 12px', borderRadius: '7px', cursor: revealed ? 'default' : 'pointer',
              background: bg, border: `1px solid ${borderColor}`,
              fontFamily: FONT_MAIN, fontSize: '13px', color: textColor,
              textAlign: 'left', transition: 'all 0.15s', display: 'flex', gap: '8px', alignItems: 'flex-start',
            }}>
              <span style={{ fontFamily: FONT_MONO, fontWeight: 700, flexShrink: 0 }}>
                {revealed && isCorrect ? '✓' : revealed && isSelected ? '✗' : String.fromCharCode(65 + i)}
              </span>
              {choice}
            </button>
          );
        })}
      </div>
      {revealed && (
        <div style={{
          marginTop: '10px', padding: '10px 12px', borderRadius: '7px',
          background: '#F0FDF4', border: `1px solid ${COLOR_CORRECT}30`,
          fontFamily: FONT_MAIN, fontSize: '12px', color: '#065F46', lineHeight: '1.5',
        }}>
          <strong>Explanation:</strong> {qc.explanation}
        </div>
      )}
    </div>
  );
}

// ─── Module detail view ──────────────────────────────────────────────────────

function ModuleView({ tour, onBack, onPlayNerve, isMobile }) {
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const contentRef = useRef(null);
  const sectionRefs = useRef([]);

  // Scroll listener: update active section based on which heading is near top
  const handleScroll = useCallback(() => {
    const container = contentRef.current;
    if (!container) return;
    const threshold = container.getBoundingClientRect().top + container.clientHeight * 0.35;
    let active = 0;
    sectionRefs.current.forEach((ref, i) => {
      if (ref) {
        const top = ref.getBoundingClientRect().top;
        if (top < threshold) active = i;
      }
    });
    setActiveSectionIdx(active);
  }, []);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const activeHighlight = tour.sections[activeSectionIdx]?.mapHighlight || null;

  // Which nerves / roots / labels to pass to map
  const nerves = tour.district === 'lower' ? LOWER_NERVES
               : tour.district === 'plexus' ? PLEXUS_NERVES
               : NERVES;
  const allRoots = tour.district === 'lower' ? LOWER_ROOTS
                 : tour.district === 'plexus' ? PLEXUS_ROOTS
                 : ALL_ROOTS;
  const districtLabel = tour.district === 'lower' ? 'LOWER DISTRICT'
                      : tour.district === 'plexus' ? 'PLEXUS LEVEL'
                      : 'UPPER DISTRICT';
  const hubLabel = tour.district === 'lower' ? ['LUMBOSACRAL', 'PLEXUS'] : ['BRACHIAL', 'PLEXUS'];

  const mapState = { ...TOUR_MAP_STATE, district: tour.district || 'upper' };

  return (
    <div style={{
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      height: isMobile ? 'auto' : 'calc(100vh - 52px)',
      overflow: isMobile ? 'visible' : 'hidden',
    }}>
      {/* ── Left: scrollable content ── */}
      <div
        ref={contentRef}
        style={{
          ...(isMobile
            ? { width: '100%' }
            : { flex: '0 0 420px', maxWidth: '460px', borderRight: `1px solid ${COLOR_BORDER}` }),
          display: 'flex', flexDirection: 'column',
          overflow: isMobile ? 'visible' : 'hidden',
        }}
      >
        {/* Back button + progress */}
        <div style={{
          padding: '10px 16px', borderBottom: `1px solid ${COLOR_BORDER_LIGHT}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexShrink: 0, background: '#F8FAFC',
        }}>
          <button onClick={onBack} style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
            fontFamily: FONT_MAIN, fontSize: '13px', color: COLOR_TEXT_FAINT,
            display: 'flex', alignItems: 'center', gap: '6px', padding: 0,
          }}>
            ← All Modules
          </button>
          <div style={{ display: 'flex', gap: '4px' }}>
            {tour.sections.map((_, i) => (
              <div key={i} style={{
                width: '6px', height: '6px', borderRadius: '50%',
                background: i === activeSectionIdx ? tour.color : COLOR_BORDER_LIGHT,
                transition: 'background 0.3s',
              }} />
            ))}
          </div>
        </div>

        {/* Module header */}
        <div style={{
          padding: '20px 20px 16px',
          borderBottom: `1px solid ${COLOR_BORDER_LIGHT}`,
          flexShrink: 0,
          borderLeft: `4px solid ${tour.color}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <span style={{ fontSize: '24px' }}>{tour.icon}</span>
            <div>
              <div style={{ fontFamily: FONT_MAIN, fontSize: '18px', fontWeight: 800, color: tour.color }}>
                {tour.title}
              </div>
              <div style={{ fontFamily: FONT_MAIN, fontSize: '13px', color: COLOR_TEXT_FAINT }}>
                {tour.subtitle}
              </div>
            </div>
          </div>
          {tour.nerveId && (
            <div style={{ fontFamily: FONT_MONO, fontSize: '10px', color: COLOR_TEXT_GHOST, letterSpacing: '1px' }}>
              {tour.district?.toUpperCase()} DISTRICT · ~{tour.estimatedMinutes} MIN READ
            </div>
          )}
        </div>

        {/* Scrollable sections */}
        <div style={{
          flex: isMobile ? 'none' : 1,
          overflowY: isMobile ? 'visible' : 'auto',
          padding: '0 20px 40px',
        }}>
          {tour.sections.map((section, i) => (
            <div key={section.id} ref={el => { sectionRefs.current[i] = el; }}>
              <h3 style={{
                fontFamily: FONT_MAIN, fontSize: '15px', fontWeight: 700,
                color: COLOR_TEXT, margin: '24px 0 10px 0',
                paddingBottom: '6px', borderBottom: `2px solid ${tour.color}30`,
              }}>
                {section.heading}
              </h3>
              <p style={{
                fontFamily: FONT_MAIN, fontSize: '13.5px', lineHeight: '1.72',
                color: COLOR_TEXT_FAINT, margin: 0,
              }}>
                {section.body}
              </p>
              {section.quickCheck && (
                <QuickCheck qc={section.quickCheck} tourColor={tour.color} />
              )}
            </div>
          ))}

          {/* Pattern card */}
          {tour.pattern && (
            <div style={{
              margin: '28px 0 0', padding: '14px 16px', borderRadius: '10px',
              background: '#F0FDF4', border: `1.5px solid ${COLOR_CORRECT}40`,
            }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700, color: '#065F46', letterSpacing: '1px', marginBottom: '8px' }}>
                THE PATTERN
              </div>
              <p style={{ fontFamily: FONT_MAIN, fontSize: '13px', color: '#065F46', lineHeight: '1.6', margin: 0 }}>
                {tour.pattern}
              </p>
            </div>
          )}

          {/* Trap card */}
          {tour.trap && (
            <div style={{
              margin: '14px 0 0', padding: '14px 16px', borderRadius: '10px',
              background: '#FFF7ED', border: `1.5px solid #F97316 40`,
            }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700, color: '#9A3412', letterSpacing: '1px', marginBottom: '8px' }}>
                THE TRAP
              </div>
              <p style={{ fontFamily: FONT_MAIN, fontSize: '13px', color: '#9A3412', lineHeight: '1.6', margin: 0 }}>
                {tour.trap}
              </p>
            </div>
          )}

          {/* Play this nerve CTA */}
          {tour.nerveId && onPlayNerve && (
            <button
              onClick={() => onPlayNerve(tour.nerveId, tour.district)}
              style={{
                marginTop: '28px', width: '100%', padding: '14px',
                background: tour.color, color: '#fff',
                border: 'none', borderRadius: '10px', cursor: 'pointer',
                fontFamily: FONT_MAIN, fontSize: '15px', fontWeight: 700,
                letterSpacing: '0.5px', transition: 'opacity 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
            >
              ▶ Play This Nerve
            </button>
          )}
        </div>
      </div>

      {/* ── Right: map ── */}
      <div style={{
        ...(isMobile
          ? { width: '100%', overflowX: 'auto', padding: '8px 0 4px 0' }
          : { flex: '1 1 60%', minWidth: 0, padding: '12px 16px 12px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }),
      }}>
        <div style={isMobile ? { width: '620px', height: '280px', padding: '0 8px' } : { width: '100%', height: '100%' }}>
          <SubwayMap
            state={mapState}
            onStationClick={() => {}}
            onNerveClick={() => {}}
            mastery={{}}
            labelsVisible={true}
            nerves={nerves}
            allRoots={allRoots}
            districtLabel={districtLabel}
            hubLabel={hubLabel}
            tourHighlight={activeHighlight}
          />
        </div>
      </div>
    </div>
  );
}

// ─── Main TourScreen ─────────────────────────────────────────────────────────

export default function TourScreen({ onClose, onPlayNerve, isMobile = false }) {
  const [activeTour, setActiveTour] = useState(null);

  const handleBack = useCallback(() => setActiveTour(null), []);

  if (activeTour) {
    return (
      <ModuleView
        tour={activeTour}
        onBack={handleBack}
        onPlayNerve={onPlayNerve}
        isMobile={isMobile}
      />
    );
  }

  // ── List view ──
  return (
    <div style={{
      overflowY: 'auto',
      maxHeight: isMobile ? 'none' : 'calc(100vh - 52px)',
      padding: isMobile ? '16px 14px 32px' : '24px 32px 40px',
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <div style={{ fontFamily: FONT_MAIN, fontSize: '20px', fontWeight: 800, color: COLOR_TEXT, marginBottom: '4px' }}>
            Study Modules
          </div>
          <div style={{ fontFamily: FONT_MAIN, fontSize: '13px', color: COLOR_TEXT_FAINT }}>
            Guided tours of the map — read before you play
          </div>
        </div>
        <button onClick={onClose} style={{
          background: 'transparent', border: `1px solid ${COLOR_BORDER_LIGHT}`,
          borderRadius: '6px', padding: '5px 12px', cursor: 'pointer',
          fontFamily: FONT_MAIN, fontSize: '12px', color: COLOR_TEXT_FAINT,
        }}>
          ✕ Close
        </button>
      </div>

      {/* Framework section */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700, color: COLOR_TEXT_GHOST, letterSpacing: '2px', marginBottom: '12px' }}>
          THE FRAMEWORK — START HERE
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '10px' }}>
          {FRAMEWORK_TOURS.map(tour => (
            <TourCard key={tour.id} tour={tour} onClick={() => setActiveTour(tour)} />
          ))}
        </div>
      </div>

      {/* Upper district nerve tours */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700, color: COLOR_TEXT_GHOST, letterSpacing: '2px', marginBottom: '12px' }}>
          UPPER DISTRICT — BRACHIAL PLEXUS
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(5, 1fr)', gap: '10px' }}>
          {NERVE_TOURS.filter(t => t.district === 'upper').map(tour => (
            <TourCard key={tour.id} tour={tour} onClick={() => setActiveTour(tour)} />
          ))}
        </div>
      </div>

      {/* Lower district nerve tours */}
      <div>
        <div style={{ fontFamily: FONT_MONO, fontSize: '10px', fontWeight: 700, color: COLOR_TEXT_GHOST, letterSpacing: '2px', marginBottom: '12px' }}>
          LOWER DISTRICT — LUMBOSACRAL PLEXUS
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(5, 1fr)', gap: '10px' }}>
          {NERVE_TOURS.filter(t => t.district === 'lower').map(tour => (
            <TourCard key={tour.id} tour={tour} onClick={() => setActiveTour(tour)} />
          ))}
        </div>
      </div>
    </div>
  );
}
