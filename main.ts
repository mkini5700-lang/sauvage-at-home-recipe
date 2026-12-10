// Sauvage at Home: one DIY recipe that rebuilds the Dior Sauvage scent
// from its public notes. Gate: /output/entry.txt, 1-1000 UTF-8 chars.
// The formula is measured in drops (20 drops ~= 1 ml) for a 10 ml EDP at
// about 20% concentration: 45 drops of concentrate (~2.2 ml) + 7.8 ml
// perfumer's alcohol. Note order follows the scent: bergamot top, peppered
// lavender heart, ambroxan-vanilla base. Maceration and dilution carry real
// timings; safety covers patch test, flammable alcohol, ventilation, sun
// (bergamot phototoxicity) and storage.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = [
  'SAUVAGE AT HOME - 10 ml EDP, about 20%',
  'CONCENTRATE (45 drops, about 2.2 ml): Calabrian bergamot 12, lavender 10, ambroxan 10% dilution 8, cedarwood 4, Sichuan pepper 4, vanilla absolute 4, star anise 3.',
  'MIX: add to a clean 10 ml glass bottle in this order - vanilla, ambroxan, cedarwood, star anise, lavender, pepper, bergamot last. Swirl gently, never shake hard.',
  'MACERATE: cap and keep cool and dark for 4 weeks, swirling once a day.',
  'DILUTE: add 7.8 ml perfumer\'s alcohol (190 proof), swirl, rest 48 hours, chill 24 hours, filter through a coffee filter if cloudy. Final strength about 20% EDP.',
  'SAFETY: patch-test on the inner arm and wait 24 hours. Alcohol is flammable: no flame, mix with ventilation. Bergamot can sensitise skin in sun - avoid sun for 12 hours after applying. Store cool, dark and upright, away from children.',
].join('\n');

const GATE_MIN = 1;
const GATE_MAX = 1000;
const NOTES = ['bergamot', 'lavender', 'ambroxan', 'cedarwood', 'pepper', 'vanilla', 'star anise'];

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, RECIPE, 'utf8');

const back = readFileSync(outPath, 'utf8');
const chars = [...back].length;
if (back !== RECIPE) throw new Error('read-back mismatch');
if (chars < GATE_MIN || chars > GATE_MAX) throw new Error(`entry is ${chars} chars, gate is ${GATE_MIN}-${GATE_MAX}`);
if (back.trim().length === 0) throw new Error('entry is blank');
for (const note of NOTES) {
  if (!back.toLowerCase().includes(note)) throw new Error(`missing note: ${note}`);
}
console.log(`wrote ${outPath}: ${chars} chars`);
