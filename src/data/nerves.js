// ============================================================
// NERVE DATA LAYER
// All nerve anatomy and lesion levels for the Upper District.
// This is the medical backbone — accuracy here = accuracy everywhere.
// ============================================================

export const ALL_ROOTS = ['C5', 'C6', 'C7', 'C8', 'T1'];

export function parseRoots(rootStr, allRoots = ALL_ROOTS) {
  const cleaned = rootStr.replace(/–/g, '-');
  const parts = cleaned.split('-').map(s => s.trim());
  if (parts.length === 1) return [parts[0]];
  const startIdx = allRoots.indexOf(parts[0]);
  const endIdx = allRoots.indexOf(parts[1]);
  if (startIdx === -1 || endIdx === -1) return [];
  return allRoots.slice(startIdx, endIdx + 1);
}

export const NERVES = [
  {
    id: 'radial', name: 'Radial', color: '#DC2626',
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
    id: 'median', name: 'Median', color: '#059669',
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
    id: 'ulnar', name: 'Ulnar', color: '#7C3AED',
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
    id: 'axillary', name: 'Axillary', color: '#0891B2',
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
    id: 'musculocutaneous', name: 'Musculocutaneous', color: '#D97706',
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
export const NERVE_MAP = {};
export const LESION_MAP = {};
export const STATION_TO_NERVE = {};
NERVES.forEach(nerve => {
  NERVE_MAP[nerve.id] = nerve;
  nerve.lesions.forEach(lesion => {
    LESION_MAP[lesion.id] = { ...lesion, nerveId: nerve.id, nerveName: nerve.name, nerveColor: nerve.color };
    STATION_TO_NERVE[lesion.id] = nerve.id;
  });
});
