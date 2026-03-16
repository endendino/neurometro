import { VIGNETTES } from '../src/data/vignettes.js';
import { STATION_TO_NERVE, LESION_MAP, NERVE_MAP } from '../src/data/nerves.js';

const counts = {};
const diffs = {};
const errors = [];
const ids = new Set();

VIGNETTES.forEach(v => {
  if (ids.has(v.id)) errors.push('Duplicate ID: ' + v.id);
  ids.add(v.id);
  if (!LESION_MAP[v.targetLesion]) errors.push(v.id + ': invalid targetLesion ' + v.targetLesion);
  if (!NERVE_MAP[v.targetNerve]) errors.push(v.id + ': invalid targetNerve ' + v.targetNerve);
  if (STATION_TO_NERVE[v.targetLesion] !== v.targetNerve) errors.push(v.id + ': lesion/nerve mismatch');
  counts[v.targetLesion] = (counts[v.targetLesion] || 0) + 1;
  if (!diffs[v.targetLesion]) diffs[v.targetLesion] = {};
  diffs[v.targetLesion][v.difficulty] = (diffs[v.targetLesion][v.difficulty] || 0) + 1;
});

console.log('Total vignettes:', VIGNETTES.length);
console.log('Errors:', errors.length ? errors : 'none');
console.log('\nPer-station counts:');
Object.keys(counts).sort().forEach(s => {
  console.log(' ', s, ':', counts[s], JSON.stringify(diffs[s]));
});

// Check stations with < 3
const underserved = Object.entries(counts).filter(([_, c]) => c < 3);
if (underserved.length) {
  console.log('\nStations with < 3 vignettes:', underserved.map(([s, c]) => `${s}(${c})`).join(', '));
}

// Check for missing stations
const allStations = Object.keys(STATION_TO_NERVE);
const missing = allStations.filter(s => !counts[s]);
if (missing.length) console.log('Stations with 0 vignettes:', missing);
