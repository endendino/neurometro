import { useState, useReducer, useEffect, useCallback, useMemo, useRef } from "react";

// ============================================================
// SECTION 1: CLINICAL DATA LAYER
// All nerve anatomy, lesion levels, and vignettes.
// This is the medical backbone — accuracy here = accuracy everywhere.
// ============================================================

const NERVES = [
  {
    id: 'radial', name: 'Radial', color: '#FF4D4D',
    roots: 'C5–C8', cord: 'Posterior', y: 310,
    lesions: [
      {
        id: 'rad_axilla', name: 'Axilla', x: 260, highYield: false, radius: 8,
        lost: { motor: ['Triceps', 'Wrist extensors', 'Finger extensors', 'Brachioradialis'], sensory: ['Posterior arm', 'Dorsal hand', 'First webspace'] },
        spared: { motor: ['Deltoid', 'Biceps', 'All flexors'], sensory: ['Palm', 'Ventral fingers'] },
        reflexes: 'Triceps ↓, Brachioradialis ↓',
      },
      {
        id: 'rad_spiral', name: 'Spiral Groove', x: 470, highYield: true, radius: 13,
        lost: { motor: ['Wrist extensors', 'Finger extensors', 'Brachioradialis'], sensory: ['Dorsal hand', 'First webspace'] },
        spared: { motor: ['Triceps ✓ (key!)', 'Deltoid', 'Biceps'], sensory: ['Posterior arm', 'Palm'] },
        reflexes: 'Triceps normal, Brachioradialis ↓',
      },
      {
        id: 'rad_pin', name: 'PIN (Radial Tunnel)', x: 700, highYield: true, radius: 11,
        lost: { motor: ['Finger extensors (ED)', 'Thumb extensors (EPL/EPB)'], sensory: [] },
        spared: { motor: ['Triceps', 'Brachioradialis', 'ECRL (partial wrist ext)'], sensory: ['All intact — pure motor nerve'] },
        reflexes: 'All normal',
      },
      {
        id: 'rad_wrist', name: 'Wrist (Superficial)', x: 940, highYield: false, radius: 7,
        lost: { motor: [], sensory: ['Dorsal hand', 'First webspace', 'Dorsal thumb/index/middle'] },
        spared: { motor: ['All motor intact'], sensory: ['Palm', 'Ventral fingers'] },
        reflexes: 'All normal',
      },
    ],
  },
  {
    id: 'median', name: 'Median', color: '#00FF88',
    roots: 'C6–T1', cord: 'Lateral + Medial', y: 430,
    lesions: [
      {
        id: 'med_proximal', name: 'Proximal Arm', x: 260, highYield: false, radius: 8,
        lost: { motor: ['Pronators', 'FCR', 'FDS', 'FDP (index/middle)', 'FPL', 'Thenar muscles', 'Lumbricals 1–2'], sensory: ['Lateral palm', 'Palmar thumb/index/middle', 'Lateral ring finger'] },
        spared: { motor: ['Biceps', 'Triceps', 'All extensors', 'Ulnar intrinsics'], sensory: ['Medial hand', 'Dorsal hand'] },
        reflexes: 'None specific',
      },
      {
        id: 'med_pronator', name: 'Pronator Teres', x: 430, highYield: false, radius: 8,
        lost: { motor: ['Pronator teres (partial)', 'FCR', 'FDS', 'AIN muscles'], sensory: ['Variable — often minimal'] },
        spared: { motor: ['Biceps', 'Extensors', 'Ulnar muscles'], sensory: ['Usually preserved'] },
        reflexes: 'None specific',
      },
      {
        id: 'med_ain', name: 'AIN', x: 610, highYield: true, radius: 12,
        lost: { motor: ['FPL (thumb IP flexion)', 'FDP index/middle (DIP flexion)', 'Pronator quadratus'], sensory: [] },
        spared: { motor: ['All other median muscles', 'Thenar', 'Wrist flexion'], sensory: ['ALL sensation intact — pure motor'] },
        reflexes: 'All normal',
      },
      {
        id: 'med_carpal', name: 'Carpal Tunnel', x: 830, highYield: true, radius: 14,
        lost: { motor: ['APB (thumb abduction)', 'Opponens pollicis', 'FPB lateral head', 'Lumbricals 1–2'], sensory: ['Palmar thumb', 'Index', 'Middle', 'Lateral ring finger'] },
        spared: { motor: ['All forearm muscles', 'FDP', 'FDS', 'Pronators', 'Adductor pollicis (ulnar)'], sensory: ['Medial hand', 'Dorsal hand', 'Thenar eminence skin (palmar cutaneous)'] },
        reflexes: 'All normal',
      },
    ],
  },
  {
    id: 'ulnar', name: 'Ulnar', color: '#CF6EFF',
    roots: 'C8–T1', cord: 'Medial', y: 550,
    lesions: [
      {
        id: 'uln_axilla', name: 'Axilla', x: 280, highYield: false, radius: 8,
        lost: { motor: ['FCU', 'FDP (ring/little)', 'All interossei', 'Hypothenar', 'Adductor pollicis', 'Lumbricals 3–4'], sensory: ['Medial 1.5 digits (palm + dorsum)', 'Medial palm'] },
        spared: { motor: ['All median muscles', 'All radial muscles'], sensory: ['Lateral hand'] },
        reflexes: 'None specific',
      },
      {
        id: 'uln_cubital', name: 'Cubital Tunnel', x: 510, highYield: true, radius: 14,
        lost: { motor: ['FCU (weak)', 'FDP ring/little (partial)', 'All interossei', 'Hypothenar', 'Adductor pollicis', 'Lumbricals 3–4'], sensory: ['Medial 1.5 digits', 'Medial palm'] },
        spared: { motor: ['FDS (median)', 'All radial muscles'], sensory: ['Lateral hand', 'Dorsal hand (variable)'] },
        reflexes: 'None specific',
      },
      {
        id: 'uln_guyon', name: "Guyon's Canal", x: 780, highYield: false, radius: 9,
        lost: { motor: ['Interossei', 'Adductor pollicis', 'Hypothenar', 'Lumbricals 3–4'], sensory: [] },
        spared: { motor: ['FCU ✓ (proximal)', 'FDP ✓ (proximal)'], sensory: ['Dorsal medial hand ✓ (branches before wrist)', 'All other'] },
        reflexes: 'None',
      },
    ],
  },
  {
    id: 'axillary', name: 'Axillary', color: '#00E5CC',
    roots: 'C5–C6', cord: 'Posterior', y: 140,
    lesions: [
      {
        id: 'ax_quad', name: 'Quadrangular Space', x: 370, highYield: true, radius: 13,
        lost: { motor: ['Deltoid (all heads)', 'Teres minor'], sensory: ['Lateral shoulder patch (regimental badge)'] },
        spared: { motor: ['Supraspinatus', 'Infraspinatus', 'All arm muscles'], sensory: ['Rest of arm and hand'] },
        reflexes: 'None specific',
      },
      {
        id: 'ax_distal', name: 'Distal Branch', x: 580, highYield: false, radius: 7,
        lost: { motor: ['Deltoid (partial)', 'Teres minor'], sensory: ['Lateral shoulder patch'] },
        spared: { motor: ['Same as proximal'], sensory: ['Rest of arm'] },
        reflexes: 'None',
      },
    ],
  },
  {
    id: 'musculocutaneous', name: 'Musculocutaneous', color: '#FFD700',
    roots: 'C5–C7', cord: 'Lateral', y: 220,
    lesions: [
      {
        id: 'mc_proximal', name: 'Proximal', x: 350, highYield: true, radius: 12,
        lost: { motor: ['Coracobrachialis', 'Biceps', 'Brachialis'], sensory: ['Lateral forearm'] },
        spared: { motor: ['Triceps', 'All hand muscles', 'Wrist extensors/flexors'], sensory: ['Hand', 'Medial forearm'] },
        reflexes: 'Biceps reflex lost',
      },
      {
        id: 'mc_distal', name: 'Distal (Sensory)', x: 620, highYield: false, radius: 7,
        lost: { motor: [], sensory: ['Lateral forearm (lateral antebrachial cutaneous)'] },
        spared: { motor: ['All motor intact — nerve is purely sensory here'], sensory: ['Hand', 'Medial forearm'] },
        reflexes: 'All normal',
      },
    ],
  },
];

