// ============================================================
// LOWER DISTRICT — Lumbosacral plexus nerves
// Highest-yield leg nerves for USMLE Step 1 localization.
// Same schema as nerves.js (NERVES).
// ============================================================

export const LOWER_ROOTS = ['L2', 'L3', 'L4', 'L5', 'S1', 'S2'];

export const LOWER_NERVES = [
  {
    id: 'femoral', name: 'Femoral', color: '#2563EB',
    roots: 'L2–L4', y: 90,
    lesions: [
      {
        id: 'fem_proximal', name: 'Retroperitoneum', x: 310, highYield: true, radius: 12,
        lost: {
          motor: ['Iliopsoas (hip flexion)', 'Quadriceps (knee extension)', 'Pectineus'],
          sensory: ['Anterior thigh', 'Medial leg & foot (saphenous)'],
        },
        spared: {
          motor: ['Hip adductors (obturator intact)', 'Gluteals', 'Hamstrings'],
          sensory: ['Posterior thigh', 'Lateral thigh'],
        },
        reflexes: 'Patellar reflex lost',
      },
      {
        id: 'fem_inguinal', name: 'Femoral Triangle', x: 570, highYield: true, radius: 13,
        lost: {
          motor: ['Quadriceps (knee extension)'],
          sensory: ['Medial leg & foot (saphenous)'],
        },
        spared: {
          motor: ['Iliopsoas ✓ (hip flexion intact — key differentiator!)', 'All other muscles'],
          sensory: ['Anterior thigh (variable)'],
        },
        reflexes: 'Patellar reflex lost',
      },
    ],
  },
  {
    id: 'obturator', name: 'Obturator', color: '#9333EA',
    roots: 'L2–L4', y: 200,
    lesions: [
      {
        id: 'obt_canal', name: 'Obturator Canal', x: 390, highYield: false, radius: 9,
        lost: {
          motor: ['Hip adductors (gracilis, adductor longus/brevis/magnus)'],
          sensory: ['Medial thigh'],
        },
        spared: {
          motor: ['Quadriceps ✓ (femoral intact)', 'Hip flexors', 'Gluteals'],
          sensory: ['Anterior thigh', 'Lateral thigh'],
        },
        reflexes: 'None specific',
      },
    ],
  },
  {
    id: 'sciatic', name: 'Sciatic', color: '#B45309',
    roots: 'L4–S2', y: 310,
    lesions: [
      {
        id: 'sci_gluteal', name: 'Gluteal Region', x: 290, highYield: true, radius: 13,
        lost: {
          motor: ['Hamstrings (hip extension/knee flexion)', 'All dorsiflexors', 'All plantarflexors', 'All foot intrinsics'],
          sensory: ['Posterior thigh', 'Entire lower leg', 'Foot (dorsum & plantar)'],
        },
        spared: {
          motor: ['Gluteus maximus (inferior gluteal nerve)', 'Gluteus medius (superior gluteal nerve)', 'Quadriceps (femoral)'],
          sensory: ['Anterior & medial thigh'],
        },
        reflexes: 'Achilles lost, Patellar normal',
      },
      {
        id: 'sci_thigh', name: 'Posterior Thigh', x: 600, highYield: false, radius: 8,
        lost: {
          motor: ['All dorsiflexors (foot drop)', 'All plantarflexors', 'Foot intrinsics'],
          sensory: ['Entire lower leg', 'Foot'],
        },
        spared: {
          motor: ['Hamstrings ✓ (branches proximal — key!)', 'Quadriceps', 'Hip muscles'],
          sensory: ['Posterior thigh', 'Anterior thigh'],
        },
        reflexes: 'Achilles lost, Patellar normal',
      },
    ],
  },
  {
    id: 'common_peroneal', name: 'Common Peroneal', color: '#0E7490',
    roots: 'L4–S1', y: 420,
    lesions: [
      {
        id: 'cp_fibular', name: 'Fibular Head', x: 460, highYield: true, radius: 14,
        lost: {
          motor: ['Dorsiflexors (tibialis anterior)', 'Evertors (peroneus longus/brevis)', 'Toe extensors (EHL, EDL)'],
          sensory: ['Dorsum of foot', 'Lateral leg', 'First webspace'],
        },
        spared: {
          motor: ['Plantarflexors (tibial intact)', 'Invertors', 'Knee flexors (hamstrings)'],
          sensory: ['Plantar foot', 'Posterior calf', 'Medial leg'],
        },
        reflexes: 'All normal (Achilles intact)',
      },
      {
        id: 'cp_deep', name: 'Deep Peroneal', x: 700, highYield: true, radius: 11,
        lost: {
          motor: ['TA (dorsiflexion)', 'EHL', 'EDL (toe extension)'],
          sensory: ['First webspace only (tiny patch)'],
        },
        spared: {
          motor: ['Evertors ✓ (peroneus longus/brevis — superficial peroneal intact)', 'Plantarflexors'],
          sensory: ['Dorsum of foot (superficial peroneal intact)', 'Lateral leg'],
        },
        reflexes: 'All normal',
      },
      {
        id: 'cp_superficial', name: 'Superficial Peroneal', x: 890, highYield: false, radius: 8,
        lost: {
          motor: ['Evertors (peroneus longus/brevis)'],
          sensory: ['Dorsum of foot (excluding first webspace)'],
        },
        spared: {
          motor: ['Dorsiflexors ✓ (TA — deep peroneal intact)', 'Plantarflexors'],
          sensory: ['First webspace (deep peroneal intact)', 'Plantar foot'],
        },
        reflexes: 'All normal',
      },
    ],
  },
  {
    id: 'tibial', name: 'Tibial', color: '#047857',
    roots: 'L4–S2', y: 530,
    lesions: [
      {
        id: 'tib_popliteal', name: 'Popliteal Fossa', x: 500, highYield: true, radius: 12,
        lost: {
          motor: ['Gastrocnemius & soleus (plantarflexion)', 'FHL, FDL (toe flexion)', 'Foot intrinsics'],
          sensory: ['Plantar foot', 'Posterior calf (sural)', 'Heel'],
        },
        spared: {
          motor: ['Dorsiflexors (common peroneal intact)', 'Evertors', 'Knee flexors'],
          sensory: ['Dorsum of foot', 'Anterior leg'],
        },
        reflexes: 'Achilles reflex lost',
      },
      {
        id: 'tib_tarsal', name: 'Tarsal Tunnel', x: 770, highYield: true, radius: 11,
        lost: {
          motor: ['Foot intrinsics (FHB, lumbricals, interossei)'],
          sensory: ['Plantar foot (medial & lateral plantar nerves)'],
        },
        spared: {
          motor: ['Gastrocnemius ✓ (plantarflexion intact!)', 'FHL, FDL (toe flexion preserved)'],
          sensory: ['Dorsum of foot', 'Posterior calf', 'Heel (calcaneal branches vary)'],
        },
        reflexes: 'Achilles normal',
      },
    ],
  },
];

// Build lookup maps — same pattern as nerves.js
export const LOWER_NERVE_MAP = {};
export const LOWER_LESION_MAP = {};
export const LOWER_STATION_TO_NERVE = {};
LOWER_NERVES.forEach(nerve => {
  LOWER_NERVE_MAP[nerve.id] = nerve;
  nerve.lesions.forEach(lesion => {
    LOWER_LESION_MAP[lesion.id] = { ...lesion, nerveId: nerve.id, nerveName: nerve.name, nerveColor: nerve.color };
    LOWER_STATION_TO_NERVE[lesion.id] = nerve.id;
  });
});
