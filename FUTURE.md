# NeuroMetro — Development Roadmap

## Completed
- ~~**Reflex integration**~~ ✅ v0.1 — reflexes shown in feedback panel (filtered: only displays when clinically meaningful, hides "None"/"None specific")

---

## Sprint 0: Refactor for Scale
**Goal:** Restructure the codebase from a single 943-line file into a modular architecture that can support 15 sprints of development. Fix accumulated UI/UX issues that will only get harder to address as complexity grows. Add a test harness so every future sprint can validate its logic.

### Pre-flight
- **Risk: breaking the working game during refactor.** Every extraction step must be followed by a build check. Never move more than one module at a time without verifying the app still runs.
- **Risk: circular dependencies.** The data layer (nerves, vignettes) is referenced by the engine (reducer, scoring) which is referenced by components (map, feedback). Dependency flow must be strictly one-directional: data → engine → components → app shell.
- **Risk: theme extraction incomplete.** If some colors live in theme.js and others are still hardcoded inline, it's worse than all-inline because now you have to check two places. Must be exhaustive.
- **Design decision: CSS approach.** Don't move to a full CSS-in-JS library or Tailwind yet — that's overengineering for this stage. Instead, extract repeated values into theme.js constants and keep inline styles, but now referencing the constants. This makes future CSS migration straightforward while keeping the current approach working.

### Checklist

**A. Module split**
- [ ] Create `src/data/nerves.js` — move NERVES, NERVE_MAP, LESION_MAP, STATION_TO_NERVE, parseRoots, ALL_ROOTS
- [ ] Create `src/data/vignettes.js` — move VIGNETTES array
- [ ] Create `src/engine/reducer.js` — move PHASES, gameReducer, initialState
- [ ] Create `src/engine/queue.js` — move shuffleWithConstraints, calculateScore, getFeedbackDelay
- [ ] Create `src/components/SubwayMap.jsx` — move SubwayMap + HUB constant
- [ ] Create `src/components/VignetteCard.jsx`
- [ ] Create `src/components/FeedbackPanel.jsx`
- [ ] Create `src/components/Header.jsx`
- [ ] Create `src/components/StartScreen.jsx`
- [ ] Create `src/components/SummaryScreen.jsx`
- [ ] Reduce `src/neurometro.jsx` to thin app shell: imports + wiring + useReducer + useEffect
- [ ] Build check after each file extraction

**B. Theme extraction**
- [ ] Create `src/theme.js` — all color tokens, font stacks, border styles, spacing constants
- [ ] Replace all hardcoded color hex values in components with theme references
- [ ] Replace all font-family strings with theme references
- [ ] Verify: `grep` for any remaining hardcoded hex in component files (should be zero outside theme.js and data/nerves.js nerve colors)

**C. UI/UX fixes**
- [ ] **Queue counter:** change from "Q 5/17" to "Q 5" (current question number only) or "Q 5 · 12 remaining" that doesn't inflate with re-queued items. Track original queue length separately from current queue length.
- [ ] **Correct-answer pacing:** on correct answers, enable Next immediately (no 1200ms gate). The player can choose to linger and study the teaching point, or move on. Timer-gating only applies to wrong/partial.
- [ ] **Instruction text:** remove "Click a station on the map to identify the nerve and lesion site" from VignetteCard. Replace with nothing — the player knows what to do.
- [ ] **Next button position:** pin to bottom of right panel (sticky/fixed positioning within the panel) so it doesn't jump around with varying feedback content length.
- [ ] **Vignette during feedback:** keep the vignette text at full size and full contrast during feedback phase. The player needs to cross-reference the clinical text with the teaching point. Remove the gray/shrunk styling.
- [ ] **Keyboard shortcut:** Enter key triggers Next when available. Minimal, high-value, no learning curve.