// Build lookup maps for fast access
const NERVE_MAP = {};
const LESION_MAP = {};
const STATION_TO_NERVE = {};
NERVES.forEach(nerve => {
  NERVE_MAP[nerve.id] = nerve;
  nerve.lesions.forEach(lesion => {
    LESION_MAP[lesion.id] = { ...lesion, nerveId: nerve.id, nerveName: nerve.name, nerveColor: nerve.color };
    STATION_TO_NERVE[lesion.id] = nerve.id;
  });
});

// ============================================================
// VIGNETTES — 18 clinical scenarios for the Upper District
// Each has a clinical presentation and a textbook summary.
// ============================================================

const VIGNETTES = [
  // === RADIAL (5) ===
  {
    id: 'r1', targetNerve: 'radial', targetLesion: 'rad_spiral',
    difficulty: 'easy', highYield: true,
    clinical: "A 45-year-old man fell off a ladder and landed on his right upper arm. He cannot extend his wrist or fingers. Elbow extension is intact against resistance. Examination reveals numbness over the dorsal hand and first webspace.",
    textbook: "Wrist drop with preserved triceps",
    teachingPoint: "Spiral groove — triceps spared because its branch exits proximal to the groove. This is the classic wrist drop presentation.",
    nerveReason: "Wrist drop (can't extend wrist/fingers) = radial nerve. The radial nerve innervates all wrist and finger extensors.",
    levelReason: "Triceps is working → lesion is DISTAL to where triceps branches off (in the axilla). The spiral groove at mid-humerus is the most common radial nerve injury site.",
  },
  {
    id: 'r2', targetNerve: 'radial', targetLesion: 'rad_spiral',
    difficulty: 'easy', highYield: true,
    clinical: "A 28-year-old man wakes up after falling asleep with his arm draped over a park bench. He cannot extend his wrist or fingers. Elbow extension is normal. The dorsal hand is numb.",
    textbook: "Saturday night palsy",
    teachingPoint: "Same mechanism as fracture — compression at the spiral groove. Triceps spared confirms the level.",
    nerveReason: "Wrist drop with dorsal hand numbness = radial nerve. Compression against the humerus at the spiral groove is the classic 'Saturday night palsy.'",
    levelReason: "Intact triceps = spiral groove, not axilla. The arm-over-bench position directly compresses the radial nerve against the humeral shaft.",
  },
  {
    id: 'r3', targetNerve: 'radial', targetLesion: 'rad_axilla',
    difficulty: 'medium', highYield: false,
    clinical: "A 22-year-old student has been using axillary crutches for 2 weeks. She now cannot extend her elbow, wrist, or fingers on the right. The posterior arm and dorsal hand are numb.",
    textbook: "Crutch palsy — complete radial palsy including triceps",
    teachingPoint: "Crutch palsy compresses the radial nerve in the axilla, BEFORE triceps branches off. Triceps lost = axillary level.",
    nerveReason: "Wrist drop + elbow extension loss = radial nerve. The crutch compresses the nerve in the axilla.",
    levelReason: "Triceps is LOST here. That's the key: the triceps branch exits in the axilla, proximal to the spiral groove. If triceps is gone, the lesion must be at or above the axilla.",
  },
  {
    id: 'r4', targetNerve: 'radial', targetLesion: 'rad_pin',
    difficulty: 'hard', highYield: true,
    clinical: "A 35-year-old man developed forearm pain after repetitive screwdriver use. He has difficulty extending his fingers and thumb at the MCP joints but can extend his wrist. Sensation is completely normal throughout the hand.",
    textbook: "Finger drop without wrist drop, no sensory loss — posterior interosseous nerve",
    teachingPoint: "PIN is the deep motor branch of the radial nerve. No sensory loss + preserved wrist extension (ECRL branches before PIN) = PIN lesion, not spiral groove.",
    nerveReason: "Finger extension loss with intact wrist extension = radial nerve territory, specifically the posterior interosseous nerve (PIN) branch.",
    levelReason: "Wrist extension is PRESERVED (ECRL branches proximal to PIN). Sensation is NORMAL (superficial radial branch is intact). This localization to the PIN is the key distinction from spiral groove.",
  },
  {
    id: 'r5', targetNerve: 'radial', targetLesion: 'rad_wrist',
    difficulty: 'hard', highYield: false,
    clinical: "A patient presents after a laceration to the dorsum of the wrist. She has numbness over the dorsal thumb, index finger, and first webspace. Wrist extension, finger extension, and grip strength are all completely normal.",
    textbook: "Superficial radial nerve — pure sensory loss over dorsal hand",
    teachingPoint: "The superficial radial nerve is purely sensory at the wrist. All motor is intact because the motor branches (PIN) are proximal.",
    nerveReason: "Dorsal hand and first webspace numbness with normal motor = radial nerve sensory territory. The first webspace is the classic radial sensory landmark.",
    levelReason: "ALL motor is intact → the lesion is distal to all motor branches. The superficial radial nerve at the wrist is purely sensory.",
  },

  // === MEDIAN (4) ===
  {
    id: 'm1', targetNerve: 'median', targetLesion: 'med_carpal',
    difficulty: 'easy', highYield: true,
    clinical: "A 55-year-old woman complains of nighttime tingling and numbness in her thumb, index, and middle fingers that wakes her up. She has difficulty opening jars. Examination shows weakness of thumb abduction and opposition with decreased sensation over the lateral palm.",
    textbook: "Carpal tunnel syndrome — thenar weakness with lateral palm numbness",
    teachingPoint: "Most common peripheral neuropathy. Nighttime symptoms + thenar weakness + lateral 3.5 digit numbness = carpal tunnel until proven otherwise.",
    nerveReason: "Numbness in thumb/index/middle (lateral 3.5 digits) + thenar weakness = median nerve. This is the classic sensory distribution.",
    levelReason: "Forearm muscles are ALL intact (grip, pronation, wrist flexion fine). Only thenar muscles + hand sensation affected = the lesion is at the wrist, in the carpal tunnel.",
  },
  {
    id: 'm2', targetNerve: 'median', targetLesion: 'med_ain',
    difficulty: 'hard', highYield: true,
    clinical: "A 30-year-old man had a viral illness last week. He now cannot make an 'OK' sign — his thumb IP joint and index finger DIP joint won't flex. All sensation is completely normal. Wrist flexion and pronation are intact.",
    textbook: "AIN palsy — loss of OK sign, no sensory deficit",
    teachingPoint: "AIN is a PURE MOTOR branch of the median nerve. No sensory loss despite being a median branch. Viral prodrome is a classic trigger.",
    nerveReason: "Loss of thumb IP flexion (FPL) and index DIP flexion (FDP) = median nerve territory, specifically the anterior interosseous nerve branch.",
    levelReason: "ALL sensation is normal — this rules out carpal tunnel and proximal median. The AIN is a pure motor nerve. Normal thenar function rules out carpal tunnel. Normal wrist flexion rules out proximal median.",
  },
  {
    id: 'm3', targetNerve: 'median', targetLesion: 'med_proximal',
    difficulty: 'medium', highYield: false,
    clinical: "A 7-year-old child fell from monkey bars onto an outstretched hand, sustaining a supracondylar humerus fracture. She cannot flex her wrist, cannot oppose her thumb, and has numbness over the lateral palm and ventral thumb.",
    textbook: "Complete median nerve palsy — supracondylar fracture",
    teachingPoint: "Supracondylar fractures in children commonly injure the median nerve (or AIN). Here the COMPLETE median is affected: all motor + sensory.",
    nerveReason: "Loss of wrist flexion + thumb opposition + lateral palm numbness = median nerve. The combination of forearm and hand deficits points to proximal injury.",
    levelReason: "BOTH forearm muscles (wrist flexion, pronation) AND hand muscles (thenar) are affected, plus full sensory loss. This means the lesion is PROXIMAL — above the forearm branches. Carpal tunnel would spare forearm muscles.",
  },
  {
    id: 'm4', targetNerve: 'median', targetLesion: 'med_pronator',
    difficulty: 'hard', highYield: false,
    clinical: "A 40-year-old mechanic complains of gradual forearm aching with repetitive pronation. He has weakness of pronation and finger flexion. There is mild tingling in the thumb and index finger that worsens with forearm activity.",
    textbook: "Pronator teres syndrome — median entrapment at elbow",
    teachingPoint: "Pronator teres syndrome mimics carpal tunnel but with forearm pain and pronation weakness. Activity-related symptoms + forearm tenderness = elbow-level entrapment.",
    nerveReason: "Pronation weakness + finger flexion weakness + thumb/index tingling = median nerve. The forearm pain and activity relationship point to entrapment.",
    levelReason: "Pronation weakness means the lesion is AT or ABOVE the pronator teres. Carpal tunnel wouldn't cause forearm weakness. The occupational history and forearm pain localize it to the pronator teres.",
  },

  // === ULNAR (4) ===
  {
    id: 'u1', targetNerve: 'ulnar', targetLesion: 'uln_cubital',
    difficulty: 'easy', highYield: true,
    clinical: "A 50-year-old office worker complains of numbness in her ring and little fingers that worsens when leaning on her elbow. She has difficulty spreading her fingers and a subtle claw-like posture of the ring and little fingers.",
    textbook: "Cubital tunnel — claw hand with medial finger numbness",
    teachingPoint: "Most common ulnar neuropathy site. Elbow flexion/pressure worsens symptoms. Claw hand = interossei weakness (MCP hyperextension).",
    nerveReason: "Medial 1.5 digit numbness + intrinsic hand weakness (can't spread fingers) + claw hand = ulnar nerve.",
    levelReason: "Symptoms worsen with elbow flexion/pressure → cubital tunnel (behind medial epicondyle). FCU weakness and the elbow relationship confirm the level.",
  },
  {
    id: 'u2', targetNerve: 'ulnar', targetLesion: 'uln_guyon',
    difficulty: 'hard', highYield: false,
    clinical: "A 35-year-old avid cyclist presents with hand weakness after a long bike tour. He cannot spread his fingers or adduct his thumb. Sensation is completely normal throughout, including the dorsal medial hand. He can flex his ring and little finger DIP joints normally.",
    textbook: "Guyon's canal — deep branch motor-only ulnar neuropathy",
    teachingPoint: "No sensory loss + preserved dorsal sensation + preserved FCU/FDP = deep motor branch at Guyon's canal. Cycling is the classic mechanism (handlebar pressure).",
    nerveReason: "Can't spread fingers (interossei) + can't adduct thumb = ulnar nerve motor territory.",
    levelReason: "Sensation is COMPLETELY NORMAL — including dorsal medial hand. This rules out cubital tunnel (which causes sensory loss). The dorsal cutaneous branch exits BEFORE Guyon's canal, so dorsal sensation is spared. Motor-only deficit = deep branch at Guyon's.",
  },
  {
    id: 'u3', targetNerve: 'ulnar', targetLesion: 'uln_axilla',
    difficulty: 'medium', highYield: false,
    clinical: "A 65-year-old man sustained a shoulder injury. He now has weakness of finger spreading, thumb adduction, and wrist adduction. The medial 1.5 fingers are numb on both palmar and dorsal surfaces. Forearm finger flexion is also weak.",
    textbook: "Complete ulnar palsy — proximal lesion",
    teachingPoint: "Complete ulnar loss: FCU + FDP (ring/little) + ALL intrinsics + full sensory. When FDP and FCU are affected, the lesion is proximal.",
    nerveReason: "Interossei weakness + medial finger numbness + wrist adduction weakness = ulnar nerve.",
    levelReason: "BOTH forearm muscles (FCU, FDP ring/little) AND hand intrinsics are affected. This means the lesion is PROXIMAL — above the cubital tunnel branches. At the cubital tunnel, FCU may be affected, but a truly proximal lesion gets everything.",
  },
  {
    id: 'u4', targetNerve: 'ulnar', targetLesion: 'uln_cubital',
    difficulty: 'medium', highYield: true,
    clinical: "A 60-year-old man broke his elbow as a child. Over the past year, he has developed progressive claw hand deformity and numbness in his little finger. Examination reveals intrinsic hand muscle atrophy and weakened grip.",
    textbook: "Tardy ulnar palsy — delayed cubital tunnel syndrome from remote trauma",
    teachingPoint: "Tardy ulnar palsy: childhood elbow fracture → osteophytes/scarring → progressive ulnar compression at cubital tunnel decades later.",
    nerveReason: "Progressive claw hand + little finger numbness + intrinsic atrophy = ulnar nerve.",
    levelReason: "History of childhood elbow fracture + progressive course = chronic compression at the cubital tunnel from post-traumatic changes. The elbow is the key anatomical landmark.",
  },

  // === AXILLARY (2) ===
  {
    id: 'a1', targetNerve: 'axillary', targetLesion: 'ax_quad',
    difficulty: 'easy', highYield: true,
    clinical: "A 20-year-old rugby player had an anterior shoulder dislocation during a tackle. After reduction, he cannot abduct his arm past 15 degrees. His shoulder appears flattened. There is a patch of numbness over the lateral deltoid region.",
    textbook: "Axillary nerve palsy — deltoid weakness with regimental badge sensory loss",
    teachingPoint: "Anterior shoulder dislocation is THE classic cause. Flattened shoulder (deltoid atrophy) + regimental badge numbness = axillary nerve at the quadrangular space.",
    nerveReason: "Can't abduct arm (deltoid) + lateral shoulder numbness (regimental badge area) = axillary nerve. The shoulder dislocation stretches the nerve as it passes through the quadrangular space.",
    levelReason: "The quadrangular space is where the axillary nerve is most vulnerable — bounded by teres major/minor and the humeral neck. Dislocations and surgical neck fractures injure it here.",
  },
  {
    id: 'a2', targetNerve: 'axillary', targetLesion: 'ax_quad',
    difficulty: 'easy', highYield: true,
    clinical: "A 75-year-old woman fell and fractured the surgical neck of her humerus. She has weakness of shoulder abduction and external rotation. There is decreased sensation over a small patch on the lateral shoulder.",
    textbook: "Axillary nerve injury from surgical neck fracture",
    teachingPoint: "Surgical neck fractures risk the axillary nerve because it wraps around the surgical neck. Same nerve, different mechanism than dislocation.",
    nerveReason: "Shoulder abduction weakness (deltoid) + external rotation weakness (teres minor) + lateral shoulder numbness = axillary nerve.",
    levelReason: "The axillary nerve wraps around the surgical neck of the humerus after exiting the quadrangular space. Fractures at this level directly injure it.",
  },

  // === MUSCULOCUTANEOUS (2) ===
  {
    id: 'mc1', targetNerve: 'musculocutaneous', targetLesion: 'mc_proximal',
    difficulty: 'easy', highYield: true,
    clinical: "A newborn delivered after shoulder dystocia has a limp right arm. The arm hangs with the shoulder adducted and internally rotated. Elbow flexion is absent and the biceps reflex is lost. There is decreased sensation over the lateral forearm.",
    textbook: "Erb's palsy — upper trunk (C5–C6) injury affecting musculocutaneous nerve",
    teachingPoint: "Erb's palsy (C5–C6 root avulsion) affects musculocutaneous prominently: biceps paralysis + lost biceps reflex + lateral forearm numbness.",
    nerveReason: "Can't flex elbow (biceps/brachialis) + lost biceps reflex + lateral forearm numbness = musculocutaneous nerve.",
    levelReason: "All three muscles (coracobrachialis, biceps, brachialis) are affected plus the sensory component → proximal lesion, before any branches are given off.",
  },
  {
    id: 'mc2', targetNerve: 'musculocutaneous', targetLesion: 'mc_distal',
    difficulty: 'hard', highYield: false,
    clinical: "A patient had a deep laceration to the lateral aspect of the distal arm. Elbow flexion strength is normal and the biceps reflex is intact. However, there is numbness over the entire lateral forearm.",
    textbook: "Lateral antebrachial cutaneous nerve — pure sensory musculocutaneous branch",
    teachingPoint: "The musculocutaneous nerve becomes the lateral antebrachial cutaneous nerve (purely sensory) after passing through the forearm muscles. A distal lesion = sensory only.",
    nerveReason: "Lateral forearm numbness with intact elbow flexion = musculocutaneous territory. The lateral forearm is supplied by the lateral antebrachial cutaneous nerve.",
    levelReason: "Motor is completely intact (biceps, brachialis, reflex all normal) → the lesion is DISTAL to all motor branches. At this level, the nerve is purely sensory (lateral antebrachial cutaneous).",
  },
];

