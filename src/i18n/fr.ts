// Français.
import type { Strings } from './en';

export const fr: Strings = {
  common: { back: 'retour', save: 'Enregistrer', cancel: 'Annuler', delete: 'Supprimer', edit: 'modifier', remove: 'retirer', add: 'Ajouter', undo: 'annuler', total: 'TOTAL' },
  language: { title: 'Langue', help: 'Choisissez la langue des boutons et des messages. Vos groupes et montants ne changent pas.' },
  modes: { equal: 'Égal', exact: 'Exact', percent: '%', shares: 'Parts', itemized: 'Par article' },
  categories: { title: 'Quel type ?', food: 'Repas', drinks: 'Boissons', coffee: 'Café', transport: 'Transport', stay: 'Logement', groceries: 'Courses', fun: 'Loisirs', shopping: 'Shopping', other: 'Autre' },
  home: {
    newGroup: '+ Nouvelle sortie',
    emptyTitle: 'Aucune sortie pour l’instant.',
    emptyBody: 'Créez-en une pour un dîner, une soirée ou un voyage. Notez qui a payé, on s’occupe du partage.',
    expenseCount: (n) => `${n} ${n === 1 ? 'dépense' : 'dépenses'}`,
    settledStamp: 'RÉGLÉ',
  },
  groupEdit: {
    newTitle: 'Nouvelle sortie', editTitle: 'Modifier la sortie', name: 'Quelle sortie ?', namePlaceholder: 'ex. Dîner du vendredi, week-end à la mer',
    currency: 'Devise (les soldes s’affichent dans celle-ci)', currencyWarn: 'Changer la devise ne convertit pas les taux de change. Vérifiez-les ci-dessous.',
    people: 'Participants', inUse: 'a des dépenses', addPlaceholder: 'Qui d’autre vient ?', rates: 'Taux de change',
    ratesHelp: (cur) => `Servent à convertir les dépenses en devises étrangères en ${cur}.`,
    deleteGroup: 'Supprimer la sortie', deleteTitle: 'Supprimer la sortie ?',
    deleteMessage: (name) => `« ${name} » et toutes ses dépenses seront supprimés de cet appareil.`,
    needName: 'Donnez un nom à la sortie.', needCurrency: 'Utilisez un code devise de 3 lettres, ex. EUR, USD, CHF.', needTwo: 'Ajoutez au moins deux personnes. Partager, ça se fait à plusieurs !',
  },
  group: {
    notFound: 'Introuvable', notFoundMessage: 'Cette sortie a été supprimée.', addExpense: '+ Ajouter une dépense', totalSpent: 'Total dépensé',
    tabExpenses: (n) => `Dépenses (${n})`, tabBalances: 'Régler', noExpenses: 'Aucune dépense. Touchez « Ajouter une dépense ».',
    paidSplit: (payer, n, mode) => `Payé par ${payer} · partagé entre ${n} (${mode})`,
    settled: 'réglé', legend: '+ doit recevoir · − doit encore', whoPaysWhom: 'Qui paie qui', pays: 'paie',
    markPaid: 'Payé !', allSettledStamp: 'TOUT EST RÉGLÉ !', allSettledMessage: 'Tout le monde a payé. 🎉', paymentsMade: 'Paiements effectués',
    paidStamp: 'PAYÉ', certified: 'CERTIFIÉ', undoTitle: 'Annuler le paiement ?', undoMessage: 'Il retournera dans la liste des dettes.', undoConfirm: 'Annuler',
    exportTitle: 'Envoyer le récapitulatif', exportFailed: 'Échec de l’export',
  },
  expense: {
    newTitle: 'Nouvelle dépense', editTitle: 'Modifier la dépense', what: 'Pour quoi ?', whatPlaceholder: 'ex. Soirée pizza', amount: 'Combien ?',
    currency: 'Devise', date: 'Quand ?', rate: (code, home) => `Taux de change : 1 ${code} = ? ${home}`, ratePlaceholder: 'ex. 0.92',
    whoPaid: 'Qui a payé ?', howSplit: 'Comment partager ?', tapToggle: 'Touchez pour inclure ou exclure.', everyone: 'Tout le monde !',
    hintExact: 'Indiquez combien doit chaque personne.', hintPercent: 'Les pourcentages doivent totaliser 100.', hintShares: 'ex. 2 pour celui qui a mangé double. Laissez vide pour exclure.',
    itemPlaceholder: 'Qu’est-ce qui a été commandé ?', pricePlaceholder: 'Prix', whoHadIt: 'Qui en a pris ?', removeItem: 'retirer l’article', addItem: '+ Ajouter un article',
    tax: 'Taxe %', service: 'Service %', tip: 'Pourboire', extrasNote: 'Taxe, service et pourboire sont répartis selon ce que chacun a commandé.',
    eachShare: 'Part de chacun', deleteExpense: 'Supprimer la dépense', deleteTitle: 'Supprimer la dépense ?', deleteMessage: (title) => `« ${title} » sera supprimée.`,
  },
  errors: {
    noTitle: 'Ajoutez une description.', noPayer: 'Choisissez qui a payé.', noAmount: 'Saisissez un montant.', noParticipants: 'Choisissez au moins une personne.',
    exactShort: (v) => `Il reste ${v} à répartir.`, exactOver: (v) => `${v} de trop.`, percentTotal: (v) => `Les pourcentages totalisent ${v} %, pas 100 %.`,
    noShares: 'Donnez une part à au moins une personne.', noItems: 'Ajoutez au moins un article.', itemNoPrice: (name) => `Saisissez un prix pour « ${name} ».`,
    itemNoMembers: (name) => `Choisissez qui a pris « ${name} ».`, badCurrency: 'La devise doit être un code de 3 lettres.', badDate: 'La date doit ressembler à 2026-12-31.',
    needRate: (code) => `Saisissez le taux de change pour ${code}.`,
  },
  report: {
    people: (n) => `${n} ${n === 1 ? 'personne' : 'personnes'}`, rates: 'Taux de change', whoPaysWhom: 'QUI PAIE QUI', allSettled: 'TOUT EST RÉGLÉ !', balances: 'SOLDES',
    expenses: 'DÉPENSES', payments: 'PAIEMENTS EFFECTUÉS', person: 'Personne', paid: 'Payé', share: 'Part', balance: 'Solde',
    balanceNote: 'Solde (+ à recevoir, − doit)', date: 'Date', what: 'Description', paidBy: 'Payé par', amount: 'Montant', rate: 'Taux',
    split: 'Partage', item: 'Article', sharedBy: 'Partagé par', from: 'De', to: 'À', homeCurrency: 'Devise principale', totalSpent: 'Total dépensé',
    thanks: 'merci pour ta participation !', sheetSummary: 'Résumé', sheetExpenses: 'Dépenses', sheetItems: 'Articles', sheetPayments: 'Paiements',
  },
};
