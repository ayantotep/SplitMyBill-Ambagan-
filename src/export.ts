// Export a group as a PDF summary or an Excel workbook, then open the share sheet.
import { File, Paths } from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';
import * as XLSX from 'xlsx';
import { en, type Strings } from './i18n/en';
import { thumbsUpSvg } from './logo';
import { doodleSvg } from './categories';
import { categoryOf, formatMoney, memberName, type Group } from './model';
import { groupStats, rateFor, settleUp, shares } from './split';

const fileBase = (g: Group) => (g.name.replace(/[^\w\- ]+/g, '').trim() || 'group').replace(/\s+/g, '-');

const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function sortedExpenses(g: Group) {
  return [...g.expenses].sort((a, b) => a.date.localeCompare(b.date));
}

export function summaryHtml(g: Group, t: Strings = en): string {
  const r = t.report;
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
    ? transfers.map((tr) => `<li><b>${name(tr.from)}</b> ${esc(t.group.pays)} <b>${name(tr.to)}</b> <span class="n">${money(tr.amount)}</span></li>`).join('')
    : `<li class="stamp">${esc(r.allSettled)}</li>`;

  const expenseRows = sortedExpenses(g)
    .map((e) => {
      const split = Object.entries(shares(e))
        .map(([id, c]) => `${name(id)} ${esc(formatMoney(c, e.currency))}`)
        .join(', ');
      return `<tr><td class="d">${esc(e.date)}</td><td class="w"><span class="dd">${doodleSvg(categoryOf(e))}</span>${esc(e.title)}</td><td class="by" data-l="${esc(r.paidBy)}">${name(e.paidBy)}</td>
        <td class="n">${esc(formatMoney(e.amount, e.currency))}</td><td class="sp">${esc(t.modes[e.mode])}: ${split}</td></tr>`;
    })
    .join('');

  const paymentRows = g.payments
    .map((p) => `<li>${esc(p.date)}: ${name(p.from)} → ${name(p.to)} ${money(p.amount)} <span class="paid"><span class="in">${thumbsUpSvg()}<span><small>✓ ${esc(t.group.certified)}</small><b>${esc(t.group.paidStamp)}</b></span></span></span></li>`)
    .join('');

  const rates = Object.entries(g.rates)
    .filter(([c]) => c !== cur)
    .map(([c, rate]) => `1 ${esc(c)} = ${rate} ${esc(cur)}`)
    .join(' · ');

  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(g.name)}</title><style>
    body{font-family:"Courier New",Courier,monospace;color:#1F2A44;background:#EEE8DA;padding:24px;font-size:12px}
    .paper{background:#FFFDF7;max-width:720px;margin:0 auto;padding:28px 32px;border-top:3px dashed #D6CEBC;border-bottom:3px dashed #D6CEBC}
    .brand{font-size:13px;letter-spacing:6px;text-align:center;color:#7A7F8C}
    h1{margin:6px 0 4px;font-size:24px;text-align:center} h2{font-size:14px;margin:22px 0 8px;letter-spacing:2px;border-bottom:1px dashed #1F2A44;padding-bottom:4px}
    table{border-collapse:collapse;width:100%} th,td{border-bottom:1px dotted #D6CEBC;padding:5px 4px;text-align:left;vertical-align:top}
    th+th,td+td{padding-left:14px} th{font-weight:bold} .n{text-align:right;white-space:nowrap} .d{white-space:nowrap} .neg{color:#D7263D} .pos{color:#1A8F5A}
    .muted{color:#7A7F8C;text-align:center} ul{padding-left:18px} li{margin:5px 0}
    .stamp{list-style:none;display:inline-block;border:3px solid #D7263D;color:#D7263D;font-weight:bold;font-size:22px;letter-spacing:3px;padding:2px 12px;transform:rotate(-8deg);margin:8px 0 8px -18px}
    .paid{display:inline-block;vertical-align:middle;border:2px solid #D7263D;border-radius:4px;padding:1px;color:#D7263D;transform:rotate(-5deg);margin-left:6px}
    .paid .in{display:flex;align-items:center;gap:3px;border:1px solid #D7263D;border-radius:2px;padding:0 4px}
    .paid .in>span{display:flex;flex-direction:column;align-items:center;line-height:1}
    .paid small{font-size:6px;letter-spacing:1px;font-weight:bold}
    .paid b{color:#D7263D;font-size:10px;letter-spacing:1px}
    .paid svg{width:14px;height:14px}
    .dd svg{width:18px;height:18px;vertical-align:middle;margin-right:5px}
    mark{background:#FFE45C;color:inherit;padding:0 4px}
    @media screen and (max-width:600px){
      body{padding:12px;margin:0;font-size:13px} .paper{padding:20px 14px}
      table:not(.ex){font-size:11px} table:not(.ex) :is(th,td){padding:5px 0 5px 6px;overflow-wrap:anywhere}
      .ex tr:first-child{display:none} .ex tr{display:grid;grid-template-columns:1fr auto;border-bottom:1px dotted #D6CEBC;padding:6px 0}
      .ex td{border:0;padding:2px 0} .ex .w{order:1;font-weight:bold} .ex .n{order:2;padding-left:14px} .ex .by{order:3} .ex .d{order:4;text-align:right} .ex .sp{order:5;grid-column:1/-1;color:#7A7F8C}
      .ex .by::before{content:attr(data-l) ": "}
    }
  </style></head><body><div class="paper">
  <div class="brand">* AMBAGAN *</div>
  <h1>${esc(g.name)}</h1>
  <div class="muted">${esc(t.common.total)} <mark>${money(s.total)}</mark> · ${esc(r.people(g.members.length))} · ${esc(new Date().toLocaleString())}</div>
  ${rates ? `<div class="muted">${esc(r.rates)}: ${rates}</div>` : ''}
  <h2>${esc(r.whoPaysWhom)}</h2><ul>${transferRows}</ul>
  <h2>${esc(r.balances)} (${esc(cur)})</h2>
  <table><tr><th>${esc(r.person)}</th><th class="n">${esc(r.paid)}</th><th class="n">${esc(r.share)}</th><th class="n">${esc(r.balance)}</th></tr>${memberRows}</table>
  <h2>${esc(r.expenses)}</h2>
  <table class="ex"><tr><th>${esc(r.date)}</th><th>${esc(r.what)}</th><th>${esc(r.paidBy)}</th><th class="n">${esc(r.amount)}</th><th>${esc(r.split)}</th></tr>${expenseRows}</table>
  ${paymentRows ? `<h2>${esc(r.payments)}</h2><ul>${paymentRows}</ul>` : ''}
  <p class="muted">- - - ${esc(r.thanks)} - - -</p>
  </div></body></html>`;
}

export function summaryWorkbook(g: Group, t: Strings = en): XLSX.WorkBook {
  const r = t.report;
  const cur = g.homeCurrency;
  const s = groupStats(g);
  const d = (c: number) => c / 100; // cents -> number for Excel
  const name = (id: string) => memberName(g, id);
  const wb = XLSX.utils.book_new();

  const summary = [
    [g.name],
    [r.homeCurrency, cur],
    [r.totalSpent, d(s.total)],
    [],
    [r.person, r.paid, r.share, r.balanceNote],
    ...g.members.map((m) => [m.name, d(s.paid[m.id] ?? 0), d(s.spent[m.id] ?? 0), d(s.net[m.id] ?? 0)]),
    [],
    [r.from, r.to, `${r.amount} (${cur})`],
    ...settleUp(s.net).map((tr) => [name(tr.from), name(tr.to), d(tr.amount)]),
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(summary), r.sheetSummary);

  const expenses = [
    [r.date, r.what, r.paidBy, t.expense.currency, r.amount, r.rate, `${r.amount} (${cur})`, r.split, ...g.members.map((m) => `${m.name}: ${r.share}`)],
    ...sortedExpenses(g).map((e) => {
      const sh = shares(e);
      return [
        e.date, e.title, name(e.paidBy), e.currency, d(e.amount), rateFor(g, e.currency),
        d(Math.round(e.amount * rateFor(g, e.currency))), t.modes[e.mode],
        ...g.members.map((m) => d(sh[m.id] ?? 0)),
      ];
    }),
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(expenses), r.sheetExpenses);

  const items = [
    [r.what, r.item, t.expense.currency, r.amount, r.sharedBy],
    ...g.expenses.flatMap((e) =>
      e.mode === 'itemized'
        ? e.items.map((it) => [e.title, it.name, e.currency, d(it.amount), it.memberIds.map(name).join(', ')])
        : [],
    ),
  ];
  if (items.length > 1) XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(items), r.sheetItems);

  if (g.payments.length) {
    const payments = [[r.date, r.from, r.to, `${r.amount} (${cur})`], ...g.payments.map((p) => [p.date, name(p.from), name(p.to), d(p.amount)])];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(payments), r.sheetPayments);
  }
  return wb;
}

function freshCacheFile(filename: string): File {
  const f = new File(Paths.cache, filename);
  if (f.exists) f.delete();
  return f;
}

export async function exportPdf(g: Group, t: Strings = en): Promise<void> {
  const html = summaryHtml(g, t);
  if (Platform.OS === 'web') {
    // expo-print ignores `html` on web and prints the app screen, so open the summary in a tab that prints itself.
    const page = html
      .replace('<head>', '<head><meta name="viewport" content="width=device-width, initial-scale=1">')
      .replace('</body>', '<script>onload = () => print()</script></body>');
    window.open(URL.createObjectURL(new Blob([page], { type: 'text/html' })));
    return;
  }
  const { uri } = await Print.printToFileAsync({ html });
  const dest = freshCacheFile(`${fileBase(g)}.pdf`);
  new File(uri).move(dest);
  await Sharing.shareAsync(dest.uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: g.name });
}

export async function exportExcel(g: Group, t: Strings = en): Promise<void> {
  const wb = summaryWorkbook(g, t);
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