// ============================================================
// SECTION 2: GAME ENGINE
// State machine, scoring, queue, feedback timing
// ============================================================

const PHASES = { START: 'start', PLAYING: 'playing', FEEDBACK: 'feedback', SUMMARY: 'summary' };

function shuffleWithConstraints(vignettes) {
  const indices = vignettes.map((_, i) => i);
  // Fisher-Yates shuffle
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  // Anti-repetition: no same nerve twice in a row
  for (let i = 1; i < indices.length; i++) {
    if (vignettes[indices[i]].targetNerve === vignettes[indices[i - 1]].targetNerve) {
      for (let j = i + 1; j < indices.length; j++) {
        if (vignettes[indices[j]].targetNerve !== vignettes[indices[i - 1]].targetNerve) {
          [indices[i], indices[j]] = [indices[j], indices[i]];
          break;
        }
      }
    }
  }
  return indices;
}

function calculateScore(selectedStation, vignette) {
  const selectedNerve = STATION_TO_NERVE[selectedStation];
  if (selectedNerve === vignette.targetNerve && selectedStation === vignette.targetLesion) return 100;
  if (selectedNerve === vignette.targetNerve) return 60;
  return 0;
}

function getFeedbackDelay(wrongCount) {
  if (wrongCount <= 0) return 8000;  // First wrong: 8 seconds
  if (wrongCount === 1) return 4000; // Second wrong: 4 seconds
  return 0;                           // Third+: immediate
}

