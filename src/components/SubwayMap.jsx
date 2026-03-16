import { useState } from 'react';
import { NERVES, ALL_ROOTS, parseRoots } from '../data/nerves';
import { GLOSSARY } from '../data/glossary';
import { PHASES } from '../engine/reducer';
import { FONT_MAIN, FONT_MONO, COLOR_BG_SUBTLE, COLOR_BORDER_LIGHT, COLOR_BG, COLOR_BORDER_MUTED, COLOR_TEXT_FAINT, COLOR_TEXT_SECONDARY, COLOR_TEXT_GHOST, COLOR_CORRECT, COLOR_WRONG, COLOR_PARTIAL, COLOR_ACCENT } from '../theme';

const NERVE_HINT_PULSE_CSS = `
@keyframes nervePulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
`;

const HUB_X = 90;
const HUB_Y = 340;
const HUB_W = 80;

// Mastery → fill opacity mapping (unseen = faint dot, mastered = full brightness + slightly larger)
const MASTERY_FILL_OPACITY = { unseen: 0.28, learning: 0.54, familiar: 0.80, mastered: 1.00 };

export default function SubwayMap({
  state,
  onStationClick,
  onNerveClick,
  mastery = {},
  labelsVisible = true,
  // District-level props (fall back to upper district defaults)
  nerves = NERVES,
  allRoots = ALL_ROOTS,
  districtLabel = 'UPPER DISTRICT',
  hubLabel = ['BRACHIAL', 'PLEXUS'],
  // Tour mode: highlight a specific nerve/station; dim everything else
  tourHighlight = null,  // { nerveId: string|null, stationId: string|null } | null
  // Roots mode: player's currently-toggled roots — live feedback on hub + nerve lines
  playerRoots = [],
}) {
  const [hoveredStation, setHoveredStation] = useState(null);
  const [hoveredNerve, setHoveredNerve] = useState(null);
  const isBrowse = state.phase === PHASES.BROWSE;
  const isTourMode = !!tourHighlight;
  const isInteractive = state.phase === PHASES.PLAYING || state.phase === PHASES.NERVE_SELECTED || isBrowse;
  const isNerveHint = state.phase === PHASES.NERVE_HINT;
  // In Browse, treat a selected nerve the same as NERVE_SELECTED for visual highlighting
  const isNerveSelected = state.phase === PHASES.NERVE_SELECTED || (isBrowse && !!state.selectedNerve);
  const correctLesion = state.currentVignette ? state.currentVignette.targetLesion : null;
  const correctNerve = state.currentVignette ? state.currentVignette.targetNerve : null;

  // Build nerve lookup from the passed nerves array
  const nerveById = {};
  nerves.forEach(n => { nerveById[n.id] = n; });

  const activeNerve = isNerveSelected ? state.selectedNerve
    : state.feedbackType ? correctNerve
    : hoveredNerve;
  const activeNerveData = activeNerve ? nerveById[activeNerve] : null;
  const highlightedRoots = activeNerveData ? parseRoots(activeNerveData.roots, allRoots) : [];

  // Dynamic hub dimensions based on root count
  const hubHeight = Math.max(180, allRoots.length * 30 + 60);
  const HUB = { x: HUB_X, y: HUB_Y, width: HUB_W, height: hubHeight };

  const handleStationEnter = (stationId, nerveId) => {
    if (!isInteractive) return;
    setHoveredStation(stationId);
    setHoveredNerve(nerveId);
  };
  const handleStationLeave = () => {
    setHoveredStation(null);
    setHoveredNerve(null);
  };
  const handleLineEnter = (nerveId) => {
    if (!isInteractive) return;
    setHoveredNerve(nerveId);
  };
  const handleLineLeave = () => {
    if (!hoveredStation) setHoveredNerve(null);
  };

  // Precomputed flags used across multiple render sections
  const hasPlayerRoots = playerRoots.length > 0;

  return (
    <svg viewBox="0 0 1200 620" style={{ width: '100%', height: '100%', borderRadius: '12px', border: `1px solid ${COLOR_BORDER_LIGHT}` }} preserveAspectRatio="xMidYMid meet">
      <defs>
        <style>{NERVE_HINT_PULSE_CSS}</style>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="shadow-correct">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#059669" floodOpacity="0.5" />
        </filter>
        <filter id="shadow-wrong">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#DC2626" floodOpacity="0.5" />
        </filter>
        <filter id="shadow-partial">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#D97706" floodOpacity="0.5" />
        </filter>
      </defs>

      {/* Background */}
      <rect width="1200" height="620" fill={COLOR_BG_SUBTLE} rx="8" />
      {/* Subtle grid */}
      {[...Array(12)].map((_, i) => (
        <line key={`gv-${i}`} x1={(i+1)*100} y1="0" x2={(i+1)*100} y2="620" stroke={COLOR_BORDER_LIGHT} strokeWidth="0.5" />
      ))}
      {[...Array(6)].map((_, i) => (
        <line key={`gh-${i}`} x1="0" y1={(i+1)*100} x2="1200" y2={(i+1)*100} stroke={COLOR_BORDER_LIGHT} strokeWidth="0.5" />
      ))}

      {/* Hub */}
      <rect x={HUB.x - HUB.width/2} y={HUB.y - HUB.height/2} width={HUB.width} height={HUB.height}
        rx="12" fill={COLOR_BG} stroke={COLOR_BORDER_MUTED} strokeWidth="1.5" />
      <text x={HUB.x} y={HUB.y - 30} textAnchor="middle" fill={COLOR_TEXT_FAINT} fontSize="13" fontWeight="700" fontFamily={FONT_MAIN}>{hubLabel[0]}</text>
      <text x={HUB.x} y={HUB.y - 14} textAnchor="middle" fill={COLOR_TEXT_FAINT} fontSize="13" fontWeight="700" fontFamily={FONT_MAIN}>{hubLabel[1]}</text>

      {/* Root labels and dots */}
      {allRoots.map((root, i) => {
        const isPlayerSelected = hasPlayerRoots && playerRoots.includes(root);
        // When player has toggled roots, use player selection for hub highlight; otherwise use nerve selection
        const isHighlighted = hasPlayerRoots ? isPlayerSelected : highlightedRoots.includes(root);
        const rootColor = isHighlighted
          ? (hasPlayerRoots ? COLOR_ACCENT : (activeNerveData?.color || COLOR_ACCENT))
          : COLOR_BORDER_MUTED;
        const rootY = HUB.y - (allRoots.length - 1) * 15 + i * 30;
        return (
          <g key={root}>
            <text x={HUB.x - HUB.width/2 - 10} y={rootY + 4}
              textAnchor="end" fill={isHighlighted ? rootColor : COLOR_TEXT_GHOST} fontSize="13"
              fontWeight={isPlayerSelected ? '700' : '500'} fontFamily={FONT_MONO}
              style={{ transition: 'fill 0.25s ease' }}>{root}</text>
            <circle cx={HUB.x - HUB.width/2} cy={rootY}
              r={isHighlighted ? (isPlayerSelected ? 6 : 5) : 4} fill={rootColor}
              style={{
                transition: 'all 0.25s ease',
                ...(isPlayerSelected ? { animation: 'nervePulse 1s ease-in-out infinite' } : {}),
              }} />
          </g>
        );
      })}

      {/* Nerve lines and stations */}
      {nerves.map(nerve => {
        const startX = HUB.x + HUB.width/2;
        const lastStation = nerve.lesions[nerve.lesions.length - 1];
        const endX = lastStation.x + 40;
        const midX = startX + 40;
        const pathD = `M ${startX} ${HUB.y} C ${midX} ${HUB.y} ${midX} ${nerve.y} ${startX + 60} ${nerve.y} L ${endX} ${nerve.y}`;
        const isCorrectNerve = state.feedbackType && correctNerve === nerve.id;
        const isThisNerveSelected = isNerveSelected && state.selectedNerve === nerve.id;
        const isNerveHovered = hoveredNerve === nerve.id && !state.feedbackType;
        const isHintWrongNerve = isNerveHint && state.lastWrongNerve === nerve.id;
        const isHintCorrectNerve = isNerveHint && correctNerve === nerve.id;
        // Tour mode: is this the nerve being taught right now?
        const isTourNerve = isTourMode && tourHighlight.nerveId === nerve.id;
        const isTourDimmed = isTourMode && tourHighlight.nerveId && tourHighlight.nerveId !== nerve.id;
        // Roots mode: does this nerve's root range overlap with the player's selected roots?
        const hasPlayerRootOverlap = hasPlayerRoots
          && parseRoots(nerve.roots, allRoots).some(r => playerRoots.includes(r));

        return (
          <g key={nerve.id}>
            {/* Invisible wide hit area for hovering/clicking the line */}
            <path d={pathD} fill="none" stroke="transparent" strokeWidth="20"
              style={{ cursor: isInteractive ? 'pointer' : 'default' }}
              onMouseEnter={() => handleLineEnter(nerve.id)}
              onMouseLeave={handleLineLeave}
              onClick={() => isInteractive && onNerveClick && onNerveClick(nerve.id)} />

            {/* Visible nerve line */}
            <path d={pathD} fill="none"
              stroke={isHintWrongNerve ? COLOR_WRONG : nerve.color}
              strokeWidth={isTourNerve ? 5 : isCorrectNerve ? 5 : isThisNerveSelected ? 5 : isHintCorrectNerve ? 5 : isHintWrongNerve ? 4 : isNerveHovered ? 4.5 : 3.5}
              strokeLinecap="round"
              opacity={
                isTourMode
                  ? (isTourDimmed ? 0.12 : 1)
                  : isNerveHint
                  ? (isHintWrongNerve ? 0.5 : isHintCorrectNerve ? 1 : 0.25)
                  : state.feedbackType
                  ? (!isCorrectNerve && state.feedbackType === 'wrong' ? 0.2 : 0.75)
                  : playerRoots.length > 0 && isNerveSelected
                  ? (isThisNerveSelected ? 1 : hasPlayerRootOverlap ? 0.65 : 0.15)
                  : isThisNerveSelected ? 1
                  : isNerveSelected ? 0.35
                  : isNerveHovered ? 0.95 : 0.75
              }
              filter={isTourNerve ? 'url(#glow)' : isCorrectNerve ? 'url(#glow)' : isThisNerveSelected ? 'url(#glow)' : isHintCorrectNerve ? 'url(#glow)' : 'none'}
              style={{
                transition: 'all 0.35s ease', pointerEvents: 'none',
                ...(isHintCorrectNerve ? { animation: 'nervePulse 1s ease-in-out infinite' } : {}),
              }} />

            {/* Endpoint label: Name (roots) */}
            <text x={endX + 12} y={nerve.y + 5} fill={isHintWrongNerve ? COLOR_WRONG : nerve.color} fontSize="13"
              fontWeight={isTourNerve || isThisNerveSelected || isHintCorrectNerve ? 800 : 700} fontFamily={FONT_MAIN}
              opacity={
                isTourMode ? (isTourDimmed ? 0.1 : 1)
                : isNerveHint ? (isHintCorrectNerve ? 1 : isHintWrongNerve ? 0.5 : 0.3)
                : isThisNerveSelected ? 1 : isNerveSelected ? 0.4 : isNerveHovered ? 1 : 0.9
              }
              style={{ transition: 'opacity 0.35s ease' }}>{nerve.name} ({nerve.roots})</text>

            {nerve.lesions.map(station => {
              const isSelected = state.selectedStation === station.id;
              const isCorrectAnswer = state.feedbackType && correctLesion === station.id;
              const isThisStationHovered = hoveredStation === station.id;

              let stationFilter = station.highYield ? 'url(#glow)' : 'none';
              let fillColor = nerve.color;
              let strokeColor = COLOR_BG;
              let strokeW = station.highYield ? 3 : 2;
              let displayRadius = station.radius + (isThisStationHovered && isInteractive ? 3 : isNerveHovered && isInteractive ? 1 : 0);

              // Browse mode: highlight the selected station with accent glow
              const isBrowseSelected = isBrowse && state.selectedStation === station.id;
              if (isBrowseSelected) {
                stationFilter = 'url(#shadow-correct)';
                fillColor = '#0891B2';   // COLOR_ACCENT
                strokeColor = '#0891B2';
                displayRadius = station.radius + 5;
              }

              if (state.feedbackType) {
                if (isSelected && state.feedbackType === 'wrong') {
                  stationFilter = 'url(#shadow-wrong)'; fillColor = COLOR_WRONG; strokeColor = COLOR_WRONG;
                } else if (isSelected && state.feedbackType === 'partial') {
                  stationFilter = 'url(#shadow-partial)'; fillColor = COLOR_PARTIAL; strokeColor = COLOR_PARTIAL;
                } else if (isCorrectAnswer) {
                  stationFilter = 'url(#shadow-correct)'; fillColor = COLOR_CORRECT; strokeColor = COLOR_CORRECT;
                  displayRadius = station.radius + 4;
                } else if (isSelected && state.feedbackType === 'correct') {
                  stationFilter = 'url(#shadow-correct)'; fillColor = COLOR_CORRECT; strokeColor = COLOR_CORRECT;
                }
              }

              // Tour mode station logic
              const isTourStation = isTourMode && tourHighlight.stationId === station.id;
              const isTourStationDimmed = isTourMode && tourHighlight.nerveId && tourHighlight.nerveId !== nerve.id;
              if (isTourStation) {
                displayRadius = station.radius + 4;
                stationFilter = 'url(#glow)';
              }

              const stationOpacity = isTourMode
                ? (isTourStationDimmed ? 0.1 : isTourStation ? 1 : isTourNerve ? 0.85 : 0.15)
                : isNerveHint
                ? (isHintCorrectNerve ? 0.8 : 0.25)
                : state.feedbackType
                ? (!isSelected && !isCorrectAnswer ? 0.35 : 1)
                : isNerveSelected && !isThisNerveSelected ? 0.35
                : 1;

              // Labels go below the station dot when the nerve line is above the hub center
              const labelBelow = nerve.y <= HUB_Y;

              // Expand any abbreviations in the station name for the SVG tooltip
              const stationTitle = station.name.replace(/\b([A-Z]{2,6})\b/g, (m) => GLOSSARY[m] ? `${m} (${GLOSSARY[m]})` : m);

              // Mastery-based fill opacity — only when no feedback/tour/session-result override
              const showMasteryTint = !isTourMode && !state.feedbackType
                && !state.stationResults?.[station.id];
              const masteryLevel = showMasteryTint ? (mastery[station.id] || 'unseen') : 'mastered';
              const masteryFillOp = MASTERY_FILL_OPACITY[masteryLevel];
              // Mastered stations get a slight radius boost for instant glanceability
              const masteryRadiusDelta = showMasteryTint && masteryLevel === 'mastered' ? 2 : 0;

              return (
                <g key={station.id}
                  style={{ cursor: isInteractive ? 'pointer' : 'default' }}
                  onMouseEnter={() => handleStationEnter(station.id, nerve.id)}
                  onMouseLeave={handleStationLeave}
                  onClick={() => isInteractive && onStationClick(station.id)}
                >
                  {/* SVG tooltip — expands any abbreviations in station name */}
                  {stationTitle !== station.name && <title>{stationTitle}</title>}
                  {/* Invisible enlarged hit area — ensures 22px touch radius on mobile */}
                  <circle cx={station.x} cy={nerve.y} r={22} fill="transparent" />
                  {/* Session result ring — shows ✓/~/✗ colored ring for visited stations */}
                  {!state.feedbackType && state.stationResults?.[station.id] && (
                    <circle cx={station.x} cy={nerve.y} r={displayRadius + masteryRadiusDelta + 5}
                      fill="none"
                      stroke={state.stationResults[station.id] === 'correct' ? COLOR_CORRECT
                            : state.stationResults[station.id] === 'partial' ? COLOR_PARTIAL
                            : COLOR_WRONG}
                      strokeWidth="2" opacity="0.6"
                      style={{ transition: 'all 0.3s ease', pointerEvents: 'none' }}
                    />
                  )}
                  {/* Tour highlight ring — pulsing ring on the currently-taught station */}
                  {isTourStation && (
                    <circle cx={station.x} cy={nerve.y} r={displayRadius + 8}
                      fill="none" stroke={nerve.color} strokeWidth="2.5"
                      opacity="0.6"
                      style={{ animation: 'nervePulse 1.4s ease-in-out infinite', pointerEvents: 'none' }}
                    />
                  )}
                  {/* Station dot — mastery encoded via fillOpacity + slight radius bonus for mastered */}
                  <circle cx={station.x} cy={nerve.y} r={displayRadius + masteryRadiusDelta}
                    fill={fillColor} fillOpacity={masteryFillOp} stroke={strokeColor} strokeWidth={strokeW}
                    filter={stationFilter}
                    style={{ transition: 'all 0.25s ease', opacity: stationOpacity }}
                  />
                  {station.highYield && !state.feedbackType && (
                    <circle cx={station.x} cy={nerve.y} r={3} fill={COLOR_BG} opacity="0.5" style={{ pointerEvents: 'none' }} />
                  )}
                  <text x={station.x} y={nerve.y + (labelBelow ? displayRadius + masteryRadiusDelta + 16 : -(displayRadius + masteryRadiusDelta + 8))}
                    textAnchor="middle" fill={isBrowseSelected ? '#0891B2' : COLOR_TEXT_SECONDARY}
                    fontSize="12" fontWeight={isBrowseSelected ? '700' : '500'}
                    fontFamily={FONT_MAIN}
                    style={{ pointerEvents: 'none', transition: 'opacity 0.2s',
                      opacity: isNerveSelected && !isThisNerveSelected ? 0.3
                        : isThisStationHovered || isNerveHovered || isThisNerveSelected || state.feedbackType || isBrowse ? 1
                        : labelsVisible ? 0.7 : 0 }}
                  >{station.name}</text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* District label */}
      <text x="1150" y="32" textAnchor="end" fill={COLOR_BORDER_MUTED} fontSize="16"
        fontWeight="700" fontFamily={FONT_MAIN} letterSpacing="3">{districtLabel}</text>

      {/* High Yield indicator */}
      <g transform="translate(20, 580)">
        <circle cx="0" cy="0" r="7" fill={COLOR_TEXT_GHOST} stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="0" cy="0" r="2.5" fill="#FFFFFF" opacity="0.5" />
        <text x="14" y="4" fill={COLOR_TEXT_GHOST} fontSize="11" fontWeight="500" fontFamily={FONT_MAIN}>= High Yield</text>
      </g>
      {/* Mastery legend — dim dot = unseen, full brightness = mastered */}
      <g transform="translate(20, 602)">
        <circle cx="0" cy="0" r="5" fill={COLOR_TEXT_GHOST} fillOpacity="0.28" />
        <line x1="8" y1="0" x2="18" y2="0" stroke={COLOR_TEXT_GHOST} strokeWidth="1" opacity="0.5" />
        <circle cx="26" cy="0" r="7" fill={COLOR_TEXT_GHOST} fillOpacity="1.0" />
        <text x="38" y="4" fill={COLOR_TEXT_GHOST} fontSize="11" fontWeight="500" fontFamily={FONT_MAIN}>= mastery (dim → bright)</text>
      </g>
    </svg>
  );
}
