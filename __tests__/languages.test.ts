import { summaryHtml, summaryWorkbook } from '../src/export';
import { de } from '../src/i18n/de';
import { en, type Strings } from '../src/i18n/en';
import { es } from '../src/i18n/es';
import { fil } from '../src/i18n/fil';
import { fr } from '../src/i18n/fr';
import { hi } from '../src/i18n/hi';
import { th } from '../src/i18n/th';
import { id } from '../src/i18n/id';
import { ja } from '../src/i18n/ja';
import { ko } from '../src/i18n/ko';
import { pt } from '../src/i18n/pt';
import { tl } from '../src/i18n/tl';
import { vi } from '../src/i18n/vi';
import { zh } from '../src/i18n/zh';
import type { Group } from '../src/model';

const all: Record<string, Strings> = { en, tl, fil, es, pt, fr, de, id, vi, th, hi, zh, ja, ko };

const g: Group = {
  id: 'g', name: 'Trip', homeCurrency: 'PHP', rates: {}, createdAt: '2026-12-17',
  members: [{ id: 'a', name: 'Ana' }, { id: 'b', name: 'Ben' }],
  expenses: [{ id: 'e', title: 'Dinner', date: '2026-12-17', currency: 'PHP', amount: 1000, paidBy: 'a', mode: 'equal', participants: ['a', 'b'], values: {}, items: [], taxPct: 0, servicePct: 0, tip: 0 }],
  payments: [{ id: 'p', from: 'b', to: 'a', amount: 500, date: '2026-12-17' }],
};

function texts(o: unknown, path: string, out: [string, string][]) {
  if (typeof o === 'string') out.push([path, o]);
  else if (typeof o === 'function') out.push([path, String(o(2, 'x', 'y'))]);
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) texts(v, `${path}.${k}`, out);
}

test.each(Object.entries(all))('%s: every text is filled in and exports work', (_code, t) => {
  const out: [string, string][] = [];
  texts(t, '', out);
  for (const [path, s] of out) expect([path, s.trim().length > 0]).toEqual([path, true]);
  expect(summaryHtml(g, t)).toContain(t.group.paidStamp);
  expect(summaryWorkbook(g, t).SheetNames).toEqual([t.report.sheetSummary, t.report.sheetExpenses, t.report.sheetPayments]);
});