// Export a group as a PDF summary or an Excel workbook, then open the share sheet.
import { File, Paths } from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';
import * as XLSX from 'xlsx';
import { formatMoney, memberName, type Expense, type Group } from './model';
import { groupStats, rateFor, settleUp, shares } from './split';

const MODE_LABEL: Record<Expense['mode'], string> = {
  equal: 'Equally',
  exact: 'Exact amounts',
  percent: 'By percent',
  shares: 'By shares',
  itemized: 'Itemized',
};

const fileBase = (g: Group) => (g.name.replace(/[^\w\- ]+/g, '').trim() || 'group').replace(/\s+/g, '-');

const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function sortedExpenses(g: Group) {
  return [...g.expenses].sort((a, b) => a.date.localeCompare(b.date));
}

export function summaryHtml(g: Group): string {
  const cur = g.homeCurrency;
  const money = (c: number) => esc(formatMoney(c, cur));
  const name = (id: string) => esc(memberName(g, id));
  const s = groupStats(g);
  const transfers = settleUp(s.net);

  const memberRows = g.members
    .map(
      (m) => `<tr><td>${esc(m.name)}</td><td class="n">${money(s.paid[m.id] ?? 0)}</td>
      <td class="n">${money(s.spent[m.id] ?? 0)}</td>
      <td class="n ${(s.net[m.id] ?? 0) < 0 ? 'neg' : 'pos'}">${money(s.net[m.id] ?? 0)}</td></tr>`,
    )
    .join('');

  const transferRows = transfers.length
    ? transfers.map((t) => `<li><b>${name(t.from)}</b> pays <b>${name(t.to)}</b> ${money(t.amount)}</li>`).join('')
    : '<li>Everyone is settled up.</li>';

  const expenseRows = sortedExpenses(g)
    .map((e) => {
      const split = Object.entries(shares(e))
        .map(([id, c]) => `${name(id)} ${esc(formatMoney(c, e.currency))}`)
        .join(', ');
      return `<tr><td>${esc(e.date)}</td><td>${esc(e.title)}</td><td>${name(e.paidBy)}</td>
        <td class="n">${esc(formatMoney(e.amount, e.currency))}</td><td>${MODE_LABEL[e.mode]}: ${split}</td></tr>`;
    })
    .join('');

  const paymentRows = g.payments
    .map((p) => `<li>${esc(p.date)}: ${name(p.from)} paid ${name(p.to)} ${money(p.amount)}</li>`)
    .join('');

  const rates = Object.entries(g.rates)
    .filter(([c]) => c !== cur)
    .map(([c, r]) => `1 ${esc(c)} = ${r} ${esc(cur)}`)
    .join(' · ');

  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(g.name)}</title><style>
    body{font-family:-apple-system,Segoe UI,Roboto,sans-serif;color:#1f2937;padding:24px;font-size:12px}
    h1{margin:0 0 4px;font-size:22px} h2{font-size:15px;margin:22px 0 8px;color:#0f766e}
    table{border-collapse:collapse;width:100%} th,td{border-bottom:1px solid #e5e7eb;padding:6px;text-align:left;vertical-align:top}
    th{background:#f3f4f6} .n{text-align:right;white-space:nowrap} .neg{color:#b91c1c} .pos{color:#047857}
    .muted{color:#6b7280} li{margin:4px 0}
  </style></head><body>
  <h1>${esc(g.name)}</h1>
  <div class="muted">Total spent ${money(s.total)} · ${g.members.length} people · exported ${esc(new Date().toLocaleString())}</div>
  ${rates ? `<div class="muted">Exchange rates: ${rates}</div>` : ''}
  <h2>Who pays whom</h2><ul>${transferRows}</ul>
  <h2>Balances (${esc(cur)})</h2>
  <table><tr><th>Person</th><th class="n">Paid</th><th class="n">Share</th><th class="n">Balance</th></tr>${memberRows}</table>
  <h2>Expenses</h2>
  <table><tr><th>Date</th><th>What</th><th>Paid by</th><th class="n">Amount</th><th>Split</th></tr>${expenseRows}</table>
  ${paymentRows ? `<h2>Payments made</h2><ul>${paymentRows}</ul>` : ''}
  </body></html>`;
}

export function summaryWorkbook(g: Group): XLSX.WorkBook {
  const cur = g.homeCurrency;
  const s = groupStats(g);
  const d = (c: number) => c / 100; // cents -> number for Excel
  const name = (id: string) => memberName(g, id);
  const wb = XLSX.utils.book_new();

  const summary = [
    [g.name],
    ['Home currency', cur],
    ['Total spent', d(s.total)],
    [],
    ['Person', 'Paid', 'Share', 'Balance (+ is owed, − owes)'],
    ...g.members.map((m) => [m.name, d(s.paid[m.id] ?? 0), d(s.spent[m.id] ?? 0), d(s.net[m.id] ?? 0)]),
    [],
    ['Who pays whom', 'To', `Amount (${cur})`],
    ...settleUp(s.net).map((t) => [name(t.from), name(t.to), d(t.amount)]),
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(summary), 'Summary');

  const expenses = [
    ['Date', 'Description', 'Paid by', 'Currency', 'Amount', 'Rate', `Amount (${cur})`, 'Split', ...g.members.map((m) => `${m.name} share`)],
    ...sortedExpenses(g).map((e) => {
      const sh = shares(e);
      return [
        e.date, e.title, name(e.paidBy), e.currency, d(e.amount), rateFor(g, e.currency),
        d(Math.round(e.amount * rateFor(g, e.currency))), MODE_LABEL[e.mode],
        ...g.members.map((m) => d(sh[m.id] ?? 0)),
      ];
    }),
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(expenses), 'Expenses');

  const items = [
    ['Expense', 'Item', 'Currency', 'Price', 'Shared by'],
    ...g.expenses.flatMap((e) =>
      e.mode === 'itemized'
        ? e.items.map((it) => [e.title, it.name, e.currency, d(it.amount), it.memberIds.map(name).join(', ')])
        : [],
    ),
  ];
  if (items.length > 1) XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(items), 'Items');

  if (g.payments.length) {
    const payments = [['Date', 'From', 'To', `Amount (${cur})`], ...g.payments.map((p) => [p.date, name(p.from), name(p.to), d(p.amount)])];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(payments), 'Payments');
  }
  return wb;
}

function freshCacheFile(filename: string): File {
  const f = new File(Paths.cache, filename);
  if (f.exists) f.delete();
  return f;
}

export async function exportPdf(g: Group): Promise<void> {
  const html = summaryHtml(g);
  if (Platform.OS === 'web') {
    await Print.printAsync({ html }); // browser print dialog → "Save as PDF"
    return;
  }
  const { uri } = await Print.printToFileAsync({ html });
  const dest = freshCacheFile(`${fileBase(g)}.pdf`);
  new File(uri).move(dest);
  await Sharing.shareAsync(dest.uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: g.name });
}

export async function exportExcel(g: Group): Promise<void> {
  const wb = summaryWorkbook(g);
  const filename = `${fileBase(g)}.xlsx`;
  if (Platform.OS === 'web') {
    XLSX.writeFile(wb, filename);
    return;
  }
  const data: ArrayBuffer = XLSX.write(wb, { type: 'array', bookType: 'xlsx' });
  const file = freshCacheFile(filename);
  file.create();
  file.write(new Uint8Array(data));
  await Sharing.shareAsync(file.uri, {
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    UTI: 'org.openxmlformats.spreadsheetml.sheet',
    dialogTitle: g.name,
  });
}
