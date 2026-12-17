// Filipino (Tagalog).
import type { Strings } from './en';

export const fil: Strings = {
  common: { back: 'balik', save: 'I-save', cancel: 'Huwag na', delete: 'Burahin', edit: 'i-edit', remove: 'tanggalin', add: 'Idagdag', undo: 'ibalik', total: 'KABUUAN' },
  language: { title: 'Wika', help: 'Piliin ang wika ng mga button at mensahe. Walang magbabago sa mga lakad at halaga mo.' },
  modes: { equal: 'Pantay', exact: 'Eksakto', percent: '%', shares: 'Hati', itemized: 'Kada item' },
  categories: { title: 'Anong klase?', food: 'Kain', drinks: 'Inom', coffee: 'Kape', transport: 'Pamasahe', stay: 'Tulugan', groceries: 'Grocery', fun: 'Gala', shopping: 'Pamimili', other: 'Iba pa' },
  home: {
    newGroup: '+ Bagong lakad',
    emptyTitle: 'Wala pang lakad.',
    emptyBody: 'Gumawa ng lakad para sa kainan, gala o biyahe. Ilista kung sino ang nag-abono, kami na ang bahala sa hatian.',
    expenseCount: (n) => `${n} gastos`,
    settledStamp: 'QUITS',
  },
  groupEdit: {
    newTitle: 'Bagong lakad', editTitle: 'I-edit ang lakad', name: 'Anong lakad?', namePlaceholder: 'hal. Samgyup Biyernes, Baguio trip',
    currency: 'Pera (dito ipapakita ang singilan)', currencyWarn: 'Hindi nako-convert ang mga palitan kapag binago ang pera. Silipin sa ibaba.',
    people: 'Mga kasama', inUse: 'may gastos', addPlaceholder: 'Sino pa ang kasama?', rates: 'Palitan ng pera',
    ratesHelp: (cur) => `Pang-convert ng mga dayuhang gastos papuntang ${cur}.`,
    deleteGroup: 'Burahin ang lakad', deleteTitle: 'Burahin ang lakad?',
    deleteMessage: (name) => `Mabubura sa device na ito ang "${name}" at lahat ng gastos nito.`,
    needName: 'Lagyan ng pangalan ang lakad.', needCurrency: '3 letra ang code ng pera, hal. PHP, USD, JPY.', needTwo: 'Kailangan ng kahit dalawang tao. Walang KKB nang mag-isa!',
  },
  group: {
    notFound: 'Wala na', notFoundMessage: 'Nabura na ang lakad na ito.', addExpense: '+ Dagdag gastos', totalSpent: 'Kabuuang gastos',
    tabExpenses: (n) => `Gastos (${n})`, tabBalances: 'Singilan', noExpenses: 'Wala pang gastos. I-tap ang "Dagdag gastos".',
    paidSplit: (payer, n, mode) => `${payer} ang nag-abono · hati sa ${n} (${mode})`,
    settled: 'quits', legend: '+ may babalik · − may utang pa', whoPaysWhom: 'Sino ang magbabayad kanino', pays: 'magbabayad kay',
    markPaid: 'Bayad na!', allSettledStamp: 'QUITS NA!', allSettledMessage: 'Bayad na ang lahat. Walang iwanan! 🎉', paymentsMade: 'Mga nabayaran',
    paidStamp: 'BAYAD NA', certified: 'CERTIFIED', undoTitle: 'Ibalik ang bayad?', undoMessage: 'Babalik ito sa listahan ng utang.', undoConfirm: 'Ibalik',
    exportTitle: 'Ipadala ang resibo', exportFailed: 'Hindi na-export',
  },
  expense: {
    newTitle: 'Bagong gastos', editTitle: 'I-edit ang gastos', what: 'Para saan?', whatPlaceholder: 'hal. Samgyup sa Kapitolyo', amount: 'Magkano?',
    currency: 'Pera', date: 'Kailan?', rate: (code, home) => `Palitan: 1 ${code} = ? ${home}`, ratePlaceholder: 'hal. 56.20',
    whoPaid: 'Sino ang nag-abono?', howSplit: 'Paano hahatiin?', tapToggle: 'I-tap para isama o tanggalin.', everyone: 'Lahat!',
    hintExact: 'Ilagay kung magkano ang sa bawat isa.', hintPercent: 'Dapat 100 ang kabuuan ng porsyento.', hintShares: 'hal. 2 para sa doble ang kain. Iwang blangko para hindi isama.',
    itemPlaceholder: 'Ano ang inorder?', pricePlaceholder: 'Presyo', whoHadIt: 'Sino ang kumain/uminom nito?', removeItem: 'tanggalin ang item', addItem: '+ Dagdag item',
    tax: 'Buwis %', service: 'Service %', tip: 'Tip', extrasNote: 'Ang buwis, service at tip ay hati ayon sa order ng bawat isa.',
    eachShare: 'Ambag ng bawat isa', deleteExpense: 'Burahin ang gastos', deleteTitle: 'Burahin ang gastos?', deleteMessage: (title) => `Mabubura ang "${title}".`,
  },
  errors: {
    noTitle: 'Para saan ito?', noPayer: 'Piliin kung sino ang nag-abono.', noAmount: 'Lagyan ng halaga.', noParticipants: 'Pumili ng kahit isang kasali.',
    exactShort: (v) => `Kulang pa ng ${v}.`, exactOver: (v) => `Sobra ng ${v}.`, percentTotal: (v) => `${v}% ang kabuuan, dapat 100%.`,
    noShares: 'Bigyan ng hati ang kahit isa.', noItems: 'Magdagdag ng kahit isang item.', itemNoPrice: (name) => `Lagyan ng presyo ang "${name}".`,
    itemNoMembers: (name) => `Sino ang kasali sa "${name}"?`, badCurrency: '3 letra ang code ng pera.', badDate: 'Ganito dapat ang petsa: 2026-12-31.',
    needRate: (code) => `Ilagay ang palitan para sa ${code}.`,
  },
  report: {
    people: (n) => `${n} tao`, rates: 'Palitan ng pera', whoPaysWhom: 'SINO ANG MAGBABAYAD KANINO', allSettled: 'QUITS NA!', balances: 'BALANSE',
    expenses: 'MGA GASTOS', payments: 'MGA NABAYARAN', person: 'Tao', paid: 'Inabono', share: 'Ambag', balance: 'Balanse',
    balanceNote: 'Balanse (+ may babalik, − may utang)', date: 'Petsa', what: 'Para saan', paidBy: 'Nag-abono', amount: 'Halaga', rate: 'Palitan',
    split: 'Hatian', item: 'Item', sharedBy: 'Kasali', from: 'Mula kay', to: 'Para kay', homeCurrency: 'Pangunahing pera', totalSpent: 'Kabuuang gastos',
    thanks: 'salamat sa ambag!', sheetSummary: 'Buod', sheetExpenses: 'Gastos', sheetItems: 'Items', sheetPayments: 'Bayaran',
  },
};
