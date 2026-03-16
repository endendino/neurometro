import { useReducer, useEffect, useCallback, useRef, useState, useMemo, useSyncExternalStore } from 'react';

/** Returns true when viewport width ≤ 767px, updates on resize. */
function useIsMobile() {
  const subscribe = useCallback((cb) => {
    window.addEventListener('resize', cb);
    return () => window.removeEventListener('resize', cb);
  }, []);
  return useSyncExternalStore(subscribe, () => window.innerWidth <= 767, () => false);
}
import { PHASES, gameReducer, initialState } from './engine/reducer';
import { saveSession, getAllMastery, recommendTier, TIERS, getDailyCount } from './engine/storage';
import { loadSRData, saveSRData, computeNextReview, getDueVignettes, getDueCount, getMasteryStats, inferDistrict } from './engine/spaced';
import { VIGNETTES } from './data/vignettes';
import { LOWER_VIGNETTES } from './data/lowerVignettes';
import { PLEXUS_VIGNETTES } from './data/plexusVignettes';
import { STATION_TO_NERVE, NERVE_MAP, NERVES, ALL_ROOTS, parseRoots } from './data/nerves';
import { LOWER_NERVES, LOWER_ROOTS, LOWER_STATION_TO_NERVE, LOWER_NERVE_MAP } from './data/lowerNerves';
import { PLEXUS_NERVES, PLEXUS_ROOTS, PLEXUS_NERVE_MAP, PLEXUS_STATION_TO_NERVE } from './data/plexusNerves';
import { COLOR_BG, COLOR_TEXT, COLOR_BORDER, COLOR_TEXT_FAINT, COLOR_TEXT_GHOST, COLOR_BORDER_LIGHT, COLOR_WRONG, FONT_MAIN, FONT_MONO, ANIMATIONS_CSS } from './theme';
import Header from './components/Header';
import SubwayMap from './components/SubwayMap';
import VignetteCard from './components/VignetteCard';
import FeedbackPanel from './components/FeedbackPanel';
import StartScreen from './components/StartScreen';
import SummaryScreen from './components/SummaryScreen';
import TimerBar from './components/TimerBar';
import SessionHUD from './components/SessionHUD';
import BrowsePanel from './components/BrowsePanel';
import ReverseCard from './components/ReverseCard';
import PowerGridCard from './components/PowerGridCard';
import StatsScreen from './components/StatsScreen';
import TourScreen from './components/TourScreen';
import RootsSelector from './components/RootsSelector';

// All non-reverse, non-trap vignettes — used for SR review deck generation
const ALL_REVIEW_VIGNETTES = [...VIGNETTES, ...LOWER_VIGNETTES, ...PLEXUS_VIGNETTES];

// Feature 4: FeedbackCountdownBar removed — Next is now gated by explicit "Got it →"
// acknowledgment in FeedbackPanel instead of a time delay.