const initialState = {
  phase: PHASES.START,
  queue: [],
  queueIndex: 0,
  currentVignette: null,
  selectedStation: null,
  feedbackType: null, // 'correct' | 'partial' | 'wrong'
  scorePoints: 0,
  maxPoints: 0,
  questionsAnswered: 0,
  streak: 0,
  bestStreak: 0,
  canProceed: false,
  wrongCounts: {}, // vignetteId → count of times wrong
  nerveStats: {},  // nerveId → { correct, partial, wrong }
};

function gameReducer(state, action) {
  switch (action.type) {
    case 'START_GAME': {
      const queue = shuffleWithConstraints(VIGNETTES);
      return {
        ...initialState,
        phase: PHASES.PLAYING,
        queue,
        queueIndex: 0,
        currentVignette: VIGNETTES[queue[0]],
      };
    }
    case 'SELECT_STATION': {
      const { stationId } = action;
      const v = state.currentVignette;
      const score = calculateScore(stationId, v);
      const feedbackType = score === 100 ? 'correct' : score === 60 ? 'partial' : 'wrong';

      const newWrongCounts = { ...state.wrongCounts };
      if (feedbackType !== 'correct') {
        newWrongCounts[v.id] = (newWrongCounts[v.id] || 0) + 1;
      }

      const newStreak = feedbackType === 'correct' ? state.streak + 1 :
                         feedbackType === 'partial' ? state.streak : 0;

      const nerveStats = { ...state.nerveStats };
      const ns = nerveStats[v.targetNerve] || { correct: 0, partial: 0, wrong: 0 };
      nerveStats[v.targetNerve] = {
        correct: ns.correct + (feedbackType === 'correct' ? 1 : 0),
        partial: ns.partial + (feedbackType === 'partial' ? 1 : 0),
        wrong: ns.wrong + (feedbackType === 'wrong' ? 1 : 0),
      };

      // If wrong, re-insert vignette ~3 positions later in queue
      let newQueue = [...state.queue];
      if (feedbackType !== 'correct') {
        const insertPos = Math.min(state.queueIndex + 3, newQueue.length);
        const vigIdx = VIGNETTES.indexOf(v);
        newQueue.splice(insertPos, 0, vigIdx);
      }

      return {
        ...state,
        phase: PHASES.FEEDBACK,
        selectedStation: stationId,
        feedbackType,
        scorePoints: state.scorePoints + score,
        maxPoints: state.maxPoints + 100,
        questionsAnswered: state.questionsAnswered + 1,
        streak: newStreak,
        bestStreak: Math.max(state.bestStreak, newStreak),
        canProceed: false, // Always false initially; timer enables it
        wrongCounts: newWrongCounts,
        nerveStats,
        queue: newQueue,
      };
    }
    case 'ENABLE_PROCEED':
      return { ...state, canProceed: true };
    case 'NEXT_QUESTION': {
      const nextIndex = state.queueIndex + 1;
      if (nextIndex >= state.queue.length) {
        return { ...state, phase: PHASES.SUMMARY };
      }
      return {
        ...state,
        phase: PHASES.PLAYING,
        queueIndex: nextIndex,
        currentVignette: VIGNETTES[state.queue[nextIndex]],
        selectedStation: null,
        feedbackType: null,
        canProceed: false,
      };
    }
    case 'RESTART':
      return gameReducer(initialState, { type: 'START_GAME' });
    default:
      return state;
  }
}

