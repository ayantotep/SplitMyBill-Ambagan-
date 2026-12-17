// Expense categories, each with a hand-drawn doodle in the receipt style
// (ink outline, yellow highlighter fill), plus a guess from the expense title.
export const CATEGORIES = ['food', 'drinks', 'coffee', 'transport', 'stay', 'groceries', 'fun', 'shopping', 'other'] as const;
export type Category = (typeof CATEGORIES)[number];

// Brand colours (same as BRAND in logo.ts; kept inline so scripts can import this file directly).
const I = '#1F2A44';
const Y = '#FFE45C';
const P = '#FFFDF7';
const R = '#D7263D';

// Drawn on a 48×48 grid.
const SHAPES: Record<Category, string> = {
  food: `
    <path d="M30 4 L22 22 M37 6 L26 22" stroke="${I}"/>
    <path d="M6 24 H42 C42 34 34 41 24 41 C14 41 6 34 6 24 Z" fill="${Y}" stroke="${I}"/>
    <path d="M17 44 H31" stroke="${I}"/>
    <path d="M12 29 C15 33 19 35 23 35" stroke="${I}" stroke-width="1.6"/>`,
  drinks: `
    <rect x="10" y="15" width="22" height="27" rx="3" fill="${Y}" stroke="${I}"/>
    <path d="M32 20 H37 A4 4 0 0 1 41 24 V31 A4 4 0 0 1 37 35 H32" fill="none" stroke="${I}"/>
    <path d="M8 17 C7 11 12 9 15 11 C17 6 24 6 26 10 C29 8 34 10 33 16 Z" fill="${P}" stroke="${I}"/>
    <path d="M16 23 V36 M22 23 V36 M28 23 V36" stroke="${I}" stroke-width="1.6"/>`,
  coffee: `
    <path d="M17 6 C14 10 20 12 17 16 M25 6 C22 10 28 12 25 16" stroke="${I}" stroke-width="1.8"/>
    <path d="M9 20 H35 V31 A9 9 0 0 1 26 40 H18 A9 9 0 0 1 9 31 Z" fill="${Y}" stroke="${I}"/>
    <path d="M35 23 H38 A4 4 0 0 1 38 31 H35" fill="none" stroke="${I}"/>
    <path d="M5 44 H39" stroke="${I}"/>`,
  transport: `
    <path d="M5 31 V25 L11 15 H33 L40 25 H42 A2 2 0 0 1 44 27 V31 A3 3 0 0 1 41 34 H8 A3 3 0 0 1 5 31 Z" fill="${Y}" stroke="${I}"/>
    <path d="M14 24 L17 18 H22 V24 Z M26 18 H31 L35 24 H26 Z" fill="${P}" stroke="${I}" stroke-width="1.8"/>
    <circle cx="14" cy="34" r="4.5" fill="${P}" stroke="${I}"/>
    <circle cx="35" cy="34" r="4.5" fill="${P}" stroke="${I}"/>`,
  stay: `
    <path d="M35 5 A7 7 0 1 0 43 14 A6 6 0 0 1 35 5 Z" fill="${Y}" stroke="${I}" stroke-width="1.8"/>
    <rect x="6" y="27" width="36" height="7" fill="${Y}" stroke="${I}"/>
    <rect x="9" y="20" width="11" height="7" rx="2.5" fill="${P}" stroke="${I}"/>
    <path d="M6 42 V14 M42 42 V27 M6 34 H42" stroke="${I}"/>`,
  groceries: `
    <path d="M3 8 H9 L15 32 H37" fill="none" stroke="${I}"/>
    <path d="M11 15 H43 L39 28 H14 Z" fill="${Y}" stroke="${I}"/>
    <path d="M24 15 L22 8 M30 15 L33 7" stroke="${R}" stroke-width="2.2"/>
    <circle cx="18" cy="39" r="3.5" fill="${P}" stroke="${I}"/>
    <circle cx="34" cy="39" r="3.5" fill="${P}" stroke="${I}"/>`,
  fun: `
    <path d="M5 13 H43 V20 A4 4 0 0 0 43 28 V35 H5 V28 A4 4 0 0 0 5 20 Z" fill="${Y}" stroke="${I}"/>
    <path d="M31 14 V34" stroke="${I}" stroke-width="1.8" stroke-dasharray="3 3"/>
    <path d="M18 16.5 L20.3 21.5 L25.5 22 L21.5 25.5 L22.8 30.5 L18 27.8 L13.2 30.5 L14.5 25.5 L10.5 22 L15.7 21.5 Z" fill="${R}" stroke="${I}" stroke-width="1.5"/>`,
  shopping: `
    <path d="M9 16 H39 L36 43 H12 Z" fill="${Y}" stroke="${I}"/>
    <path d="M17 20 V12 A7 7 0 0 1 31 12 V20" fill="none" stroke="${I}"/>
    <path d="M20 31 L23 34 L29 27" stroke="${R}" stroke-width="2.2"/>`,
  other: `
    <path d="M11 5 H37 V43 L33 40 L29 43 L25 40 L21 43 L17 40 L13 43 L11 41 Z" fill="${P}" stroke="${I}"/>
    <rect x="15" y="11" width="18" height="6" fill="${Y}"/>
    <path d="M16 14 H32 M16 21 H32 M16 27 H27 M16 34 H32" stroke="${I}" stroke-width="1.8"/>`,
};

export function doodleSvg(c: Category): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><g fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${SHAPES[c]}</g></svg>`;
}

// Keywords in English, Filipino and a few common brands. First match wins, so
// "Bar tab" is drinks and "Beer and pizza" is drinks too.
const GUESSES: [Category, RegExp][] = [
  ['drinks', /\b(beers?|bar|drinks?|inom|inuman|alak|wine|cocktails?|shots?|pub|soju|cerveza|tagay)\b/],
  ['coffee', /\b(coffee|caf[eé]|kape|starbucks|latte|tea|milk ?tea|boba)\b/],
  ['stay', /\b(hotel|airbnb|hostel|resort|room|lodging|stay|inn|condo|cabin|accommodation)\b/],
  ['transport', /\b(taxi|grab|uber|gas|fuel|gasolina|toll|bus|train|mrt|lrt|jeep(ney)?|tricycle|parking|flights?|plane|ferry|boat|van|car|fare|pamasahe)\b/],
  ['groceries', /\b(grocery|groceries|supermarket|market|palengke|7-?eleven|ministop|sari-sari)\b/],
  ['fun', /\b(tickets?|movies?|cinema|karaoke|videoke|ktv|museum|tours?|entrance|park|games?|bowling|concert|show|activity|island hopping|diving|snorkel(ing)?)\b/],
  ['shopping', /\b(shop(ping)?|mall|souvenirs?|pasalubong|clothes|gifts?)\b/],
  ['food', /\b(dinner|lunch|breakfast|brunch|meal|food|eat|kain|kainan|pizza|pasta|samgyup(sal)?|resto|restaurant|burgers?|bbq|grill|sushi|ramen|merienda|almusal|hapunan|tanghalian|snacks?|jollibee|mcdo|kfc|chicken|lechon|buffet)\b/],
];

export function guessCategory(title: string): Category {
  const s = title.toLowerCase();
  return GUESSES.find(([, re]) => re.test(s))?.[0] ?? 'other';
}
