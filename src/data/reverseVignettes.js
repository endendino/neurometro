// ============================================================
// REVERSE VIGNETTES — auto-generated from anatomy data
//
// Reverse Mode inverts the quiz direction:
//   Forward: clinical vignette → identify nerve + lesion level
//   Reverse: deficit profile   → identify nerve + lesion level
//
// Each reverse vignette is derived directly from the lesion
// anatomy fields (lost/spared/reflexes) in the nerve data files.
// This guarantees medical accuracy with no separate authoring.
// ============================================================

import { NERVES } from './nerves';
import { LOWER_NERVES } from './lowerNerves';
import { PLEXUS_NERVES } from './plexusNerves';

// ── Teaching content generators ───────────────────────────────

function nerveReason(nerve) {
  return `All motor and sensory deficits in the profile fall within ${nerve.name} nerve territory (${nerve.roots}).`;
}

function levelReason(nerve, lesion) {
  const idx = nerve.lesions.findIndex(l => l.id === lesion.id);
  const sparedMotor = lesion.spared?.motor || [];
  const keySpared = sparedMotor[0]?.replace(/\s*[\(✓][^)]*\)?/g, '').trim();
  if (idx === 0) {
    return `This is the most proximal lesion level of the ${nerve.name} nerve — all downstream branches are affected.`;
  }
  const proximal = nerve.lesions[idx - 1];
  if (keySpared) {
    return `${keySpared} is spared, which branches proximal to ${lesion.name}. This rules out a more proximal lesion (${proximal.name}) and localizes here.`;
  }
  return `Compared to a ${proximal.name} lesion, this profile spares proximal ${nerve.name} branches, confirming the ${lesion.name} level.`;
}

function teachingPoint(nerve, lesion) {
  const lostMotorCount = lesion.lost?.motor?.length || 0;
  const lostSensoryCount = lesion.lost?.sensory?.length || 0;
  const isPureMotor = lostSensoryCount === 0 && lostMotorCount > 0;
  const isPureSensory = lostMotorCount === 0 && lostSensoryCount > 0;
  const qualifier = isPureMotor ? ' (pure motor lesion — no sensory loss)'
                  : isPureSensory ? ' (pure sensory lesion — no motor loss)'
                  : '';
  return `${nerve.name} nerve at the ${lesion.name} level${qualifier}. The specific combination of losses and preserved function uniquely identifies this site.`;
}

// ── Vignette generator ────────────────────────────────────────

function generate(nerves, district) {
  return nerves.flatMap(nerve =>
    nerve.lesions.map(lesion => ({
      id: `rev_${lesion.id}`,
      targetNerve: nerve.id,
      targetLesion: lesion.id,
      district,
      mode: 'reverse',
      difficulty: 'medium',          // all reverse cases are medium by default
      highYield: lesion.highYield,
      // Anatomy fields (the question content)
      lostMotor:    lesion.lost?.motor    || [],
      lostSensory:  lesion.lost?.sensory  || [],
      sparedMotor:  lesion.spared?.motor  || [],
      sparedSensory: lesion.spared?.sensory || [],
      reflexes: lesion.reflexes || '',
      // Teaching fields (used in FeedbackPanel)
      textbook:      `${nerve.name} — ${lesion.name}`,
      teachingPoint: teachingPoint(nerve, lesion),
      nerveReason:   nerveReason(nerve),
      levelReason:   levelReason(nerve, lesion),
    }))
  );
}

export const UPPER_REVERSE  = generate(NERVES,        'upper');
export const LOWER_REVERSE  = generate(LOWER_NERVES,  'lower');
export const PLEXUS_REVERSE = generate(PLEXUS_NERVES, 'plexus');
export const ALL_REVERSE    = [...UPPER_REVERSE, ...LOWER_REVERSE, ...PLEXUS_REVERSE];
