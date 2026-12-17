// The Ambagan logo: a receipt torn into three strips (everyone's ambag), stamped "paid".
// Plain SVG string so the app (SvgXml) and the icon script (scripts/make-icons.ts) share one source.

export const BRAND = { ink: '#1F2A44', paper: '#FFFDF7', red: '#D7263D', yellow: '#FFE45C' };

function strip(x: number, w: number, top: number, bottom: number): string {
  const teeth = 3;
  const tw = w / teeth;
  let d = `M${x} ${top} H${x + w} V${bottom}`;
  for (let i = 0; i < teeth; i++) {
    const xr = x + w - i * tw;
    d += ` L${xr - tw / 2} ${bottom + 5} L${xr - tw} ${bottom}`;
  }
  return `${d} Z`;
}

/** Inked thumbprint, like a thumbmark signature on a resibo. */
export function thumbmarkSvg(color: string = BRAND.red): string {
  const rings = Array.from({ length: 7 }, (_, i) => {
    const rx = 2.5 + 2.3 * i;
    const ry = 3.5 + 3.1 * i;
    const dash = i % 2 ? `${6 + i} 1.8 ${3 + i} 1.3` : `${9 + i * 1.5} 1.5`;
    return `<ellipse cx="20" cy="26" rx="${rx}" ry="${ry}" fill="none" stroke="${color}" stroke-width="1.6" stroke-dasharray="${dash}" stroke-linecap="round"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 52"><g transform="rotate(-14 20 26)" opacity="0.85">${rings}</g></svg>`;
}

export interface LogoOptions {
  background?: string; // solid fill behind the mark (app icon); omit for transparent
  padding?: number; // space around the 120×120 mark, in mark units
  mono?: boolean; // single-colour version (Android themed icon)
}

export function logoSvg({ background, padding = 0, mono = false }: LogoOptions = {}): string {
  const ink = mono ? '#000' : BRAND.ink;
  const red = mono ? '#000' : BRAND.red;
  const paper = mono ? 'none' : BRAND.paper;
  const size = 120 + padding * 2;
  const w = 30;
  const strips = [
    { x: 9, rot: -9, dy: 6 },
    { x: 45, rot: 0, dy: 0 },
    { x: 81, rot: 9, dy: 6 },
  ]
    .map(({ x, rot, dy }, i) => {
      const highlight = i === 1 && !mono ? `<rect x="${x + 4}" y="62" width="${w - 8}" height="10" rx="2" fill="${BRAND.yellow}"/>` : '';
      return `<g transform="translate(0 ${dy}) rotate(${rot} ${x + w / 2} 55)">
        <path d="${strip(x, w, 16, 94)}" fill="${paper}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
        ${highlight}
        <path d="M${x + 7} 30 H${x + w - 7} M${x + 7} 42 H${x + w - 12} M${x + 7} 54 H${x + w - 9} M${x + 7} 67 H${x + w - 7}" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
      </g>`;
    })
    .join('');
  const stamp = `<g transform="rotate(-14 94 97)">
      <circle cx="94" cy="97" r="15" fill="${paper}" stroke="${red}" stroke-width="4"/>
      <path d="M87 97 l5 5 l9 -11" stroke="${red}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
  const bg = background ? `<rect x="${-padding}" y="${-padding}" width="${size}" height="${size}" fill="${background}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-padding} ${-padding} ${size} ${size}">${bg}${strips}${stamp}</svg>`;
}
