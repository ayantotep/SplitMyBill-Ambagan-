// Regenerates the app icons in assets/ from src/logo.ts.
// Run: node scripts/make-icons.ts   (Node 23.6+ runs TypeScript directly)
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { BRAND, logoSvg } from '../src/logo.ts';

function png(file: string, svg: string, size: number) {
  const out = new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
  writeFileSync(new URL(`../assets/${file}`, import.meta.url), out);
  console.log('wrote', file);
}

png('icon.png', logoSvg({ background: BRAND.yellow, padding: 30 }), 1024);
png('../store/icon-512.png', logoSvg({ background: BRAND.yellow, padding: 30 }), 512); // Google Play listing
png('favicon.png', logoSvg({ background: BRAND.yellow, padding: 8 }), 96);
png('splash-icon.png', logoSvg({ padding: 10 }), 1024);
// Android adaptive icon: the mark must sit inside the central safe zone.
png('android-icon-foreground.png', logoSvg({ padding: 60 }), 1024);
png('android-icon-background.png', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="${BRAND.yellow}"/></svg>`, 1024);
png('android-icon-monochrome.png', logoSvg({ padding: 60, mono: true }), 1024);