export default function NeuroMetro() {
  const isMobile = useIsMobile();
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [mastery, setMastery] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [srData, setSrData] = useState({});
  const [showStats, setShowStats] = useState(false);
  const [showTour, setShowTour] = useState(false);

  // Refresh daily count when phase changes (catches session-end return to START without re-reading
  // localStorage on every unrelated render within the START phase)
  const dailyCount = useMemo(() => getDailyCount(), [state.phase]);  // eslint-disable-line react-hooks/exhaustive-deps

  // Hydrate mastery and SR data from localStorage on mount
  useEffect(() => {
    setMastery(getAllMastery());
    setSrData(loadSRData());
  }, []);

  // Spaced repetition: record result when feedback phase is entered.
  // Feature 11: if the player viewed the hint and still answered correctly, treat as 'partial'
  // for SR scheduling (hint-assisted correct = shorter interval; mastery not fully earned).
  useEffect(() => {
    if (state.phase !== PHASES.FEEDBACK) return;
    if (!state.currentVignette || !state.feedbackType) return;
    const lesionId = state.currentVignette.targetLesion;
    const srResult = state.feedbackType === 'correct' && state.hintShown ? 'partial' : state.feedbackType;
    setSrData(prev => {
      const next = { ...prev, [lesionId]: computeNextReview(srResult, prev[lesionId]) };
      saveSRData(next);
      return next;
    });
  }, [state.phase, state.currentVignette?.id, state.feedbackType, state.hintShown]);

  // Save session to localStorage when reaching SUMMARY, then refresh mastery
  const prevPhaseRef = useRef(state.phase);
  useEffect(() => {
    if (prevPhaseRef.current !== PHASES.SUMMARY && state.phase === PHASES.SUMMARY) {
      saveSession({
        scorePoints: state.scorePoints,
        maxPoints: state.maxPoints,
        stationResults: state.stationResults,
      });
      setMastery(getAllMastery());
    }
    prevPhaseRef.current = state.phase;
  }, [state.phase]);

  // Feature 9: No auto-dismiss for nerve hint — player must actively choose a reason.
  // Dismissal happens via: clicking a "Why was I wrong?" button, pressing Enter, or clicking the map.

  // Feature 4: Feedback gating — correct/timed-out = immediate Next; partial/wrong = requires
  // explicit "Got it →" acknowledgment in FeedbackPanel (dispatches ENABLE_PROCEED).
  useEffect(() => {
    if (state.phase === PHASES.FEEDBACK && !state.canProceed) {
      if (state.feedbackType === 'correct' || state.timedOut) {
        dispatch({ type: 'ENABLE_PROCEED' });
      }
      // partial/wrong (non-timed): wait for FeedbackPanel onAcknowledge → ENABLE_PROCEED
    }
  }, [state.phase, state.feedbackType, state.canProceed, state.timedOut]);

  // Timed mode: reset countdown when a new vignette is displayed
  useEffect(() => {
    if (state.timedMode && state.timeLimit > 0) {
      setTimeRemaining(state.timeLimit);
    }
  }, [state.currentVignette?.id, state.timedMode, state.timeLimit]);

  // Timed mode: countdown tick; auto-fail when it reaches zero
  useEffect(() => {
    if (!state.timedMode || state.timeLimit <= 0) return;
    // Only tick during active question phases; pause on hint, feedback, summary, start
    if (state.phase === PHASES.FEEDBACK || state.phase === PHASES.SUMMARY ||
        state.phase === PHASES.START || state.phase === PHASES.NERVE_HINT) return;
    if (timeRemaining <= 0) {
      dispatch({ type: 'TIMER_EXPIRED' });
      return;
    }
    const tick = setTimeout(() => setTimeRemaining(t => t - 1), 1000);
    return () => clearTimeout(tick);
  }, [timeRemaining, state.phase, state.timedMode, state.timeLimit]);

  // Keyboard: Enter = Next when available
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Enter') {
        if (state.phase === PHASES.NERVE_HINT) {
          dispatch({ type: 'DISMISS_NERVE_HINT' });
        } else if (state.phase === PHASES.FEEDBACK && state.canProceed) {
          dispatch({ type: 'NEXT_QUESTION' });
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [state.phase, state.canProceed]);

  // Stable combined lookups — memoized since source data is static module-level imports
  const allStationToNerve = useMemo(
    () => ({ ...STATION_TO_NERVE, ...LOWER_STATION_TO_NERVE, ...PLEXUS_STATION_TO_NERVE }),
    []
  );
  const allNerveMap = useMemo(
    () => ({ ...NERVE_MAP, ...LOWER_NERVE_MAP, ...PLEXUS_NERVE_MAP }),
    []
  );

  const handleStationClick = useCallback((stationId) => {
    if (state.phase === PHASES.NERVE_HINT) {
      dispatch({ type: 'DISMISS_NERVE_HINT' });
      return;
    }
    const nerveId = allStationToNerve[stationId];
    if (state.phase === PHASES.PLAYING) {
      dispatch({ type: 'SELECT_NERVE', nerveId });
    } else if (state.phase === PHASES.NERVE_SELECTED) {
      // In roots mode, station clicks only switch nerve — roots are submitted via RootsSelector
      if (state.mode === 'roots') {
        if (nerveId !== state.selectedNerve) dispatch({ type: 'SELECT_NERVE', nerveId });
        return;
      }
      if (nerveId === state.selectedNerve) {
        dispatch({ type: 'SELECT_STATION', stationId });
      } else {
        dispatch({ type: 'SELECT_NERVE', nerveId });
      }
    }
  }, [state.phase, state.selectedNerve, state.mode, allStationToNerve]);

  const handleNerveClick = useCallback((nerveId) => {
    if (state.phase === PHASES.NERVE_HINT) {
      dispatch({ type: 'DISMISS_NERVE_HINT' });
      return;
    }
    if (state.phase === PHASES.PLAYING || state.phase === PHASES.NERVE_SELECTED) {
      dispatch({ type: 'SELECT_NERVE', nerveId });
    }
  }, [state.phase]);

  return (
    <div style={{ background: COLOR_BG, color: COLOR_TEXT, height: isMobile ? 'auto' : '100vh', minHeight: '100%', overflow: isMobile ? 'visible' : 'hidden', fontFamily: FONT_MAIN }}>
      <style>{ANIMATIONS_CSS}</style>
      <Header
        state={state}
        onShowStats={() => setShowStats(true)}
        isMobile={isMobile}
        onSwitchDistrict={(district) => dispatch({ type: 'START_GAME', tier: state.tier, district, mode: state.mode, timedMode: state.timedMode, timeLimit: state.timeLimit, highYieldOnly: state.highYieldOnly })}
        onSwitchMode={(mode) => dispatch({ type: 'START_GAME', tier: state.tier, district: state.district, mode, timedMode: state.timedMode, timeLimit: state.timeLimit, highYieldOnly: state.highYieldOnly })}
      />

      {/* Stats overlay — replaces current screen content */}
      {showStats ? (
        <StatsScreen srData={srData} onBack={() => setShowStats(false)} />
      ) : showTour ? (
        <TourScreen
          isMobile={isMobile}
          onClose={() => setShowTour(false)}
          onPlayNerve={(nerveId, district) => {
            setShowTour(false);
            // Filter vignettes to just this nerve
            const pool = district === 'lower'
              ? LOWER_VIGNETTES.filter(v => v.targetNerve === nerveId)
              : VIGNETTES.filter(v => v.targetNerve === nerveId);
            if (pool.length > 0) {
              dispatch({ type: 'START_GAME', customPool: pool, district: district || 'upper', tier: 2 });
            }
          }}
        />
      ) : (<>{/* all other screens */}

      {state.phase === PHASES.START && (
        <StartScreen
          isMobile={isMobile}
          onStudy={() => setShowTour(true)}
          onStart={(tier, district, timedMode, timeLimit, highYieldOnly, mode) =>
            dispatch({ type: 'START_GAME', tier, district, timedMode, timeLimit, highYieldOnly, mode })}
          onBrowse={(district) => dispatch({ type: 'START_BROWSE', district })}
          onStartReview={() => {
            const deck = getDueVignettes(srData, ALL_REVIEW_VIGNETTES);
            if (deck.length === 0) return;
            const district = inferDistrict(deck);
            dispatch({ type: 'START_GAME', customPool: deck, district, tier: 2,
                       timedMode: false, timeLimit: 0 });
          }}
          recommendedTier={recommendTier(mastery)}
          dueCount={getDueCount(srData, ALL_REVIEW_VIGNETTES)}
          srData={srData}
          dailyCount={dailyCount}
        />
      )}

      {state.phase === PHASES.SUMMARY && (
        <SummaryScreen
          isMobile={isMobile}
          state={state}
          mastery={mastery}
          srStats={getMasteryStats(srData, ALL_REVIEW_VIGNETTES)}
          onRestart={() => dispatch({ type: 'RESTART' })}
          onDrill={(missedVignettes) => {
            // Infer district from the missed vignettes' nerve IDs
            const hasUpper = missedVignettes.some(v => NERVE_MAP[v.targetNerve]);
            const hasLower = missedVignettes.some(v => LOWER_NERVE_MAP[v.targetNerve]);
            const hasPlexus = missedVignettes.some(v => PLEXUS_NERVE_MAP[v.targetNerve]);
            const drillDistrict = hasPlexus && !hasUpper && !hasLower ? 'plexus'
              : (hasUpper && hasLower) ? 'mixed' : hasLower ? 'lower' : 'upper';
            dispatch({ type: 'START_GAME', customPool: missedVignettes, district: drillDistrict, tier: state.tier, timedMode: state.timedMode, timeLimit: state.timeLimit });
          }}
        />
      )}

      {state.phase === PHASES.BROWSE && (
        <div style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          height: isMobile ? 'auto' : 'calc(100vh - 52px)',
          overflow: isMobile ? 'visible' : 'hidden',
        }}>
          {/* Left panel: Browse anatomy */}
          <div style={{
            ...(isMobile
              ? { width: '100%', borderBottom: `1px solid ${COLOR_BORDER}` }
              : { flex: '0 0 380px', maxWidth: '420px', borderRight: `1px solid ${COLOR_BORDER}` }),
            display: 'flex', flexDirection: 'column',
            overflow: 'hidden',
          }}>
            {/* Browse header bar */}
            <div style={{
              padding: '10px 16px', borderBottom: `1px solid ${COLOR_BORDER_LIGHT}`,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              flexShrink: 0, background: '#F8FAFC',
            }}>
              <span style={{ fontFamily: FONT_MAIN, fontSize: '12px', fontWeight: 700, color: COLOR_TEXT_FAINT, letterSpacing: '1.5px' }}>
                BROWSE MODE
              </span>
              <button
                onClick={() => dispatch({ type: 'BROWSE_EXIT' })}
                style={{
                  background: 'transparent', border: 'none', color: COLOR_TEXT_FAINT,
                  fontFamily: FONT_MAIN, fontSize: '12px', cursor: 'pointer', padding: '2px 6px',
                }}
              >
                ✕ Exit
              </button>
            </div>
            {/* Scrollable browse content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px' }}>
              <BrowsePanel
                state={state}
                onSelectStation={(stationId) => {
                  if (stationId === null) {
                    dispatch({ type: 'BROWSE_SELECT_NERVE', nerveId: state.selectedNerve });
                  } else {
                    dispatch({ type: 'BROWSE_SELECT_STATION', stationId });
                  }
                }}
                onChangeDistrict={(district) => dispatch({ type: 'BROWSE_CHANGE_DISTRICT', district })}
                onStartQuiz={(district) => dispatch({ type: 'START_GAME', tier: state.tier || 2, district })}
                onBack={() => dispatch({ type: 'BROWSE_SELECT_NERVE', nerveId: null })}
              />
            </div>
          </div>

          {/* Right panel: Map — interactive for browse */}
          <div style={{
            ...(isMobile
              ? { width: '100%', overflowX: 'auto', overflowY: 'hidden', padding: '8px 0 4px 0', WebkitOverflowScrolling: 'touch' }
              : { flex: '1 1 60%', minWidth: 0, padding: '12px 16px 12px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }),
          }}>
            <div style={isMobile ? { width: '620px', height: '280px', padding: '0 8px' } : { width: '100%', height: '100%' }}>
            <SubwayMap
              state={state}
              onStationClick={(stationId) => {
                const nerveId = allStationToNerve[stationId];
                if (state.selectedNerve !== nerveId) {
                  dispatch({ type: 'BROWSE_SELECT_NERVE', nerveId });
                }
                dispatch({ type: 'BROWSE_SELECT_STATION', stationId });
              }}
              onNerveClick={(nerveId) => {
                dispatch({ type: 'BROWSE_SELECT_NERVE', nerveId });
              }}
              mastery={mastery}
              labelsVisible={true}
              nerves={
                state.district === 'lower' ? LOWER_NERVES
                : state.district === 'plexus' ? PLEXUS_NERVES
                : NERVES
              }
              allRoots={state.district === 'lower' ? LOWER_ROOTS : ALL_ROOTS}
              districtLabel={
                state.district === 'lower' ? 'LOWER DISTRICT'
                : state.district === 'plexus' ? 'PLEXUS LEVEL'
                : 'UPPER DISTRICT'
              }
              hubLabel={state.district === 'lower' ? ['LUMBOSACRAL', 'PLEXUS'] : ['BRACHIAL', 'PLEXUS']}
            />
            </div>
          </div>
        </div>
      )}

      {(state.phase === PHASES.PLAYING || state.phase === PHASES.NERVE_SELECTED || state.phase === PHASES.NERVE_HINT || state.phase === PHASES.FEEDBACK) && (
        <div style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          height: isMobile ? 'auto' : 'calc(100vh - 52px)',
          overflow: isMobile ? 'visible' : 'hidden',
        }}>
          {/* Left panel: Vignette + Feedback */}
          <div style={{
            ...(isMobile
              ? { width: '100%', borderBottom: `1px solid ${COLOR_BORDER}` }
              : { flex: '0 0 380px', maxWidth: '420px', borderRight: `1px solid ${COLOR_BORDER}` }),
            display: 'flex', flexDirection: 'column',
            overflow: isMobile ? 'visible' : 'hidden',
          }}>
            {/* Timer bar — pinned above scroll area */}
            {state.timedMode && (state.phase === PHASES.PLAYING || state.phase === PHASES.NERVE_SELECTED || state.phase === PHASES.NERVE_HINT) && (
              <TimerBar timeRemaining={timeRemaining} timeLimit={state.timeLimit} />
            )}

            {/* Session HUD — Q progress, score, streak */}
            <SessionHUD state={state} />

            {/* Scrollable content area */}
            <div style={{
              flex: isMobile ? 'none' : 1,
              overflowY: isMobile ? 'visible' : 'auto',
              padding: isMobile ? '10px 12px' : '12px 8px 12px 16px',
            }}>
              {/* Vignette or ReverseCard — depends on mode */}
              {state.currentVignette && (
                state.mode === 'reverse'
                  ? <ReverseCard key={state.currentVignette.id} vignette={state.currentVignette} />
                  : state.mode === 'powergrid'
                  ? <PowerGridCard key={state.currentVignette.id} vignette={state.currentVignette} />
                  : <VignetteCard
                      key={state.currentVignette.id}
                      vignette={state.currentVignette}
                      hintShown={state.hintShown}
                      onHint={() => dispatch({ type: 'SHOW_HINT' })}
                      feedbackType={state.phase === PHASES.FEEDBACK ? state.feedbackType : null}
                    />
              )}

              {/* Nerve selection indicator — standard/reverse/powergrid only */}
              {state.phase === PHASES.NERVE_SELECTED && state.selectedNerve && state.mode !== 'roots' && (() => {
                const nerve = allNerveMap[state.selectedNerve];
                return (
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '8px 14px', margin: '4px 0',
                    background: `${nerve.color}08`, border: `1px solid ${nerve.color}30`,
                    borderRadius: '8px', borderLeft: `3px solid ${nerve.color}`,
                  }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: nerve.color }} />
                    <span style={{ color: COLOR_TEXT, fontSize: '13px', fontWeight: 600, fontFamily: FONT_MAIN }}>
                      {nerve.name} nerve
                    </span>
                    <span style={{ color: COLOR_TEXT_GHOST, fontSize: '12px', fontFamily: FONT_MAIN, marginLeft: 'auto' }}>
                      Now click a station
                    </span>
                  </div>
                );
              })()}

              {/* Roots selector — shown in roots mode after nerve confirmed */}
              {state.phase === PHASES.NERVE_SELECTED && state.selectedNerve && state.mode === 'roots' && (() => {
                const nerve = allNerveMap[state.selectedNerve];
                const districtRoots = state.district === 'lower' ? LOWER_ROOTS
                                    : state.district === 'plexus' ? PLEXUS_ROOTS
                                    : ALL_ROOTS;
                const correctRoots = parseRoots(nerve?.roots || '', districtRoots);
                return (
                  <RootsSelector
                    key={state.currentVignette.id}
                    allRoots={districtRoots}
                    selectedRoots={state.selectedRoots}
                    nerveName={nerve?.name || ''}
                    nerveColor={nerve?.color || '#0891B2'}
                    onToggle={(root) => dispatch({ type: 'TOGGLE_ROOT', root })}
                    onSubmit={() => dispatch({ type: 'SUBMIT_ROOTS', correctRoots })}
                  />
                );
              })()}

              {/* Wrong nerve hint — Feature 9: forced-choice active engagement */}
              {state.phase === PHASES.NERVE_HINT && state.lastWrongNerve && (() => {
                const wrongNerve = allNerveMap[state.lastWrongNerve];
                return (
                  <div style={{
                    padding: '12px 14px', margin: '4px 0',
                    background: '#FEF2F2', border: `1px solid ${COLOR_WRONG}25`,
                    borderRadius: '8px', borderLeft: `3px solid ${COLOR_WRONG}`,
                    animation: 'fadeIn 0.2s ease',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: COLOR_WRONG }} />
                      <span style={{ color: COLOR_WRONG, fontSize: '12px', fontWeight: 700, fontFamily: FONT_MONO, letterSpacing: '0.5px' }}>
                        NOT {wrongNerve.name.toUpperCase()}
                      </span>
                    </div>
                    <p style={{ color: COLOR_TEXT_FAINT, fontSize: '13px', lineHeight: '1.5', margin: '0 0 12px 0' }}>
                      {state.currentVignette.nerveReason}
                    </p>
                    <div>
                      <div style={{ fontSize: '10px', color: COLOR_TEXT_GHOST, fontFamily: FONT_MONO, letterSpacing: '1px', marginBottom: '6px' }}>
                        WHY WAS THAT WRONG? (pick one to continue)
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        {['Wrong spinal level', 'Wrong motor territory', 'Wrong sensory pattern'].map(reason => (
                          <button
                            key={reason}
                            onClick={() => dispatch({ type: 'DISMISS_NERVE_HINT' })}
                            style={{
                              textAlign: 'left', background: 'transparent',
                              border: `1px solid ${COLOR_WRONG}30`, borderRadius: '6px',
                              padding: '7px 12px', fontSize: '12px', color: COLOR_TEXT_FAINT,
                              cursor: 'pointer', fontFamily: FONT_MAIN,
                              transition: 'all 0.15s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = `${COLOR_WRONG}0A`; e.currentTarget.style.borderColor = `${COLOR_WRONG}60`; e.currentTarget.style.color = COLOR_WRONG; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = `${COLOR_WRONG}30`; e.currentTarget.style.color = COLOR_TEXT_FAINT; }}
                          >
                            {reason}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {state.phase === PHASES.FEEDBACK && (
                <FeedbackPanel
                  state={state}
                  onAcknowledge={() => dispatch({ type: 'ENABLE_PROCEED' })}
                />
              )}
            </div>

            {/* Pinned Next button at bottom of panel during feedback */}
            {state.phase === PHASES.FEEDBACK && (
              <div style={{
                padding: '10px 8px 12px 16px',
                borderTop: `1px solid ${COLOR_BORDER}`,
                background: COLOR_BG,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <button
                    onClick={() => state.canProceed && dispatch({ type: 'NEXT_QUESTION' })}
                    disabled={!state.canProceed}
                    style={{
                      background: state.canProceed ? '#F1F5F9' : '#F8FAFC',
                      color: state.canProceed ? COLOR_TEXT : COLOR_BORDER,
                      border: `1px solid ${COLOR_BORDER}`,
                      borderRadius: '8px', padding: '10px 28px', fontSize: '14px',
                      cursor: state.canProceed ? 'pointer' : 'not-allowed',
                      fontFamily: FONT_MAIN, fontWeight: 600, transition: 'all 0.2s',
                    }}
                  >
                    Next →
                  </button>
                  {state.canProceed && !isMobile && (
                    <span style={{ color: COLOR_TEXT_FAINT, fontSize: '11px', fontFamily: FONT_MAIN }}>
                      or press Enter
                    </span>
                  )}
                  {!state.canProceed && state.feedbackType !== 'correct' && !state.timedOut && (
                    <span style={{ color: COLOR_TEXT_GHOST, fontSize: '11px', fontFamily: FONT_MONO }}>
                      acknowledge above ↑
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right panel: Map */}
          <div style={{
            ...(isMobile
              ? { width: '100%', overflowX: 'auto', overflowY: 'hidden', padding: '8px 0 4px 0', WebkitOverflowScrolling: 'touch' }
              : { flex: '1 1 60%', minWidth: 0, padding: '12px 16px 12px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }),
          }}>
            {/* On mobile: fixed-width inner wrapper so SVG is large enough to interact with */}
            <div style={isMobile ? { width: '620px', height: '280px', padding: '0 8px' } : { width: '100%', height: '100%' }}>
              <SubwayMap
                state={state}
                onStationClick={handleStationClick}
                onNerveClick={handleNerveClick}
                mastery={mastery}
                labelsVisible={TIERS[state.tier]?.labelsVisible !== false}
                nerves={
                  state.district === 'lower' ? LOWER_NERVES
                  : state.district === 'mixed' ? [...NERVES, ...LOWER_NERVES]
                  : state.district === 'plexus' ? PLEXUS_NERVES
                  : NERVES
                }
                allRoots={
                  state.district === 'lower' ? LOWER_ROOTS
                  : state.district === 'mixed' ? [...new Set([...ALL_ROOTS, ...LOWER_ROOTS])]
                  : ALL_ROOTS
                }
                districtLabel={
                  state.district === 'lower' ? 'LOWER DISTRICT'
                  : state.district === 'mixed' ? 'MIXED MODE'
                  : state.district === 'plexus' ? 'PLEXUS LEVEL'
                  : 'UPPER DISTRICT'
                }
                hubLabel={
                  state.district === 'lower' ? ['LUMBOSACRAL', 'PLEXUS']
                  : state.district === 'mixed' ? ['BRACHIAL &', 'LUMBOSACRAL']
                  : ['BRACHIAL', 'PLEXUS']
                }
                playerRoots={
                  state.mode === 'roots' && state.phase === PHASES.NERVE_SELECTED
                    ? state.selectedRoots
                    : []
                }
              />
            </div>
          </div>
        </div>
      )}
      </>)}
    </div>
  );
}