**D. Test setup**
- [ ] Install Vitest (`npm i -D vitest`)
- [ ] Add `"test": "vitest run"` to package.json scripts
- [ ] Write tests for `calculateScore` — all three outcomes (correct, partial, wrong)
- [ ] Write tests for `shuffleWithConstraints` — no same-nerve-back-to-back, all vignettes present
- [ ] Write tests for `getFeedbackDelay` — progressive timing values
- [ ] Write tests for `gameReducer` — START_GAME, SELECT_STATION (correct/partial/wrong), NEXT_QUESTION, RESTART
- [ ] Write tests for `parseRoots` — "C5–C8" → ['C5','C6','C7','C8'], "C5–C6" → ['C5','C6'], single root

### Mid-flight validation
- [ ] After module split (A): `npm run build` succeeds, app renders and plays a full game
- [ ] After theme extraction (B): visual diff — game looks identical to before
- [ ] After UI/UX fixes (C): play through 3 questions, verify each fix works as intended
- [ ] After test setup (D): `npm test` passes all tests

### Post-flight QA
- [ ] Full 17-question playthrough — no regressions in gameplay
- [ ] Verify no circular dependency warnings in build output
- [ ] `grep -r '#[0-9a-fA-F]\{6\}' src/components/` returns zero hits (all colors in theme.js)
- [ ] Every `.js` and `.jsx` file under `src/` is under 200 lines
- [ ] Import graph is clean: data → engine → components → app shell (no backwards imports)
- [ ] `npm test` passes
- [ ] `npm run build` produces working dist/

---

## Sprint 1: Foundation — Persistence + Mastery Map
**Goal:** Save session data to localStorage so the game has memory. Visualize per-station mastery on the subway map. This is prerequisite for SRS, progress tracking, and the emotional loop that drives return visits.

### Pre-flight
- **Risk: localStorage not available.** Wrap all storage calls in try/catch with graceful fallback to in-memory-only mode. Never crash the game because storage is full or blocked.
- **Risk: data schema changes.** Version the stored data (e.g., `{ version: 1, ... }`). If schema changes later, write a migration path instead of corrupting old data.
- **Risk: mastery model too simple or too complex.** Start with 4 states (unseen → learning → familiar → mastered) based on rolling last-3-attempts accuracy. Don't over-engineer; can recalibrate later.
- **Design decision: what to persist.** Per-station accuracy history (last N attempts), per-session summary (date, score, duration), total sessions count. NOT full vignette replay — too much data, not useful yet.
- **Design decision: mastery visualization.** Subtle outer ring on each station circle, color-coded by mastery state. Must not conflict with feedback highlighting (correct/wrong/partial) or hover states.

