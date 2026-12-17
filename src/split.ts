// Pure split / balance math. No React here, so it is easy to unit test.
import type { Expense, Group, Item } from './model';

type Cents = Record<string, number>;

/**
 * Split `total` cents by `weights` so the parts always add up exactly to `total`
 * (largest-remainder method; leftover cents go to the biggest fractions).
 */
export function allocate(total: number, weights: Record<string, number>): Cents {
  if (total < 0) {
    const neg = allocate(-total, weights);
    for (const k of Object.keys(neg)) neg[k] = -neg[k];
    return neg;
  }
  const ids = Object.keys(weights).filter((id) => weights[id] > 0);
  const sum = ids.reduce((s, id) => s + weights[id], 0);
  const out: Cents = {};
  if (!ids.length || sum <= 0) return out;
  let assigned = 0;
  const fracs = ids.map((id) => {
    const exact = (total * weights[id]) / sum;
    const base = Math.floor(exact);
    out[id] = base;
    assigned += base;
    return { id, frac: exact - base };
  });
  fracs.sort((a, b) => b.frac - a.frac || (a.id < b.id ? -1 : 1));
  for (let i = 0; i < total - assigned; i++) out[fracs[i % fracs.length].id] += 1;
  return out;
}

const ones = (ids: string[]) => Object.fromEntries(ids.map((id) => [id, 1]));

/** Each member's item subtotal (items shared equally among their members). */
export function itemSubtotals(items: Item[]): Cents {
  const out: Cents = {};
  for (const it of items) {
    const parts = allocate(it.amount, ones(it.memberIds));
    for (const [id, c] of Object.entries(parts)) out[id] = (out[id] ?? 0) + c;
  }
  return out;
}

export function itemizedTotal(items: Item[], taxPct: number, servicePct: number, tip: number): number {
  const subtotal = items.reduce((s, it) => s + it.amount, 0);
  return Math.round(subtotal * (1 + (taxPct + servicePct) / 100)) + tip;
}

/** How much each member owes for this expense, in the expense's own currency (cents). */
export function shares(e: Expense): Cents {
  switch (e.mode) {
    case 'equal':
      return allocate(e.amount, ones(e.participants));
    case 'exact':
      return Object.fromEntries(Object.entries(e.values).filter(([, v]) => v > 0));
    case 'percent':
    case 'shares':
      return allocate(e.amount, e.values);
    case 'itemized':
      // Tax, service and tip are shared in proportion to what each person ordered.
      return allocate(e.amount, itemSubtotals(e.items));
  }
}

/** Returns a user-facing problem with the expense, or null if it is valid. */
export function splitError(e: Expense): string | null {
  if (!e.title.trim()) return "Para saan 'to? Lagyan ng description.";
  if (!e.paidBy) return 'Sino nag-abono?';
  if (!(e.amount > 0)) return 'Lagyan ng halaga.';
  const sum = (o: Record<string, number>) => Object.values(o).reduce((s, v) => s + (v > 0 ? v : 0), 0);
  switch (e.mode) {
    case 'equal':
      return e.participants.length ? null : 'Pumili ng kahit isang kasali.';
    case 'exact': {
      const diff = e.amount - sum(e.values);
      if (diff === 0) return null;
      return diff > 0 ? `Kulang pa ng ${(diff / 100).toFixed(2)}.` : `Sobra ng ${(-diff / 100).toFixed(2)}.`;
    }
    case 'percent': {
      const total = sum(e.values);
      return Math.abs(total - 100) < 0.001 ? null : `${+total.toFixed(3)}% ang total, dapat 100%.`;
    }
    case 'shares':
      return sum(e.values) > 0 ? null : 'Bigyan ng share ang kahit isa.';
    case 'itemized':
      if (!e.items.length) return 'Magdagdag ng kahit isang item.';
      for (const it of e.items) {
        if (!(it.amount > 0)) return `Lagyan ng presyo ang "${it.name || 'item'}".`;
        if (!it.memberIds.length) return `Sino kasali sa "${it.name || 'item'}"?`;
      }
      return null;
  }
}

export function rateFor(group: Group, currency: string): number {
  return currency === group.homeCurrency ? 1 : group.rates[currency] ?? 1;
}

export interface Stats {
  paid: Cents; // total each member paid for expenses (home currency)
  spent: Cents; // each member's share of expenses (home currency)
  net: Cents; // + means others owe them, − means they owe (after recorded payments)
  total: number; // group total spend (home currency)
}

export function groupStats(group: Group): Stats {
  const paid: Cents = {};
  const spent: Cents = {};
  const net: Cents = {};
  for (const m of group.members) paid[m.id] = spent[m.id] = net[m.id] = 0;
  const add = (o: Cents, id: string, v: number) => (o[id] = (o[id] ?? 0) + v);
  let total = 0;

  for (const e of group.expenses) {
    const home = Math.round(e.amount * rateFor(group, e.currency));
    total += home;
    add(paid, e.paidBy, home);
    add(net, e.paidBy, home);
    for (const [id, c] of Object.entries(allocate(home, shares(e)))) {
      add(spent, id, c);
      add(net, id, -c);
    }
  }
  for (const p of group.payments) {
    add(net, p.from, p.amount);
    add(net, p.to, -p.amount);
  }
  return { paid, spent, net, total };
}

export interface Transfer {
  from: string;
  to: string;
  amount: number;
}

/** "Simplify debts": settle all balances with at most n−1 payments. */
export function settleUp(net: Cents): Transfer[] {
  const creditors = Object.entries(net).filter(([, v]) => v > 0).map(([id, v]) => ({ id, v }));
  const debtors = Object.entries(net).filter(([, v]) => v < 0).map(([id, v]) => ({ id, v: -v }));
  creditors.sort((a, b) => b.v - a.v);
  debtors.sort((a, b) => b.v - a.v);
  const out: Transfer[] = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const amount = Math.min(debtors[i].v, creditors[j].v);
    out.push({ from: debtors[i].id, to: creditors[j].id, amount });
    debtors[i].v -= amount;
    creditors[j].v -= amount;
    if (debtors[i].v === 0) i++;
    if (creditors[j].v === 0) j++;
  }
  return out;
}
