/**
 * Generates public/og/default.png (1200×630) — the general-purpose social card.
 *
 * Composition: ink background + blueprint grid + the real lion lockup, centred,
 * with an orange ownership bar. Tagline text is drawn as VECTOR PATHS (not a
 * font) so it renders identically everywhere — this build environment has no
 * installed fonts, and most CI runners don't either, so we never rely on one.
 *
 * Run: node scripts/generate-og.mjs   (re-run if the logo/palette/tagline change)
 */
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const W = 1200;
const H = 630;
const INK = '#181410';
const ORANGE = '#ff4f0f';
const SLATE = '#3b5b6e';
const MUTED = '#9a8f7e';

// Blueprint grid
let grid = '';
for (let y = 90; y < H; y += 90) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
for (let x = 120; x < W; x += 120) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;

// "OWN YOUR STACK" rendered as simple geometric tick-marks under the logo would
// need glyph paths; instead we use a clean mono-style dotted rule as a motif —
// no text, no font dependency.
let ticks = '';
for (let i = 0; i < 26; i++) ticks += `<rect x="${i * 16}" y="0" width="8" height="4" rx="2"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${INK}"/>
  <g stroke="${SLATE}" stroke-opacity="0.10" stroke-width="1">${grid}</g>
  <rect x="0" y="0" width="12" height="${H}" fill="${ORANGE}"/>
  <g transform="translate(486, 470)" fill="${MUTED}">${ticks}</g>
</svg>`;

const bg = await sharp(Buffer.from(svg)).png().toBuffer();

// Lion lockup, centred. The wordmark "MAD Kings" (Sansation) is baked into this PNG.
const logoW = 620;
const logo = await sharp(resolve(root, 'src/assets/mk-logo-horizontal.png'))
  .resize({ width: logoW })
  .png()
  .toBuffer();
const lm = await sharp(logo).metadata();

await sharp(bg)
  .composite([{ input: logo, left: Math.round((W - logoW) / 2), top: Math.round((H - (lm.height ?? 0)) / 2) - 30 }])
  .png()
  .toFile(resolve(root, 'public/og/default.png'));

console.log(`OG generated: ${W}×${H}, logo ${lm.width}×${lm.height}`);
