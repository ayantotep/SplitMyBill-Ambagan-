// Renders every category doodle side by side to a PNG, for checking the drawings.
// Usage: node scripts/preview-doodles.ts out.png
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { CATEGORIES, doodleSvg } from '../src/categories.ts';

const inner = CATEGORIES.map(
  (c, i) => `<g transform="translate(${i * 60 + 6} 6)">${doodleSvg(c).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`,
).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CATEGORIES.length * 60} 60">${inner}</svg>`;
writeFileSync(process.argv[2] ?? 'doodles.png', new Resvg(svg, { fitTo: { mode: 'width', value: 1080 }, background: '#FFFDF7' }).render().asPng());
