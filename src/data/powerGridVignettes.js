// ============================================================
// POWER GRID VIGNETTES — Mode C
// Auto-generated from anatomy data.
// Instead of a clinical narrative, the player sees a structured
// deficit table (lost motor / spared motor / sensory / reflexes)
// and must identify the nerve + lesion site.
// ============================================================

import { NERVES }        from './nerves';
import { LOWER_NERVES }  from './lowerNerves';
import { PLEXUS_NERVES } from './plexusNerves';

/**
 * Assign difficulty based on deficit profile complexity.
 * - Pure motor (no sensory) or pure sensory (no motor) → hard
 *   (fewer distinguishing features)
 * - Rich mixed profile (≥3 motor + sensory) → easy (many clues)
 * - Else → medium
 */
function assignDifficulty(lesion) {
  const motorLost   = lesion.lost?.motor?.length   || 0;
  const sensoryLost = lesion.lost?.sensory?.length || 0;
  const hasSensory  = sensoryLost > 0;
  const hasMotor    = motorLost > 0;
  if (!hasSensory || !hasMotor) return 'hard';
  if (motorLost >= 3 && hasSensory) return 'easy';
  return 'medium';
}

function generateFromNerveList(nerveList, district) {
  const vignettes = [];
  for (const nerve of nerveList) {
    for (const lesion of nerve.lesions) {
      // Skip lesions with no deficit data (shouldn't happen, but guard)
      const hasData =
        (lesion.lost?.motor?.length   || 0) > 0 ||
        (lesion.lost?.sensory?.length || 0) > 0;
      if (!hasData) continue;

      vignettes.push({
        id:           `pg_${lesion.id}`,
        mode:         'powergrid',
        targetNerve:  nerve.id,
        targetLesion: lesion.id,
        district,
        difficulty:   assignDifficulty(lesion),
        highYield:    lesion.highYield,
        // Deficit data (structured for display)
        lostMotor:    lesion.lost?.motor    || [],
        sparedMotor:  lesion.spared?.motor  || [],
        lostSensory:  lesion.lost?.sensory  || [],
        reflexes:     lesion.reflexes       || 'Normal',
        // Teaching point shown in feedback (reuse textbook if available, else generated)
        teachingPoint: `${nerve.name} nerve — ${lesion.name} lesion.`,
      });
    }
  }
  return vignettes;
}

export const UPPER_POWER_GRID  = generateFromNerveList(NERVES,        'upper');
export const LOWER_POWER_GRID  = generateFromNerveList(LOWER_NERVES,  'lower');
export const PLEXUS_POWER_GRID = generateFromNerveList(PLEXUS_NERVES, 'plexus');
export const ALL_POWER_GRID    = [...UPPER_POWER_GRID, ...LOWER_POWER_GRID, ...PLEXUS_POWER_GRID];
