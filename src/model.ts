// Data model. All money is stored as integer cents to avoid rounding drift.
import { guessCategory, type Category } from './categories';

export type SplitMode = 'equal' | 'exact' | 'percent' | 'shares' | 'itemized';

export interface Member {
  id: string;
  name: string;
}

export interface Item {
  id: string;
  name: string;
  amount: number; // cents
  memberIds: string[]; // who shares this item (split equally among them)
}

export interface Expense {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  currency: string; // ISO code, e.g. "PHP"
  amount: number; // cents, final total in `currency`
  paidBy: string; // member id
  mode: SplitMode;
  participants: string[]; // 'equal' mode: who splits it
  values: Record<string, number>; // exact: cents, percent: %, shares: weight
  items: Item[]; // 'itemized' mode
  taxPct: number; // itemized extras, applied to the item subtotal
  servicePct: number;
  tip: number; // cents
  note?: string;
  category?: Category; // missing on older expenses: guessed from the title
}

export const categoryOf = (e: Pick<Expense, 'category' | 'title'>): Category => e.category ?? guessCategory(e.title);

export interface Payment {
  id: string;
  from: string;
  to: string;
  amount: number; // cents in the group's home currency
  date: string;
}

export interface Group {
  id: string;
  name: string;
  homeCurrency: string;
  members: Member[];
  rates: Record<string, number>; // 1 unit of currency = rate × homeCurrency
  expenses: Expense[];
  payments: Payment[];
  createdAt: string;
}

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export function today(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** "1,234.50" -> 123450. Returns NaN for empty/invalid input. */
export function toCents(text: string): number {
  const t = text.replace(/,/g, '').trim();
  if (!t) return NaN;
  const n = Number(t);
  return Number.isFinite(n) ? Math.round(n * 100) : NaN;
}

export function fromCents(cents: number): string {
  return (cents / 100).toFixed(2);
}

export function formatMoney(cents: number, currency: string): string {
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(cents / 100);
  } catch {
    return `${currency} ${fromCents(cents)}`;
  }
}

export function memberName(group: Group, id: string): string {
  return group.members.find((m) => m.id === id)?.name ?? '(removed)';
}