// ============================================================
// SECTION 3: SVG SUBWAY MAP
// ============================================================

const HUB = { x: 90, y: 340, width: 80, height: 240 };

function SubwayMap({ state, onStationClick }) {
  const [hovered, setHovered] = useState(null);
  const isInteractive = state.phase === PHASES.PLAYING;
  const correctLesion = state.currentVignette ? state.currentVignette.targetLesion : null;
  const correctNerve = state.currentVignette ? state.currentVignette.targetNerve : null;

  return (
    <svg viewBox="0 0 1200 700" style={{ width: '100%', height: 'auto', maxHeight: '420px' }}>
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="glow-strong">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="glow-correct">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feFlood floodColor="#00FF88" floodOpacity="0.6" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="shadow" />
          <feMerge><feMergeNode in="shadow" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="glow-wrong">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feFlood floodColor="#FF4D4D" floodOpacity="0.6" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="shadow" />
          <feMerge><feMergeNode in="shadow" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="glow-partial">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feFlood floodColor="#FBBF24" floodOpacity="0.6" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="shadow" />
          <feMerge><feMergeNode in="shadow" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Background */}
      <rect width="1200" height="700" fill="#080C18" rx="8" />
      {/* Subtle grid */}
      {[...Array(12)].map((_, i) => (
        <line key={`gv-${i}`} x1={(i+1)*100} y1="0" x2={(i+1)*100} y2="700" stroke="#0F1629" strokeWidth="1" />
      ))}
      {[...Array(7)].map((_, i) => (
        <line key={`gh-${i}`} x1="0" y1={(i+1)*100} x2="1200" y2={(i+1)*100} stroke="#0F1629" strokeWidth="1" />
      ))}

      {/* Hub */}
      <rect x={HUB.x - HUB.width/2} y={HUB.y - HUB.height/2} width={HUB.width} height={HUB.height}
        rx="12" fill="#111827" stroke="#374151" strokeWidth="2" />
      <text x={HUB.x} y={HUB.y - 30} textAnchor="middle" fill="#9CA3AF" fontSize="10" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">BRACHIAL</text>
      <text x={HUB.x} y={HUB.y - 17} textAnchor="middle" fill="#9CA3AF" fontSize="10" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">PLEXUS</text>

      {/* Root labels */}
      {['C5','C6','C7','C8','T1'].map((root, i) => (
        <text key={root} x={HUB.x - HUB.width/2 - 8} y={HUB.y - 60 + i * 30}
          textAnchor="end" fill="#6B7280" fontSize="11" fontFamily="JetBrains Mono, monospace">{root}</text>
      ))}
      {['C5','C6','C7','C8','T1'].map((root, i) => (
        <circle key={`rd-${root}`} cx={HUB.x - HUB.width/2} cy={HUB.y - 60 + i * 30} r="3" fill="#4B5563" />
      ))}

      {/* Nerve lines and stations */}
      {NERVES.map(nerve => {
        const startX = HUB.x + HUB.width/2;
        const lastStation = nerve.lesions[nerve.lesions.length - 1];
        const endX = lastStation.x + 40;

        // Curved path from hub to nerve Y-level
        const midX = startX + 40;
        const pathD = `M ${startX} ${HUB.y} C ${midX} ${HUB.y} ${midX} ${nerve.y} ${startX + 60} ${nerve.y} L ${endX} ${nerve.y}`;

        const isCorrectNerve = state.feedbackType && correctNerve === nerve.id;

        return (
          <g key={nerve.id}>
            {/* Nerve line */}
            <path d={pathD} fill="none" stroke={nerve.color}
              strokeWidth={isCorrectNerve ? 5 : 3.5}
              strokeLinecap="round" opacity={state.feedbackType && !isCorrectNerve && state.feedbackType === 'wrong' ? 0.3 : 0.85}
              filter={isCorrectNerve ? 'url(#glow)' : 'none'} />

            {/* Nerve name label */}
            <text x={endX + 10} y={nerve.y + 4} fill={nerve.color} fontSize="11"
              fontWeight="600" fontFamily="Inter, system-ui, sans-serif" opacity="0.9">{nerve.name}</text>

            {/* Stations */}
            {nerve.lesions.map(station => {
              const isSelected = state.selectedStation === station.id;
              const isCorrectAnswer = state.feedbackType && correctLesion === station.id;
              const isHovered = hovered === station.id;

              let stationFilter = station.highYield ? 'url(#glow)' : 'none';
              let fillColor = nerve.color;
              let strokeColor = '#E5E7EB';
              let strokeW = station.highYield ? 2.5 : 1.5;
              let displayRadius = station.radius + (isHovered && isInteractive ? 3 : 0);

              if (state.feedbackType) {
                if (isSelected && state.feedbackType === 'wrong') {
                  stationFilter = 'url(#glow-wrong)';
                  fillColor = '#FF4D4D';
                  strokeColor = '#FF4D4D';
                } else if (isSelected && state.feedbackType === 'partial') {
                  stationFilter = 'url(#glow-partial)';
                  fillColor = '#FBBF24';
                  strokeColor = '#FBBF24';
                } else if (isCorrectAnswer) {
                  stationFilter = 'url(#glow-correct)';
                  fillColor = '#00FF88';
                  strokeColor = '#00FF88';
                  displayRadius = station.radius + 4;
                } else if (isSelected && state.feedbackType === 'correct') {
                  stationFilter = 'url(#glow-correct)';
                  fillColor = '#00FF88';
                  strokeColor = '#00FF88';
                }
              }

              const labelBelow = ['radial', 'axillary', 'musculocutaneous'].includes(nerve.id);

              return (
                <g key={station.id}
                  style={{ cursor: isInteractive ? 'pointer' : 'default' }}
                  onMouseEnter={() => isInteractive && setHovered(station.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => isInteractive && onStationClick(station.id)}
                >
                  {/* Station circle */}
                  <circle cx={station.x} cy={nerve.y} r={displayRadius}
                    fill={fillColor} stroke={strokeColor} strokeWidth={strokeW}
                    filter={stationFilter}
                    style={{ transition: 'all 0.25s ease', opacity: state.feedbackType && !isSelected && !isCorrectAnswer ? 0.5 : 1 }}
                  />
                  {/* Inner dot for high-yield */}
                  {station.highYield && !state.feedbackType && (
                    <circle cx={station.x} cy={nerve.y} r={3} fill="#080C18" opacity="0.6" style={{ pointerEvents: 'none' }} />
                  )}
                  {/* Station label */}
                  <text x={station.x} y={nerve.y + (labelBelow ? displayRadius + 14 : -(displayRadius + 6))}
                    textAnchor="middle" fill="#D1D5DB" fontSize="9.5"
                    fontFamily="Inter, system-ui, sans-serif"
                    style={{ pointerEvents: 'none', transition: 'opacity 0.2s', opacity: isHovered || state.feedbackType ? 1 : 0.7 }}
                  >{station.name}</text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* District label */}
      <text x="1150" y="30" textAnchor="end" fill="#374151" fontSize="14"
        fontWeight="700" fontFamily="Inter, system-ui, sans-serif" letterSpacing="3">UPPER DISTRICT</text>

      {/* Legend */}
      <g transform="translate(20, 640)">
        {NERVES.map((nerve, i) => (
          <g key={`leg-${nerve.id}`} transform={`translate(${i * 200}, 0)`}>
            <line x1="0" y1="0" x2="24" y2="0" stroke={nerve.color} strokeWidth="3" strokeLinecap="round" />
            <text x="30" y="4" fill="#6B7280" fontSize="10" fontFamily="Inter, system-ui, sans-serif">{nerve.name} ({nerve.roots})</text>
          </g>
        ))}
        <g transform="translate(1020, 0)">
          <circle cx="0" cy="0" r="6" fill="#4B5563" stroke="#E5E7EB" strokeWidth="2" />
          <circle cx="0" cy="0" r="2" fill="#080C18" opacity="0.6" />
          <text x="12" y="4" fill="#6B7280" fontSize="10" fontFamily="Inter, system-ui, sans-serif">= High Yield</text>
        </g>
      </g>
    </svg>
  );
}

// ============================================================
// SECTION 4: UI COMPONENTS
// ============================================================

function Header({ state }) {
  const pct = state.maxPoints > 0 ? Math.round((state.scorePoints / state.maxPoints) * 100) : 0;
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: '1px solid #1E293B' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ color: '#00FFD1', fontWeight: 800, fontSize: '18px', letterSpacing: '2px', fontFamily: 'Inter, system-ui, sans-serif' }}>NEUROMETRO</span>
        <span style={{ color: '#4B5563', fontSize: '12px' }}>v0.1</span>
      </div>
      {state.phase !== PHASES.START && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontFamily: 'JetBrains Mono, monospace', fontSize: '13px' }}>
          <span style={{ color: '#9CA3AF' }}>Q {state.questionsAnswered}/{state.queue.length}</span>
          <span style={{ color: pct >= 80 ? '#00FF88' : pct >= 50 ? '#FBBF24' : '#FF4D4D' }}>{pct}%</span>
          {state.streak > 1 && <span style={{ color: '#FF9F43' }}>{state.streak} streak</span>}
        </div>
      )}
    </div>
  );
}

function VignetteCard({ vignette, questionNum, total }) {
  const diffColors = { easy: '#00FF88', medium: '#FBBF24', hard: '#FF4D4D' };
  return (
    <div style={{
      background: '#111827', border: '1px solid #1E293B', borderRadius: '12px',
      padding: '20px 24px', margin: '12px 0',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: diffColors[vignette.difficulty] }} />
        <span style={{ color: '#6B7280', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace' }}>
          {vignette.difficulty.toUpperCase()} {vignette.highYield ? '· HIGH YIELD' : ''}
        </span>
      </div>
      <p style={{ color: '#E2E8F0', fontSize: '15px', lineHeight: '1.65', margin: 0, fontFamily: 'Inter, system-ui, sans-serif' }}>
        {vignette.clinical}
      </p>
      <p style={{ color: '#6B7280', fontSize: '12px', marginTop: '14px', fontStyle: 'italic' }}>
        Click a station on the map to identify the nerve and lesion site.
      </p>
    </div>
  );
}

function FeedbackPanel({ state, onNext }) {
  const { feedbackType, selectedStation, currentVignette: v, canProceed, wrongCounts } = state;
  if (!feedbackType || !v) return null;

  const selectedData = LESION_MAP[selectedStation];
  const correctData = LESION_MAP[v.targetLesion];
  const correctNerve = NERVE_MAP[v.targetNerve];
  const timesWrong = wrongCounts[v.id] || 0;

  const colors = { correct: '#00FF88', partial: '#FBBF24', wrong: '#FF4D4D' };
  const labels = { correct: 'CORRECT', partial: 'RIGHT NERVE, WRONG LEVEL', wrong: 'INCORRECT' };
  const scores = { correct: '+100', partial: '+60', wrong: '+0' };

  // Build explanation text
  let explanation = '';
  if (feedbackType === 'correct') {
    explanation = v.teachingPoint;
  } else if (feedbackType === 'partial') {
    explanation = `You identified the ${correctNerve.name} nerve correctly. ${v.levelReason}`;
  } else {
    // For 3rd+ wrong, keep it brief
    if (timesWrong >= 3) {
      explanation = `${correctNerve.name} nerve — ${correctData.name}.`;
    } else if (timesWrong === 2) {
      explanation = `${v.nerveReason}`;
    } else {
      explanation = `${v.nerveReason} ${v.levelReason}`;
    }
  }

  // Lost/spared summary for correct answer's lesion
  const lostMotor = correctData.lost.motor;
  const sparedMotor = correctData.spared.motor;
  const lostSensory = correctData.lost.sensory;

  return (
    <div style={{
      background: '#111827', border: `1px solid ${colors[feedbackType]}33`,
      borderRadius: '12px', padding: '20px 24px', margin: '8px 0',
      borderLeft: `4px solid ${colors[feedbackType]}`,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ color: colors[feedbackType], fontWeight: 700, fontSize: '13px', letterSpacing: '1px', fontFamily: 'JetBrains Mono, monospace' }}>
          {labels[feedbackType]}
        </span>
        <span style={{ color: colors[feedbackType], fontSize: '14px', fontFamily: 'JetBrains Mono, monospace' }}>
          {scores[feedbackType]}
        </span>
      </div>

      {/* Answer */}
      <p style={{ color: '#E2E8F0', fontSize: '14px', fontWeight: 600, margin: '0 0 8px 0' }}>
        {correctNerve.name} Nerve — {correctData.name}
      </p>

      {/* Explanation */}
      <p style={{ color: '#B0B8C4', fontSize: '13.5px', lineHeight: '1.6', margin: '0 0 12px 0' }}>
        {explanation}
      </p>

      {/* Clinical details (only for correct or first wrong) */}
      {(feedbackType === 'correct' || timesWrong <= 1) && (
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '12px', color: '#9CA3AF', marginBottom: '12px' }}>
          {lostMotor.length > 0 && (
            <div><span style={{ color: '#FF4D4D' }}>Lost:</span> {lostMotor.join(', ')}</div>
          )}
          {sparedMotor.length > 0 && (
            <div><span style={{ color: '#00FF88' }}>Spared:</span> {sparedMotor.join(', ')}</div>
          )}
          {lostSensory.length > 0 && (
            <div><span style={{ color: '#FBBF24' }}>Sensory:</span> {lostSensory.join(', ')}</div>
          )}
        </div>
      )}

      {/* Textbook label */}
      <p style={{ color: '#6B7280', fontSize: '11px', margin: '0 0 14px 0', fontStyle: 'italic' }}>
        Key concept: {v.textbook}
      </p>

      {/* Next button */}
      <button
        onClick={onNext}
        disabled={!canProceed}
        style={{
          background: canProceed ? '#1E293B' : '#0F172A',
          color: canProceed ? '#E2E8F0' : '#4B5563',
          border: canProceed ? '1px solid #374151' : '1px solid #1E293B',
          borderRadius: '8px', padding: '10px 28px', fontSize: '14px',
          cursor: canProceed ? 'pointer' : 'not-allowed',
          fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 600,
          transition: 'all 0.2s',
        }}
      >
        Next →
      </button>
    </div>
  );
}

function StartScreen({ onStart }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      minHeight: '500px', textAlign: 'center', padding: '40px',
    }}>
      <div style={{ color: '#00FFD1', fontSize: '42px', fontWeight: 800, letterSpacing: '6px', fontFamily: 'Inter, system-ui, sans-serif', marginBottom: '8px' }}>
        NEUROMETRO
      </div>
      <div style={{ color: '#4B5563', fontSize: '14px', letterSpacing: '4px', marginBottom: '40px', fontFamily: 'JetBrains Mono, monospace' }}>
        UPPER DISTRICT
      </div>
      <div style={{ color: '#9CA3AF', fontSize: '15px', maxWidth: '500px', lineHeight: '1.6', marginBottom: '40px', fontFamily: 'Inter, system-ui, sans-serif' }}>
        Map the peripheral nervous system like a transit network. Read the clinical vignette, then click the station on the subway map where the lesion is.
      </div>
      <div style={{ display: 'flex', gap: '24px', marginBottom: '40px', fontSize: '12px', color: '#6B7280', fontFamily: 'JetBrains Mono, monospace' }}>
        <span>5 NERVES</span>
        <span>·</span>
        <span>15 LESION SITES</span>
        <span>·</span>
        <span>17 CASES</span>
      </div>
      <button onClick={onStart} style={{
        background: '#00FFD1', color: '#080C18', border: 'none', borderRadius: '10px',
        padding: '14px 48px', fontSize: '16px', fontWeight: 700, cursor: 'pointer',
        fontFamily: 'Inter, system-ui, sans-serif', letterSpacing: '1px',
        transition: 'transform 0.15s',
      }}>
        START
      </button>
    </div>
  );
}

