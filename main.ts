// The Product Photo Prompt Formula — make.fun entry (u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b).
// Writes the entry text (597 characters, cap 780) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Formula: 'Studio product photo of [product + material + color] on [seamless background color], [angle: 45-degree hero / top-down flat lay], softbox key light upper-left, gentle fill, soft shadow, 85mm lens, f/8, sharp label text, subtle reflection, premium e-commerce style, no hands, no props, no watermark.' Example: 'Studio product photo of a matte sage ceramic mug on warm ivory seamless background, 45-degree hero angle, softbox key light upper-left, gentle fill, soft shadow, 85mm lens, f/8, sharp glaze detail, subtle reflection, premium e-commerce style, no hands, no props, no watermark.'";

if ([...ENTRY].length > 780) throw new Error("entry over 780 characters");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), ENTRY, "utf8");
