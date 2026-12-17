// Export a group as a PDF summary or an Excel workbook, then open the share sheet.
import { File, Paths } from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';
import * as XLSX from 'xlsx';
import { formatMoney, memberName, type Expense, type Group } from './model';
import { groupStats, rateFor, settleUp, shares } from './split';

const MODE_LABEL: Record<Expense['mode'], string> = {
  equal: 'Pantay',
  exact: 'Eksakto',
  percent: 'Porsyento',
  shares: 'Shares',
  itemized: 'Per item',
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
    ? transfers.map((t) => `<li><b>${name(t.from)}</b> magbabayad kay <b>${name(t.to)}</b> <span class="n">${money(t.amount)}</span></li>`).join('')
    : '<li class="stamp">QUITS NA!</li>';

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
    .map((p) => `<li>${esc(p.date)}: ${name(p.from)} → ${name(p.to)} ${money(p.amount)} <span class="paid">BAYAD</span></li>`)
    .join('');

  const rates = Object.entries(g.rates)
    .filter(([c]) => c !== cur)
    .map(([c, r]) => `1 ${esc(c)} = ${r} ${esc(cur)}`)
    .join(' · ');

  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(g.name)}</title><style>
    body{font-family:"Courier New",Courier,monospace;color:#1F2A44;background:#EEE8DA;padding:24px;font-size:12px}
    .paper{background:#FFFDF7;max-width:720px;margin:0 auto;padding:28px 32px;border-top:3px dashed #D6CEBC;border-bottom:3px dashed #D6CEBC}
    .brand{font-size:13px;letter-spacing:6px;text-align:center;color:#7A7F8C}
    h1{margin:6px 0 4px;font-size:24px;text-align:center} h2{font-size:14px;margin:22px 0 8px;letter-spacing:2px;border-bottom:1px dashed #1F2A44;padding-bottom:4px}
    table{border-collapse:collapse;width:100%} th,td{border-bottom:1px dotted #D6CEBC;padding:5px 4px;text-align:left;vertical-align:top}
    th{font-weight:bold} .n{text-align:right;white-space:nowrap} .neg{color:#D7263D} .pos{color:#1A8F5A}
    .muted{color:#7A7F8C;text-align:center} ul{padding-left:18px} li{margin:5px 0}
    .stamp{list-style:none;display:inline-block;border:3px solid #D7263D;color:#D7263D;font-weight:bold;font-size:22px;letter-spacing:3px;padding:2px 12px;transform:rotate(-8deg);margin:8px 0 8px -18px}
    .paid{border:2px solid #D7263D;color:#D7263D;font-size:10px;font-weight:bold;padding:0 4px;letter-spacing:1px}
    mark{background:#FFE45C;color:inherit;padding:0 4px}
  </style></head><body><div class="paper">
  <div class="brand">* AMBAGAN *</div>
  <h1>${esc(g.name)}</h1>
  <div class="muted">TOTAL <mark>${money(s.total)}</mark> · ${g.members.length} tao · ${esc(new Date().toLocaleString())}</div>
  ${rates ? `<div class="muted">Palitan: ${rates}</div>` : ''}
  <h2>SINO MAGBABAYAD KANINO</h2><ul>${transferRows}</ul>
  <h2>BALANSE (${esc(cur)})</h2>
  <table><tr><th>Tao</th><th class="n">Inabono</th><th class="n">Ambag</th><th class="n">Balanse</th></tr>${memberRows}</table>
  <h2>MGA GASTOS</h2>
  <table><tr><th>Petsa</th><th>Para saan</th><th>Nag-abono</th><th class="n">Halaga</th><th>Hatian</th></tr>${expenseRows}</table>
  ${paymentRows ? `<h2>MGA NABAYARAN</h2><ul>${paymentRows}</ul>` : ''}
  <p class="muted">- - - salamat sa ambag! - - -</p>
  </div></body></html>`;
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
