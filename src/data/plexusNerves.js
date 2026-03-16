// ============================================================
// PLEXUS DISTRICT — Brachial Plexus Trunk & Cord Lesions
// Proximal brachial plexus: trunks and cords (C5–T1).
// Highest-yield proximal lesions for USMLE Step 1.
// Same schema as nerves.js (NERVES).
// ============================================================

export const PLEXUS_ROOTS = ['C5', 'C6', 'C7', 'C8', 'T1'];

// y-positions are spaced across the 620px viewBox with the hub centered at y=340.
// Trunk entities cluster above the hub (proximal plexus); cord entities below.
// Station x-values are small (proximal) relative to the terminal nerve stations.

export const PLEXUS_NERVES = [
  // ── TRUNKS ──────────────────────────────────────────────────────────────
  {
    id: 'upper_trunk', name: 'Upper Trunk', color: '#16A34A',
    roots: 'C5–C6', y: 80,
    lesions: [
      {
        id: 'trunk_upper_erb', name: "Erb's Point", x: 290, highYield: true, radius: 14,
        lost: {
          motor: ['Deltoid (shoulder abduction)', 'Biceps (elbow flexion)', 'Brachialis', 'Brachioradialis', 'Supraspinatus', 'Infraspinatus', 'Teres minor'],
          sensory: ['Lateral shoulder (axillary)', 'Lateral arm & forearm (C5–C6 dermatomes)'],
        },
        spared: {
          motor: ['Triceps (C7–C8 radial intact)', 'All wrist/finger extensors', 'All wrist/finger flexors', 'All hand intrinsics'],
          sensory: ['Hand and fingers', 'Medial arm & forearm'],
        },
        reflexes: 'Biceps ↓, Brachioradialis ↓',
      },
    ],
  },
  {
    id: 'middle_trunk', name: 'Middle Trunk', color: '#CA8A04',
    roots: 'C7', y: 200,
    lesions: [
      {
        id: 'trunk_middle', name: 'Middle Trunk', x: 260, highYield: false, radius: 9,
        lost: {
          motor: ['Triceps (partial)', 'Wrist extensors (partial)', 'Finger extensors (partial)'],
          sensory: ['Middle finger (C7 dermatomal distribution)'],
        },
        spared: {
          motor: ['Deltoid & biceps (upper trunk intact)', 'All hand intrinsics (lower trunk intact)'],
          sensory: ['Lateral hand', 'Medial hand'],
        },
        reflexes: 'Triceps ↓ (partial)',
      },
    ],
  },
  {
    id: 'lower_trunk', name: 'Lower Trunk', color: '#EA580C',
    roots: 'C8–T1', y: 320,
    lesions: [
      {
        id: 'trunk_lower_klumpke', name: "Klumpke's", x: 290, highYield: true, radius: 14,
        lost: {
          motor: ['All hand intrinsics (interossei, lumbricals)', 'Hypothenar muscles', 'Thenar muscles (C8–T1 median)', 'FCU', 'FDP (ring & little)', 'FPL'],
          sensory: ['Medial forearm (C8–T1)', 'Medial hand', 'Ring & little fingers'],
        },
        spared: {
          motor: ['Deltoid & biceps (upper trunk intact)', 'Triceps (C7 partial)', 'All wrist & finger extensors (radial intact)'],
          sensory: ['Lateral arm & forearm', 'Lateral 3 digits'],
        },
        reflexes: 'Finger flexors ↓',
      },
    ],
  },
  // ── CORDS ────────────────────────────────────────────────────────────────
  {
    id: 'lateral_cord', name: 'Lateral Cord', color: '#0EA5E9',
    roots: 'C5–C7', y: 420,
    lesions: [
      {
        id: 'cord_lateral', name: 'Lateral Cord', x: 360, highYield: true, radius: 12,
        lost: {
          motor: ['Biceps & brachialis (elbow flexion via musculocutaneous)', 'Coracobrachialis', 'Pronator teres', 'FCR', 'FDS', 'Thenar muscles (APB, OP, FPB lateral head)', 'Lumbricals 1–2'],
          sensory: ['Lateral forearm (LABC via musculocutaneous)', 'Lateral 3.5 digits (palmar & dorsal)'],
        },
        spared: {
          motor: ['Deltoid & teres minor (posterior cord intact)', 'Triceps & all extensors (posterior cord intact)', 'FCU, FDP ring/little, all interossei, hypothenar (medial cord intact)'],
          sensory: ['Medial forearm & arm (medial cord intact)', 'Medial 1.5 digits'],
        },
        reflexes: 'Biceps ↓',
      },
    ],
  },
  {
    id: 'posterior_cord', name: 'Posterior Cord', color: '#7C3AED',
    roots: 'C5–T1', y: 500,
    lesions: [
      {
        id: 'cord_posterior', name: 'Posterior Cord', x: 360, highYield: true, radius: 12,
        lost: {
          motor: ['Deltoid (via axillary)', 'Teres minor (via axillary)', 'Triceps (via radial)', 'Brachioradialis (via radial)', 'All wrist & finger extensors (via radial)'],
          sensory: ['Lateral shoulder (axillary cutaneous)', 'Posterior arm (radial)', 'Posterior forearm (radial)', 'Dorsal hand & first webspace (superficial radial)'],
        },
        spared: {
          motor: ['Biceps & elbow flexion (lateral cord musculocutaneous intact)', 'All wrist & finger flexors (median/ulnar via lateral + medial cord)', 'All hand intrinsics (medial cord intact)'],
          sensory: ['Lateral forearm', 'Medial forearm & arm', 'Palm & palmar digits'],
        },
        reflexes: 'Triceps ↓, Brachioradialis ↓',
      },
    ],
  },
  {
    id: 'medial_cord', name: 'Medial Cord', color: '#E11D48',
    roots: 'C8–T1', y: 570,
    lesions: [
      {
        id: 'cord_medial', name: 'Medial Cord', x: 360, highYield: true, radius: 12,
        lost: {
          motor: ['FCU (via ulnar)', 'FDP ring & little (via ulnar)', 'All interossei (via ulnar)', 'Hypothenar (via ulnar)', 'Adductor pollicis (via ulnar)', 'Thenar (via C8–T1 median contribution)', 'FPL, FDP index/middle (via median AIN/C8)'],
          sensory: ['Medial forearm (medial antebrachial cutaneous)', 'Medial arm (medial brachial cutaneous)', 'Medial 1.5 digits'],
        },
        spared: {
          motor: ['Deltoid & teres minor (posterior cord intact)', 'Biceps & brachialis (lateral cord intact)', 'All wrist & finger extensors (posterior cord intact)'],
          sensory: ['Lateral forearm (lateral cord intact)', 'Lateral 3.5 digits'],
        },
        reflexes: 'Finger flexors ↓',
      },
    ],
  },
];

// Build lookup maps
export const PLEXUS_NERVE_MAP = {};
export const PLEXUS_LESION_MAP = {};
export const PLEXUS_STATION_TO_NERVE = {};
PLEXUS_NERVES.forEach(nerve => {
  PLEXUS_NERVE_MAP[nerve.id] = nerve;
  nerve.lesions.forEach(lesion => {
    PLEXUS_LESION_MAP[lesion.id] = { ...lesion, nerveId: nerve.id, nerveName: nerve.name, nerveColor: nerve.color };
    PLEXUS_STATION_TO_NERVE[lesion.id] = nerve.id;
  });
});