function SummaryScreen({ state, onRestart }) {
  const pct = state.maxPoints > 0 ? Math.round((state.scorePoints / state.maxPoints) * 100) : 0;
  const grade = pct >= 85 ? 'A' : pct >= 70 ? 'B' : pct >= 50 ? 'C' : 'D';
  const gradeColors = { A: '#00FF88', B: '#00FFD1', C: '#FBBF24', D: '#FF4D4D' };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      minHeight: '500px', textAlign: 'center', padding: '40px',
    }}>
      <div style={{ color: gradeColors[grade], fontSize: '64px', fontWeight: 800, fontFamily: 'JetBrains Mono, monospace', marginBottom: '8px' }}>
        {pct}%
      </div>
      <div style={{ color: '#9CA3AF', fontSize: '14px', marginBottom: '30px' }}>
        {state.scorePoints} / {state.maxPoints} points · Best streak: {state.bestStreak}
      </div>

      {/* Per-nerve breakdown */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '30px', width: '300px' }}>
        {NERVES.map(nerve => {
          const ns = state.nerveStats[nerve.id] || { correct: 0, partial: 0, wrong: 0 };
          const total = ns.correct + ns.partial + ns.wrong;
          if (total === 0) return null;
          const nervePct = Math.round(((ns.correct * 100 + ns.partial * 60) / (total * 100)) * 100);
          return (
            <div key={nerve.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: nerve.color }} />
              <span style={{ color: '#D1D5DB', flex: 1, textAlign: 'left' }}>{nerve.name}</span>
              <span style={{ color: '#9CA3AF', fontFamily: 'JetBrains Mono, monospace' }}>{nervePct}%</span>
              <span style={{ color: '#6B7280', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px' }}>
                ({ns.correct}✓ {ns.partial}~ {ns.wrong}✗)
              </span>
            </div>
          );
        })}
      </div>

      <button onClick={onRestart} style={{
        background: '#00FFD1', color: '#080C18', border: 'none', borderRadius: '10px',
        padding: '14px 48px', fontSize: '16px', fontWeight: 700, cursor: 'pointer',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}>
        PLAY AGAIN
      </button>
    </div>
  );
}

