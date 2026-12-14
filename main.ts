// Product photo prompt formula entry, with a worked example.
// Writes the formula to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  "Formula: 'Studio product photo of [product + material + color] on",
  '[seamless background color], [angle: 45-degree hero / top-down flat lay],',
  'softbox key light upper-left, gentle fill, soft shadow, 85mm lens, f/8,',
  'sharp label text, subtle reflection, premium e-commerce style, no hands,',
  "no props, no watermark.' Example: 'Studio product photo of a matte sage",
  'ceramic mug on warm ivory seamless background, 45-degree hero angle,',
  'softbox key light upper-left, gentle fill, soft shadow, 85mm lens, f/8,',
  'sharp glaze detail, subtle reflection, premium e-commerce style, no hands,',
  "no props, no watermark.'",
];
const entry = parts.join(' ').trim();

if ([...entry].length > 780) {
  throw new Error('entry exceeds the 780 character cap');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
