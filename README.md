# NeuroMetro 🚇

**A subway-map USMLE study game for peripheral neuropathy localization.**

NeuroMetro turns one of the most spatially confusing topics on Step 1 & Step 2 CK — peripheral nerve localization — into an interactive transit map. Each nerve is a line. Each clinical station (muscle group, reflex, sensation) is a stop. You read vignettes, localize the lesion, and the map lights up.

🔗 **[Play online →](https://neurometro.vercel.app)**

---

## What it does

- **Interactive subway map** of upper-limb (C5–T1) and lower-limb (L2–S2) peripheral nerves, color-coded as metro lines
- **Vignette-based quizzes** — clinical scenarios with distractor-rich multiple choice
- **Four game modes**: Standard, Reverse (give the nerve, find the deficit), Power Grid (muscle-testing), Roots (dermatome/myotome)
- **Three difficulty tiers**: Learning (no traps), Standard, Challenge (classic USMLE traps)
- **High-yield filter** — focuses only on the highest-frequency boards items
- **Drill mode** — retakes only the questions you've missed
- **Spaced repetition engine** — sessions weight harder questions more heavily over time
- **Study modules** — guided tours that teach the anatomy, patterns, and traps for each nerve *before* you play
- **Mobile-friendly** — fully responsive layout, scrollable map on small screens

---

## Study modules

The **📖 Study** section contains 13 guided modules:

**Framework tours** (start here if you're new):
- *How to Read the Map* — orientation to the subway metaphor
- *The Localization Game* — proximal vs. distal lesion logic
- *Reading Deficits* — motor, sensory, reflex patterns

**Nerve tours** (upper district — C5–T1):
- Radial · Median · Ulnar · Axillary · Musculocutaneous

**Nerve tours** (lower district — L2–S2):
- Femoral · Obturator · Sciatic · Common Peroneal · Tibial

Each tour includes:
- Anatomy narrative (written for medical students, not Wikipedia)
- Scroll-synced subway map that highlights as you read
- Inline quick-checks (mini MCQ) to confirm understanding
- A **Pattern** card (the signature finding)
- A **Trap** card (the classic boards trick)
- A **▶ Play This Nerve** button to drill that nerve immediately after studying

---

## Tech stack

| Layer | Choice |
|---|---|
| UI framework | React 18 |
| Build tool | Vite 5 |
| Styling | Inline styles (zero CSS files) |
| State management | `useReducer` + `useSyncExternalStore` |
| Persistence | `localStorage` (spaced-repetition state) |
| Testing | Vitest (202 tests) |
| Deployment | Vercel |

No backend. No database. Runs entirely in the browser.

---

## Project structure

```
src/
├── neurometro.jsx          # Root component, routing between screens
├── theme.js                # Design tokens (colors, fonts)
├── main.jsx                # Vite entry point
│
├── engine/
│   ├── reducer.js          # Game state machine (useReducer actions)
│   ├── queue.js            # Question queue builder (tier/district/mode logic)
│   ├── spaced.js           # Spaced-repetition weight calculator
│   └── storage.js          # localStorage persistence layer
│
├── data/
│   ├── nerves.js           # Upper-limb nerve definitions (lines + stations)
│   ├── lowerNerves.js      # Lower-limb nerve definitions
│   ├── plexusNerves.js     # Brachial plexus trunk/cord layout
│   ├── vignettes.js        # Upper-limb clinical vignettes
│   ├── lowerVignettes.js   # Lower-limb vignettes
│   ├── altVignettes.js     # Alternate vignettes (district-tagged)
│   ├── trapVignettes.js    # Challenge-tier trap questions
│   ├── reverseVignettes.js # Reverse-mode vignettes
│   ├── powerGridVignettes.js # Power Grid mode vignettes
│   ├── glossary.js         # Anatomical glossary entries
│   └── studyModules.js     # Study tour content (13 modules)
│
├── components/
│   ├── Header.jsx          # Top bar with badges (district, tier, mode)
│   ├── StartScreen.jsx     # Landing page with animated MetroSketch SVG
│   ├── VignetteCard.jsx    # Question card (standard mode)
│   ├── ReverseCard.jsx     # Reverse-mode card
│   ├── PowerGridCard.jsx   # Power Grid card
│   ├── FeedbackPanel.jsx   # Post-answer reveal with map highlight
│   ├── SubwayMap.jsx       # The SVG subway map (game + tour mode)
│   ├── SessionHUD.jsx      # Score / streak / timer display
│   ├── TimerBar.jsx        # Animated countdown bar
│   ├── BrowsePanel.jsx     # Anatomy browser panel
│   ├── GlossaryText.jsx    # Inline glossary renderer
│   ├── SummaryScreen.jsx   # End-of-session results
│   ├── StatsScreen.jsx     # Lifetime stats and mastery heatmap
│   ├── TourScreen.jsx      # Study module list + module reader
│   └── RootsSelector.jsx   # Roots-mode nerve root selector
│
└── __tests__/
    └── engine.test.js      # 202 unit tests for game engine
```

---

## Running locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run tests
npm test

# Production build
npm run build
```

Requires Node 18+.

---

## Game mechanics

### Districts
- **Upper** — brachial plexus nerves (C5–T1): radial, median, ulnar, axillary, musculocutaneous
- **Lower** — lumbosacral nerves (L2–S2): femoral, obturator, sciatic, common peroneal, tibial
- **Mixed** — both districts in one session
- **Plexus** — brachial plexus trunks and cords (Erb's, Klumpke's, etc.)

### Tiers
| Tier | Name | What changes |
|---|---|---|
| 1 | Learning | No trap questions; forgiving distractors |
| 2 | Standard | Full distractor pool; representative traps |
| 3 | Challenge | Classic USMLE traps emphasized; tight distractors |

### Spaced repetition
After each session, the engine records per-question performance. Questions answered incorrectly are weighted more heavily in future queue builds. The weight decays back to baseline over ~7 days of correct answers, following a simplified SM-2–style algorithm.

### Mastery rings
Each station on the subway map shows a thin arc representing your historical accuracy for that nerve. A full ring = ≥80% correct on recent attempts. These persist across sessions via localStorage.

---

## Content scope

The current vignette set covers:

**Upper limb** — wrist drop (radial), Saturday night palsy, posterior interosseous nerve, ape hand (median), carpal tunnel syndrome, anterior interosseous nerve, Froment's sign (ulnar), cubital tunnel, axillary nerve (deltoid), musculocutaneous nerve (biceps)

**Lower limb** — femoral nerve (quadriceps, saphenous), obturator nerve (adductors), sciatic nerve trunk, common peroneal (foot drop, steppage gait), superficial/deep peroneal, tibial nerve (plantar), sural nerve

**Plexus** — Erb's palsy, Klumpke's palsy, upper/middle/lower trunk lesions, lateral/medial/posterior cord lesions

Each nerve has: standard vignettes, alternate presentations, reverse-mode cards, Power Grid cards, and (for Challenge tier) classic board traps.

---

## Roadmap ideas

- [ ] Cranial nerve district
- [ ] Autonomic nervous system module
- [ ] Two-player challenge mode
- [ ] Image-based vignettes (NCS/EMG traces, MRI)
- [ ] Export session summary as PDF
- [ ] Spaced-repetition review reminders (push notifications)

---

## License

MIT — free to use, fork, and build on. Attribution appreciated.

---

*Built for medical students grinding Step 1 and Step 2 CK. If you find a factual error or want to contribute vignettes, open an issue.*