// ============================================================
// SECTION 5: MAIN APP
// ============================================================

export default function NeuroMetro() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const feedbackTimerRef = useRef(null);

  // Handle feedback delay for Next button
  useEffect(() => {
    if (state.phase === PHASES.FEEDBACK && !state.canProceed) {
      const delay = state.feedbackType === 'correct' ? 1200 :
                    state.feedbackType === 'partial' ? 4000 :
                    getFeedbackDelay((state.wrongCounts[state.currentVignette?.id] || 1) - 1);

      if (delay === 0) {
        dispatch({ type: 'ENABLE_PROCEED' });
      } else {
        feedbackTimerRef.current = setTimeout(() => {
          dispatch({ type: 'ENABLE_PROCEED' });
        }, delay);
      }
    }
    return () => clearTimeout(feedbackTimerRef.current);
  }, [state.phase, state.feedbackType, state.canProceed]);

  const handleStationClick = useCallback((stationId) => {
    if (state.phase !== PHASES.PLAYING) return;
    dispatch({ type: 'SELECT_STATION', stationId });
  }, [state.phase]);

  const handleNext = useCallback(() => {
    dispatch({ type: 'NEXT_QUESTION' });
  }, []);

  return (
    <div style={{
      background: '#080C18', color: '#E2E8F0', minHeight: '100vh',
      fontFamily: 'Inter, system-ui, sans-serif',
    }}>
      <Header state={state} />

      {state.phase === PHASES.START && (
        <StartScreen onStart={() => dispatch({ type: 'START_GAME' })} />
      )}

      {state.phase === PHASES.SUMMARY && (
        <SummaryScreen state={state} onRestart={() => dispatch({ type: 'RESTART' })} />
      )}

      {(state.phase === PHASES.PLAYING || state.phase === PHASES.FEEDBACK) && (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '8px 16px' }}>
          <SubwayMap state={state} onStationClick={handleStationClick} />

          {state.currentVignette && state.phase === PHASES.PLAYING && (
            <VignetteCard
              vignette={state.currentVignette}
              questionNum={state.questionsAnswered + 1}
              total={state.queue.length}
            />
          )}

          {state.phase === PHASES.FEEDBACK && (
            <>
              {/* Show collapsed vignette during feedback */}
              <div style={{
                background: '#111827', borderRadius: '8px', padding: '12px 20px',
                margin: '8px 0', border: '1px solid #1E293B',
              }}>
                <p style={{ color: '#9CA3AF', fontSize: '13px', lineHeight: '1.5', margin: 0 }}>
                  {state.currentVignette.clinical}
                </p>
              </div>
              <FeedbackPanel state={state} onNext={handleNext} />
            </>
          )}
        </div>
      )}
    </div>
  );
}