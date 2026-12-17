// Deutsch.
import type { Strings } from './en';

export const de: Strings = {
  common: { back: 'zurück', save: 'Speichern', cancel: 'Abbrechen', delete: 'Löschen', edit: 'bearbeiten', remove: 'entfernen', add: 'Hinzufügen', undo: 'rückgängig', total: 'GESAMT' },
  language: { title: 'Sprache', help: 'Wähle die Sprache für Schaltflächen und Meldungen. Deine Gruppen und Beträge bleiben gleich.' },
  modes: { equal: 'Gleich', exact: 'Genau', percent: '%', shares: 'Anteile', itemized: 'Nach Posten' },
  categories: { title: 'Welche Art?', food: 'Essen', drinks: 'Getränke', coffee: 'Kaffee', transport: 'Transport', stay: 'Unterkunft', groceries: 'Einkauf', fun: 'Freizeit', shopping: 'Shopping', other: 'Sonstiges' },
  home: {
    newGroup: '+ Neuer Ausflug',
    emptyTitle: 'Noch keine Ausflüge.',
    emptyBody: 'Leg einen für ein Essen, Treffen oder eine Reise an. Trag ein, wer bezahlt hat – wir teilen auf.',
    expenseCount: (n) => `${n} ${n === 1 ? 'Ausgabe' : 'Ausgaben'}`,
    settledStamp: 'BEGLICHEN',
  },
  groupEdit: {
    newTitle: 'Neuer Ausflug', editTitle: 'Ausflug bearbeiten', name: 'Welcher Ausflug?', namePlaceholder: 'z. B. Freitagsessen, Städtetrip',
    currency: 'Währung (Salden werden darin angezeigt)', currencyWarn: 'Das Ändern der Währung rechnet die Wechselkurse nicht um. Prüfe sie unten.',
    people: 'Personen', inUse: 'hat Ausgaben', addPlaceholder: 'Wer kommt noch mit?', rates: 'Wechselkurse',
    ratesHelp: (cur) => `Damit werden Ausgaben in Fremdwährung in ${cur} umgerechnet.`,
    deleteGroup: 'Ausflug löschen', deleteTitle: 'Ausflug löschen?',
    deleteMessage: (name) => `„${name}“ und alle Ausgaben werden von diesem Gerät gelöscht.`,
    needName: 'Gib dem Ausflug einen Namen.', needCurrency: 'Verwende einen 3-stelligen Währungscode, z. B. EUR, USD, CHF.', needTwo: 'Füge mindestens zwei Personen hinzu. Teilen braucht Gesellschaft!',
  },
  group: {
    notFound: 'Nicht gefunden', notFoundMessage: 'Dieser Ausflug wurde gelöscht.', addExpense: '+ Ausgabe hinzufügen', totalSpent: 'Gesamtausgaben',
    tabExpenses: (n) => `Ausgaben (${n})`, tabBalances: 'Abrechnen', noExpenses: 'Noch keine Ausgaben. Tippe auf „Ausgabe hinzufügen“.',
    paidSplit: (payer, n, mode) => `${payer} hat bezahlt · geteilt durch ${n} (${mode})`,
    settled: 'beglichen', legend: '+ bekommt Geld zurück · − schuldet noch', whoPaysWhom: 'Wer zahlt wem', pays: 'zahlt an',
    markPaid: 'Bezahlt!', allSettledStamp: 'ALLES BEGLICHEN!', allSettledMessage: 'Alle haben bezahlt. 🎉', paymentsMade: 'Geleistete Zahlungen',
    paidStamp: 'BEZAHLT', certified: 'BESTÄTIGT', undoTitle: 'Zahlung rückgängig machen?', undoMessage: 'Sie kommt zurück in die Schuldenliste.', undoConfirm: 'Rückgängig',
    exportTitle: 'Zusammenfassung senden', exportFailed: 'Export fehlgeschlagen',
  },
  expense: {
    newTitle: 'Neue Ausgabe', editTitle: 'Ausgabe bearbeiten', what: 'Wofür?', whatPlaceholder: 'z. B. Pizzaabend', amount: 'Wie viel?',
    currency: 'Währung', date: 'Wann?', rate: (code, home) => `Wechselkurs: 1 ${code} = ? ${home}`, ratePlaceholder: 'z. B. 0.92',
    whoPaid: 'Wer hat bezahlt?', howSplit: 'Wie aufteilen?', tapToggle: 'Antippen zum Ein- oder Ausschließen.', everyone: 'Alle!',
    hintExact: 'Gib ein, wie viel jede Person schuldet.', hintPercent: 'Die Prozente müssen zusammen 100 ergeben.', hintShares: 'z. B. 2 für jemanden, der doppelt gegessen hat. Leer lassen zum Ausschließen.',
    itemPlaceholder: 'Was wurde bestellt?', pricePlaceholder: 'Preis', whoHadIt: 'Wer hatte das?', removeItem: 'Posten entfernen', addItem: '+ Posten hinzufügen',
    tax: 'Steuer %', service: 'Service %', tip: 'Trinkgeld', extrasNote: 'Steuer, Service und Trinkgeld werden nach den Bestellungen aufgeteilt.',
    eachShare: 'Anteil pro Person', deleteExpense: 'Ausgabe löschen', deleteTitle: 'Ausgabe löschen?', deleteMessage: (title) => `„${title}“ wird entfernt.`,
  },
  errors: {
    noTitle: 'Füge eine Beschreibung hinzu.', noPayer: 'Wähle, wer bezahlt hat.', noAmount: 'Gib einen Betrag ein.', noParticipants: 'Wähle mindestens eine Person.',
    exactShort: (v) => `${v} noch nicht verteilt.`, exactOver: (v) => `${v} zu viel.`, percentTotal: (v) => `Die Prozente ergeben ${v} %, nicht 100 %.`,
    noShares: 'Gib mindestens einer Person einen Anteil.', noItems: 'Füge mindestens einen Posten hinzu.', itemNoPrice: (name) => `Gib einen Preis für „${name}“ ein.`,
    itemNoMembers: (name) => `Wähle, wer „${name}“ hatte.`, badCurrency: 'Die Währung muss ein 3-stelliger Code sein.', badDate: 'Das Datum sollte so aussehen: 2026-12-31.',
    needRate: (code) => `Gib den Wechselkurs für ${code} ein.`,
  },
  report: {
    people: (n) => `${n} ${n === 1 ? 'Person' : 'Personen'}`, rates: 'Wechselkurse', whoPaysWhom: 'WER ZAHLT WEM', allSettled: 'ALLES BEGLICHEN!', balances: 'SALDEN',
    expenses: 'AUSGABEN', payments: 'GELEISTETE ZAHLUNGEN', person: 'Person', paid: 'Bezahlt', share: 'Anteil', balance: 'Saldo',
    balanceNote: 'Saldo (+ bekommt zurück, − schuldet)', date: 'Datum', what: 'Beschreibung', paidBy: 'Bezahlt von', amount: 'Betrag', rate: 'Kurs',
    split: 'Aufteilung', item: 'Posten', sharedBy: 'Geteilt von', from: 'Von', to: 'An', homeCurrency: 'Hauptwährung', totalSpent: 'Gesamtausgaben',
    thanks: 'danke fürs Mitmachen!', sheetSummary: 'Übersicht', sheetExpenses: 'Ausgaben', sheetItems: 'Posten', sheetPayments: 'Zahlungen',
  },
};