### Checklist
- [ ] Create `storage.js` module: `saveSession(data)`, `loadHistory()`, `getStationMastery(stationId)`, `clearAll()`
- [ ] Version the schema: `{ version: 1, sessions: [], stationHistory: {} }`
- [ ] On game end (SUMMARY phase), persist session results
- [ ] On app load, hydrate mastery state from localStorage
- [ ] Add mastery ring to SubwayMap stations (4 states, 4 colors, doesn't interfere with existing filters)
- [ ] Update SummaryScreen: show "improved since last session" delta for any station with history
- [ ] Add "Reset Progress" option somewhere accessible but not prominent
- [ ] Handle quota exceeded, private browsing, and disabled storage gracefully

### Mid-flight validation
- [ ] Play 3 full sessions, verify data accumulates correctly in localStorage (inspect via DevTools)
- [ ] Verify mastery rings render correctly alongside highYield glow, hover states, and feedback highlights
- [ ] Clear storage, verify game still works in fresh state
- [ ] Verify SummaryScreen deltas are mathematically correct

### Post-flight QA
- [ ] Open in private/incognito — game works, just no persistence
- [ ] Fill localStorage to near-quota, verify no crash
- [ ] Visual check: mastery rings don't overlap station labels or create clutter
- [ ] Play through all 17 vignettes, verify every station gets a history entry
- [ ] Cross-check: station IDs in storage match station IDs in NERVES data

---

## Sprint 2: Two-Step Interaction
**Goal:** Separate nerve identification from level identification. Click a nerve first (or its line), then click the specific station. This mirrors Step 1 reasoning and creates a richer scoring/feedback surface.

### Pre-flight
- **Risk: breaking the one-click flow.** The current game loop assumes SELECT_STATION → instant feedback. Two-step means: SELECT_NERVE → SELECT_LEVEL → feedback. Need an intermediate state in the reducer.
- **Risk: visual confusion.** After selecting a nerve, what happens to the map? The selected nerve should highlight, others should remain visible but clearly "not selected yet." Must be distinct from the hover state (which also highlights a nerve).
- **Risk: scoring model changes.** Currently: correct=100, partial (right nerve wrong level)=60, wrong=0. With two steps, "partial" happens explicitly (you chose the right nerve, then the wrong level). Score calculation moves from a single comparison to a two-phase evaluation.
- **Design decision: can you change your nerve selection?** Yes — clicking a different nerve before clicking a level should switch. Only the level click is final.
- **Design decision: what about the queue/re-queue?** Wrong nerve = re-queue. Right nerve, wrong level = re-queue but lighter (2 positions instead of 3?). Correct = no re-queue.

### Checklist
- [ ] Add `NERVE_SELECTED` phase to PHASES enum
- [ ] Add `SELECT_NERVE` action to reducer: sets selectedNerve, transitions to NERVE_SELECTED phase
- [ ] In NERVE_SELECTED phase, clicking a station on the selected nerve triggers `SELECT_STATION` (existing flow)
- [ ] Clicking a station on a different nerve auto-selects that nerve first (shortcut — don't force two clicks if the user knows exactly where)
- [ ] Update SubwayMap: in NERVE_SELECTED phase, selected nerve gets a distinct "locked in" visual (heavier stroke, not just hover)
- [ ] Update VignetteCard: instruction text changes from "Click a station" to "Select a nerve, then click the lesion site" → then to "Now click the station on the {nerve} line"
- [ ] Update scoring: partial is now an explicit two-step outcome
- [ ] Update FeedbackPanel: when partial, explain "You correctly identified the nerve but chose the wrong level"
- [ ] Update persistence (Sprint 1): store whether answer was correct, partial (explicit), or wrong-nerve

### Mid-flight validation
- [ ] Play 5 questions with two-step flow, verify state transitions are clean
- [ ] Verify shortcut (clicking a station directly) still works without selecting nerve first
- [ ] Verify feedback timing still works (progressive delays unchanged)
- [ ] Verify re-queue logic still correct

### Post-flight QA
- [ ] Full 17-question playthrough with two-step interaction
- [ ] Verify mastery tracking (Sprint 1) still records correctly with new interaction model
- [ ] Verify all feedback messages are accurate for all three outcomes
- [ ] Check that hover highlighting (nerve + root dots) doesn't conflict with "selected nerve" visual

---

## Sprint 3: Vignette Expansion (3–4 per station)
**Goal:** Expand from 17 to ~50 vignettes so each of the 15 stations has 3–4 varied presentations. This prevents pattern-matching on surface text and makes every session feel different.

### Pre-flight
- **Risk: clinical inaccuracy.** Every new vignette asserts medical facts. Each must be validated against a reference (First Aid, clinical neurology texts). Wrong vignettes teach wrong things.
- **Risk: vignettes becoming samey.** Vary: patient demographics, injury mechanisms, exam findings described (some mention reflexes, some don't), clinical setting (ER vs. clinic vs. post-surgical), and which "spared" finding is the key localizing clue.
- **Risk: hint quality varies.** Each hint must be genuinely helpful without giving away the answer. The current hints range from excellent to nearly useless. Set a standard: hints should point to the key differentiating feature without naming it.
- **Design decision: difficulty distribution.** Each station should have at least 1 easy, 1 medium, 1 hard vignette. Hard vignettes for high-yield stations should include subtle presentations that mimic other lesions.
- **Content principle: the localizing clue must change between vignettes for the same station.** If all 3 spiral groove vignettes depend on "triceps spared," you're still pattern matching — just on a different surface. One should lead with sensory, one with motor, one with mechanism.

### Checklist
- [ ] Audit existing 17 vignettes: tag each with which localizing clue it leads with
- [ ] Identify gaps: which stations have only 1 vignette, which clue angles are missing
- [ ] Write 30–35 new vignettes (target: ~50 total)
- [ ] Each vignette: clinical text, textbook summary, hint, teachingPoint, nerveReason, levelReason
- [ ] Validate every vignette against NERVES data (targetNerve and targetLesion must match)
- [ ] Run automated consistency check (station IDs, nerve IDs, no duplicates)
- [ ] Balance difficulty distribution across stations

### Mid-flight validation
- [ ] After writing each batch of 10, run the data consistency script
- [ ] Spot-check 5 vignettes against First Aid or equivalent reference
- [ ] Play through 10 random vignettes to check readability and difficulty feel

### Post-flight QA
- [ ] Full automated validation: all vignette IDs unique, all targetLesion/targetNerve valid
- [ ] Every station has 3+ vignettes
- [ ] Difficulty distribution: no station has all-easy or all-hard
- [ ] No two vignettes for the same station lead with the same localizing clue
- [ ] Hint quality pass: read each hint in isolation — is it helpful but not a giveaway?
- [ ] Play a full 17-question session (random draw from expanded pool) — do any feel repetitive or confusing?

---

## Sprint 4: Difficulty Ladder
**Goal:** Progressive difficulty scaling. First sessions have station labels always visible, later they hide. Eventually add time pressure and branch-level lesion combinations.

### Pre-flight
- **Risk: coupling difficulty to mastery.** The difficulty ladder should be driven by the player's mastery data (Sprint 1), not just session count. A player who hasn't played in 2 weeks shouldn't face max difficulty.
- **Risk: too many knobs.** Start with just two axes: label visibility (on/off) and vignette difficulty filter (easy → easy+medium → all). Time pressure and multi-lesion are later tiers, not Sprint 4.
- **Design decision: is difficulty per-session or adaptive within a session?** Per-session is simpler and more predictable. Set the tier at session start based on mastery profile.

### Checklist
- [ ] Define difficulty tiers: Tier 1 (labels on, easy vignettes), Tier 2 (labels on, all difficulties), Tier 3 (labels off, all difficulties)
- [ ] On session start, compute recommended tier from mastery data
- [ ] Allow player to override (select tier manually on start screen)
- [ ] Implement label visibility toggle in SubwayMap (labels hidden = station dots only, names appear on hover)
- [ ] Filter vignette pool by difficulty when building the queue
- [ ] Update StartScreen to show current tier and option to change

### Mid-flight validation
- [ ] Play a Tier 1 session: only easy vignettes, labels visible
- [ ] Play a Tier 3 session: all difficulties, labels hidden until hover
- [ ] Verify tier recommendation logic produces sensible results for various mastery profiles

### Post-flight QA
- [ ] Tier 1 → Tier 3 progression feels natural over 5+ sessions
- [ ] Labels-off mode is playable (stations are visually distinguishable without text)
- [ ] Vignette pool filtering doesn't create too-short sessions at Tier 1 with current content
- [ ] Manual tier override works correctly and persists for the session

---

## Sprint 5: Lower District
**Goal:** Add leg nerves (femoral, sciatic/common peroneal, tibial, obturator, lateral femoral cutaneous). New subway map section, new vignettes, new stations. Stress-test that the architecture actually generalizes.

### Pre-flight
- **Risk: the SVG doesn't scale.** The current viewBox is 1200x620 with 5 nerve lines. Adding 5+ more lines means either a much taller viewBox (scrolling?), a separate map (district tabs?), or a denser layout. Decide this BEFORE writing any nerve data.
- **Risk: UI can't accommodate two districts simultaneously.** The side panel and scoring need to work whether you're playing Upper, Lower, or mixed. This implies a district selector on the start screen.
- **Risk: the data model might need changes.** Current NERVES array has flat x/y coordinates. Lower district nerves need their own coordinate space. Either offset vertically or use a separate array.
- **Clinical risk: leg nerve anatomy is more complex.** Sciatic bifurcation, common vs. deep vs. superficial peroneal, tibial branches — more lesion sites per nerve. Need careful scope: start with the highest-yield stations.
- **Design decision: separate map or combined?** Separate (district tabs) is cleaner for now. Combined mega-map is a future upgrade.

### Checklist
- [ ] Research and document: which leg nerve lesion sites are Step 1 high-yield?
- [ ] Define LOWER_NERVES data: 4–5 nerves, 3–4 lesion sites each, same schema as NERVES
- [ ] Design SVG layout for Lower District map (separate viewBox, same visual language)
- [ ] Write 3–4 vignettes per station (apply Sprint 3 standards from the start)
- [ ] Add district selector to StartScreen: "Upper District" / "Lower District" / "Mixed"
- [ ] Refactor SubwayMap to accept a nerves array prop instead of using the global NERVES
- [ ] Update queue builder to pull from selected district's vignette pool
- [ ] Update mastery tracking to include lower district stations
- [ ] Run full validation suite on lower district data

### Mid-flight validation
- [ ] Play 5 questions from Lower District only — verify map, interactions, scoring all work
- [ ] Play a Mixed session — verify queue pulls from both districts
- [ ] Verify mastery map shows both districts correctly

### Post-flight QA
- [ ] All lower district vignette data passes automated consistency check
- [ ] Upper District functionality is completely unchanged (regression)
- [ ] Mixed mode creates a balanced queue (not all one district)
- [ ] Summary screen correctly separates stats by nerve across both districts
- [ ] SVG layout: no station overlaps, readable labels, clean line paths

---

## Sprint 6: Trap Cases
**Goal:** Add cases designed to trick — C8 radiculopathy mimicking ulnar neuropathy, posterior cord lesions mimicking radial, peroneal vs. L5. These target the exact misconceptions Step 1 exploits.

### Pre-flight
- **Risk: trap cases are confusing without scaffolding.** These should only appear at Tier 2+ difficulty (Sprint 4). Gate them behind mastery.
- **Risk: what does "correct" mean for a trap case?** If a trap case is "C8 radiculopathy mimicking ulnar," the correct answer is... a radiculopathy station that doesn't exist on the map yet. This means trap cases either need new station types (root-level lesions) or need to be framed as "this is NOT the station you think it is — pick the correct one." Need to design the interaction model carefully.
- **Design decision: do trap cases live on the same map?** For plexus-level and root-level lesions, probably need to add root stations to the hub. For the peroneal vs. L5 trap, the answer crosses districts. These are architecturally different from normal vignettes.

### Checklist
- [ ] Define trap case types: (a) mimics within same district, (b) root vs. peripheral, (c) cross-district
- [ ] For type (a): add vignettes that present ambiguously, correct answer is the less-obvious station
- [ ] For type (b): add root-level lesion stations to the hub (C5, C6, C7, C8, T1 become clickable)
- [ ] For type (c): requires Lower District (Sprint 5) to be complete
- [ ] Write 8–12 trap vignettes with especially detailed teachingPoints explaining the mimicry
- [ ] Gate trap cases behind Tier 2+ difficulty
- [ ] Update scoring: trap cases could award bonus points for correct answers (they're harder)

### Mid-flight validation
- [ ] Play 5 trap cases — verify the "trick" is fair (solvable with knowledge, not a gotcha)
- [ ] Verify root-level stations on the hub are clickable and visually clear
- [ ] Verify trap cases don't appear in Tier 1

### Post-flight QA
- [ ] Every trap case has a detailed explanation of why the obvious answer is wrong
- [ ] Root-level stations integrate visually with the hub without cluttering it
- [ ] Trap case frequency in a session is reasonable (not more than 20–25% of queue)
- [ ] Full regression: non-trap gameplay unchanged

---

## Sprint 7: Reverse Mode (Predict Findings from Lesion)
**Goal:** New game mode — you're given a station and must identify the expected clinical findings. Tests the same knowledge from the exam's most common angle.

### Pre-flight
- **Risk: UI is fundamentally different.** Instead of reading text and clicking a map, you're looking at a highlighted station and selecting findings from a list. This is a new component, not a modification of the existing flow.
- **Risk: answer options need careful design.** Multiple-choice with plausible distractors (findings from adjacent lesion levels on the same nerve). Can't just randomize — distractors must be systematically generated from the data layer.
- **Design decision: what exactly do you predict?** Start with: "Which motor deficit would you expect?" with 4–5 options (1 correct, rest from other levels of same nerve + one from a different nerve). Can expand to sensory and reflexes later.
- **Design decision: does reverse mode share the same map?** Yes — the station is highlighted on the map, reinforcing the spatial association. But the right panel is completely different (options list instead of vignette text).

### Checklist
- [ ] Create `ReverseCard` component: shows station highlighted on map, presents multiple-choice options
- [ ] Generate distractor options algorithmically from NERVES data (same nerve different level preferred)
- [ ] Add REVERSE_MODE phase and related reducer actions
- [ ] Add mode selector to StartScreen: "Identify Lesion" (current) / "Predict Findings" (new)
- [ ] Adapt scoring: 100 for correct, 0 for wrong (no partial — it's multiple choice)
- [ ] Adapt feedback: show the full motor/sensory/reflex profile for the station, highlight what differentiates it from the chosen wrong answer
- [ ] Integrate with mastery tracking (Sprint 1): reverse mode attempts count toward station mastery

### Mid-flight validation
- [ ] Play 10 reverse mode questions — are the distractors plausible but distinguishable?
- [ ] Verify distractor generation handles edge cases (stations with very few motor findings, pure sensory stations)
- [ ] Verify mode switch works cleanly (start screen → gameplay → summary → switch mode)

### Post-flight QA
- [ ] Distractors never include the correct answer twice
- [ ] Every station can generate at least 3 plausible distractors
- [ ] Reverse mode mastery data integrates correctly with the mastery map
- [ ] Summary screen correctly identifies which mode was played
- [ ] Full regression: standard mode unaffected

---

## Sprint 8: Spaced Repetition Scheduler
**Goal:** Replace random queue with interval-based scheduling. Stations you struggle with appear sooner; mastered ones reappear at increasing intervals. Requires Sprint 1 (persistence) and benefits from Sprint 3 (enough content to schedule across).

### Pre-flight
- **Risk: over-engineering the algorithm.** SM-2 is well-studied but complex. Start with a simplified 4-bucket system: new → 1 day → 3 days → 7 days → mastered. Each correct answer advances the bucket; each wrong answer resets to bucket 1.
- **Risk: session composition becomes stale.** If SRS only surfaces "due" items, you might never see stations you're good at. Include a small percentage (10–15%) of mastered stations for maintenance review.
- **Risk: not enough content for meaningful spacing.** With ~50 vignettes (Sprint 3) across 15+ stations, the pool is large enough. Without Sprint 3, SRS on 17 vignettes would feel repetitive.
- **Design decision: SRS at station level or vignette level?** Station level. The goal is to master lesion localization, not memorize specific vignettes. A random vignette is drawn for each due station.

### Checklist
- [ ] Create `scheduler.js` module: `getDueStations(history)`, `updateInterval(stationId, correct)`, `buildSRSQueue(dueStations, vignettePool)`
- [ ] Store interval data in localStorage alongside mastery data (Sprint 1 schema v2 — migration from v1)
- [ ] On session start, compute which stations are due
- [ ] Build queue: due stations first (random vignette per station), then maintenance reviews
- [ ] Show "X stations due" on StartScreen
- [ ] Update summary: show which stations were reviewed, which advanced/regressed
- [ ] Allow fallback to random queue (toggle on start screen) for variety

### Mid-flight validation
- [ ] Simulate 5 sessions: verify due dates advance correctly for mastered stations
- [ ] Verify wrong answers actually reset the interval
- [ ] Verify maintenance reviews appear at expected rate

### Post-flight QA
- [ ] Play 3 real sessions across 3 days — does the scheduling feel right?
- [ ] Schema migration from v1 to v2 works without data loss
- [ ] Random queue fallback still works
- [ ] SRS queue length is reasonable (not 50 stations all due at once on first real session)
- [ ] Edge case: brand new player (no history) gets a sensible first session

---

## Sprint 9: Mode A — Signal Tracer
**Goal:** Trace anatomy paths from a station back to its root. Given a lesion site, identify the nerve, cord, trunk, and root(s) it passes through. Requires Full Plexus Display or at minimum an understanding of the plexus pathway.

### Pre-flight
- **Risk: plexus anatomy is complex.** The brachial plexus has roots → trunks → divisions → cords → terminal nerves. This mode needs a simplified but accurate representation of that pathway.
- **Risk: scope creep into Full Plexus Display.** Signal Tracer needs a pathway model but doesn't necessarily need the full visual plexus. Could use a text/list-based tracing interaction instead of a visual one. Decide early.
- **Design decision: visual or textual?** Start textual: "This station is on the Radial nerve. Trace back: Posterior Cord → [pick trunk] → [pick root]." Visual can come later with full plexus display.

### Checklist
- [ ] Add plexus pathway data to each nerve: nerve → cord → trunk(s) → root(s)
- [ ] Create `SignalTracer` component: multi-step trace-back interaction
- [ ] Add mode to StartScreen selector
- [ ] Scoring: points per correct step in the pathway
- [ ] Feedback: show full pathway with color-coded correct/wrong steps
- [ ] Integrate with mastery tracking

### Mid-flight validation
- [ ] Play 5 Signal Tracer questions — does the interaction feel educational?
- [ ] Verify pathway data is anatomically correct
- [ ] Verify scoring across varying pathway lengths is fair

### Post-flight QA
- [ ] All 15 stations have correct pathways
- [ ] Mode switch works cleanly with other modes
- [ ] Mastery data integrates correctly
- [ ] Full regression on standard and reverse modes

---

## Sprint 10: Mode C — Power Grid Failure
**Goal:** Given a lesion, select all affected downstream structures. "If the posterior cord is damaged, which stations go dark?" Tests comprehensive anatomical knowledge.

### Pre-flight
- **Risk: multi-select interaction is new.** Current game is single-click. This mode needs checkboxes or multi-click with a "Submit" button. Different UI pattern entirely.
- **Risk: "affected" is ambiguous for partial lesions.** Define clearly: affected = any motor or sensory deficit at that station. Full loss not required.
- **Risk: overlapping damage patterns.** Some lesions affect stations on multiple nerves (cord-level). This is the point, but the data model needs cord→nerve→station mappings that don't exist yet.

### Checklist
- [ ] Add cord/trunk level lesion data (what structures are downstream of each)
- [ ] Create `PowerGrid` component: multi-select stations, submit button, visual "lights out" feedback
- [ ] Scoring: per-station (each correct selection/deselection scores, each miss penalizes)
- [ ] Feedback: animate affected stations going dark, show what was missed
- [ ] Integrate with mastery tracking

### Mid-flight validation
- [ ] Play 5 Power Grid questions — is multi-select intuitive?
- [ ] Verify downstream mappings are anatomically correct
- [ ] Verify scoring rewards precision (not just clicking everything)

### Post-flight QA
- [ ] All cord/trunk level lesions produce correct downstream patterns
- [ ] No ambiguous cases where "affected" is debatable
- [ ] Full regression on all other modes

---

## Sprint 11: Full Plexus Display
**Goal:** Upgrade the hub from a simple box to a visual representation of roots → trunks → divisions → cords → terminal nerves. Educational enhancement that makes Signal Tracer (Sprint 9) visual.

### Pre-flight
- **Risk: visual complexity.** The plexus is inherently a tangle. The SVG needs to be clean and readable, not an anatomy textbook diagram. Simplify: show the major pathways with clean lines, label the structures.
- **Risk: breaks existing map layout.** The hub currently occupies a small rectangle. A full plexus display needs more horizontal space, which pushes all station coordinates right. May need to rescale the entire viewBox.

### Checklist
- [ ] Design plexus SVG layout: roots (left) → trunks → divisions → cords → terminal nerve exits (right, connecting to existing lines)
- [ ] Make plexus structures hoverable with tooltips
- [ ] Integrate with Signal Tracer: plexus pathway highlights during trace-back
- [ ] Adjust station coordinates if hub width changes
- [ ] Ensure performance is acceptable (more SVG elements)

### Mid-flight validation
- [ ] Visual check: plexus is readable at 14" MacBook Pro resolution
- [ ] Hover states work on plexus structures
- [ ] Existing gameplay unaffected

### Post-flight QA
- [ ] Plexus anatomy is accurate
- [ ] All nerve lines still connect cleanly from plexus exits to their stations
- [ ] No performance degradation
- [ ] Full regression on all modes

---

## Sprint 12: Interleaving Engine
**Goal:** Smarter queue composition. Never same nerve twice in a row, balance across nerves within a session, interleave difficulties and modes if playing mixed.

### Pre-flight
- **Risk: over-constraining the queue.** With SRS determining which stations are due, adding interleaving constraints might create unsolvable queue compositions. SRS takes priority; interleaving is best-effort.
- **Existing state:** Anti-repetition (no same nerve back-to-back) already exists. This sprint is about the sliding window and cross-nerve balancing.

### Checklist
- [ ] Upgrade `shuffleWithConstraints` to use a sliding window (no nerve appears more than twice in any 5-question window)
- [ ] Balance nerve representation: if 5 nerves have due stations, don't front-load one nerve
- [ ] Interleave difficulties if mixed (don't cluster all hard questions together)
- [ ] Works with SRS queue (Sprint 8) and random queue

### Mid-flight validation
- [ ] Generate 20 queues, inspect distribution — no nerve clusters
- [ ] Verify SRS due-date ordering is respected within interleaving constraints

### Post-flight QA
- [ ] Statistical test: across 100 generated queues, nerve distribution variance is low
- [ ] No edge case where interleaving makes queue generation fail

---

## Sprint 13: Session Caps + Polish
**Goal:** 25-minute session timer, forced break suggestion. Plus accumulated polish: keyboard shortcuts, button hover states, fixed Next button position.

### Checklist
- [ ] Session timer: subtle countdown in header, warning at 5 min remaining
- [ ] At 25 min: finish current question, then show break screen with session summary
- [ ] Keyboard shortcuts: Enter=Next, H=Hint, 1–5=select nerve (in two-step mode)
- [ ] CSS hover states on all buttons (requires moving from inline styles to CSS or CSS-in-JS)
- [ ] Fixed-position Next button (bottom of right panel, always same spot)
- [ ] Remove static "Click a station" instruction after first question

---

## Sprint 14: Stroke District
**Goal:** Entirely new domain — Circle of Willis, UMN vs. LMN signs. Separate map, separate vignettes, separate mastery track. Essentially a new game built on the same engine.

*Deferred — detailed planning when Sprints 1–13 are complete.*

---

## Sprint 15+: Polish & Cosmetic
- **Adaptive UI density** — UI simplifies as user improves
- **Sound design** — Click sounds, streak milestones, ambient train hum
- **Avatar companion** — Lottie-animated metro dispatcher

*These are low-priority enhancements that don't affect learning outcomes.*
