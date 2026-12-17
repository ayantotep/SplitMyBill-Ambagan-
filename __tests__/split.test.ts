import * as XLSX from 'xlsx';
import { summaryHtml, summaryWorkbook } from '../src/export';
import { tl } from '../src/i18n/tl';
import type { Expense, Group } from '../src/model';
import { allocate, groupStats, itemizedTotal, settleUp, shares, splitError } from '../src/split';

const base: Expense = {
  id: 'e', title: 'Dinner', date: '2026-12-17', currency: 'PHP', amount: 0, paidBy: 'john',
  mode: 'equal', participants: [], values: {}, items: [], taxPct: 0, servicePct: 0, tip: 0,
};
const sum = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0);

test('allocate never loses or adds a cent', () => {
  const out = allocate(1000, { a: 1, b: 1, c: 1 });
  expect(sum(out)).toBe(1000);
  expect(Object.values(out).sort()).toEqual([333, 333, 334]);
  expect(sum(allocate(-1000, { a: 1, b: 2 }))).toBe(-1000);
});

test('John pays a meal split by 3 of 5 people', () => {
  const e = { ...base, amount: 90000, participants: ['john', 'ana', 'ben'] };
  expect(shares(e)).toEqual({ john: 30000, ana: 30000, ben: 30000 });
});

test('percent, shares and exact modes', () => {
  expect(shares({ ...base, mode: 'percent', amount: 10000, values: { a: 50, b: 25, c: 25 } })).toEqual({ a: 5000, b: 2500, c: 2500 });
  expect(shares({ ...base, mode: 'shares', amount: 9000, values: { a: 2, b: 1 } })).toEqual({ a: 6000, b: 3000 });
  expect(splitError({ ...base, mode: 'exact', amount: 10000, values: { a: 6000, b: 3000 } })).toMatch(/unassigned/);
  expect(splitError({ ...base, mode: 'exact', amount: 10000, values: { a: 6000, b: 3000 } }, tl.errors)).toBe('10.00 still unassigned. (Kulang pa ng 10.00.)');
  expect(splitError({ ...base, mode: 'percent', amount: 10000, values: { a: 60, b: 30 } })).toMatch(/100%/);
});

test('itemized split shares tax, service and tip by what each person ordered', () => {
  const items = [
    { id: '1', name: 'Steak', amount: 60000, memberIds: ['a'] },
    { id: '2', name: 'Pizza', amount: 40000, memberIds: ['a', 'b'] },
  ];
  const amount = itemizedTotal(items, 12, 10, 0); // 1000.00 * 1.22
  expect(amount).toBe(122000);
  const out = shares({ ...base, mode: 'itemized', amount, items, taxPct: 12, servicePct: 10 });
  expect(out).toEqual({ a: 97600, b: 24400 }); // 800/200 of subtotal
});

test('balances with foreign currency, payments and simplified settle up', () => {
  const g: Group = {
    id: 'g', name: 'Trip', homeCurrency: 'PHP', createdAt: '', rates: { USD: 56 },
    members: ['a', 'b', 'c'].map((id) => ({ id, name: id })),
    expenses: [
      { ...base, paidBy: 'a', amount: 30000, participants: ['a', 'b', 'c'] }, // a paid 300 PHP
      { ...base, id: 'e2', paidBy: 'b', currency: 'USD', amount: 1000, participants: ['b', 'c'] }, // b paid $10 = 560 PHP
    ],
    payments: [],
  };
  const s = groupStats(g);
  expect(s.total).toBe(30000 + 56000);
  expect(s.net).toEqual({ a: 20000, b: 18000, c: -38000 });
  expect(sum(s.net)).toBe(0);
  expect(settleUp(s.net)).toEqual([
    { from: 'c', to: 'a', amount: 20000 },
    { from: 'c', to: 'b', amount: 18000 },
  ]);

  g.payments.push({ id: 'p', from: 'c', to: 'a', amount: 20000, date: '' });
  expect(settleUp(groupStats(g).net)).toEqual([{ from: 'c', to: 'b', amount: 18000 }]);

  // Exports
  const wb = summaryWorkbook(g);
  expect(wb.SheetNames).toEqual(['Summary', 'Expenses', 'Payments']);
  const rows = XLSX.utils.sheet_to_json<unknown[]>(wb.Sheets.Expenses, { header: 1 });
  expect(rows[2]).toEqual(['2026-12-17', 'Dinner', 'b', 'USD', 10, 56, 560, 'Equal', 0, 5, 5]);
  const html = summaryHtml({ ...g, name: 'Trip <script>' });
  expect(html).toContain('Trip &lt;script&gt;');
  expect(html).toMatch(/<b>c<\/b> pays <b>b<\/b>/);
  expect(summaryHtml(g, tl)).toMatch(/<b>c<\/b> pays \(magbabayad kay\) <b>b<\/b>/);
  expect(summaryHtml(g, tl)).toMatch(/CERTIFIED<\/small><b>BAYAD NA<\/b>/);
  expect(summaryWorkbook(g, tl).SheetNames).toEqual(['Summary (Buod)', 'Expenses (Gastos)', 'Payments (Bayaran)']);
});
