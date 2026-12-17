// Português.
import type { Strings } from './en';

export const pt: Strings = {
  common: { back: 'voltar', save: 'Salvar', cancel: 'Cancelar', delete: 'Excluir', edit: 'editar', remove: 'remover', add: 'Adicionar', undo: 'desfazer', total: 'TOTAL' },
  language: { title: 'Idioma', help: 'Escolha o idioma dos botões e mensagens. Seus grupos e valores continuam iguais.' },
  modes: { equal: 'Igual', exact: 'Exato', percent: '%', shares: 'Partes', itemized: 'Por item' },
  categories: { title: 'Que tipo?', food: 'Comida', drinks: 'Bebidas', coffee: 'Café', transport: 'Transporte', stay: 'Hospedagem', groceries: 'Mercado', fun: 'Lazer', shopping: 'Compras', other: 'Outro' },
  home: {
    newGroup: '+ Novo rolê',
    emptyTitle: 'Nenhum rolê ainda.',
    emptyBody: 'Crie um para um jantar, encontro ou viagem. Anote quem pagou e a gente faz a divisão.',
    expenseCount: (n) => `${n} ${n === 1 ? 'despesa' : 'despesas'}`,
    settledStamp: 'QUITADO',
  },
  groupEdit: {
    newTitle: 'Novo rolê', editTitle: 'Editar rolê', name: 'Qual rolê?', namePlaceholder: 'ex. Jantar de sexta, viagem à praia',
    currency: 'Moeda (os saldos aparecem nela)', currencyWarn: 'Mudar a moeda não converte as taxas de câmbio. Confira abaixo.',
    people: 'Pessoas', inUse: 'tem despesas', addPlaceholder: 'Quem mais vai?', rates: 'Taxas de câmbio',
    ratesHelp: (cur) => `Usadas para converter despesas em outras moedas para ${cur}.`,
    deleteGroup: 'Excluir rolê', deleteTitle: 'Excluir rolê?',
    deleteMessage: (name) => `"${name}" e todas as despesas serão apagados deste aparelho.`,
    needName: 'Dê um nome ao rolê.', needCurrency: 'Use um código de moeda de 3 letras, ex. BRL, EUR, USD.', needTwo: 'Adicione pelo menos duas pessoas. Dividir precisa de companhia!',
  },
  group: {
    notFound: 'Não encontrado', notFoundMessage: 'Este rolê foi excluído.', addExpense: '+ Adicionar despesa', totalSpent: 'Total gasto',
    tabExpenses: (n) => `Despesas (${n})`, tabBalances: 'Acertar contas', noExpenses: 'Nenhuma despesa ainda. Toque em "Adicionar despesa".',
    paidSplit: (payer, n, mode) => `${payer} pagou · dividido por ${n} (${mode})`,
    settled: 'quitado', legend: '+ tem a receber · − ainda deve', whoPaysWhom: 'Quem paga quem', pays: 'paga para',
    markPaid: 'Pago!', allSettledStamp: 'TUDO QUITADO!', allSettledMessage: 'Todo mundo pagou. 🎉', paymentsMade: 'Pagamentos feitos',
    paidStamp: 'PAGO', certified: 'CERTIFICADO', undoTitle: 'Desfazer pagamento?', undoMessage: 'Ele volta para a lista de dívidas.', undoConfirm: 'Desfazer',
    exportTitle: 'Enviar o resumo', exportFailed: 'Falha ao exportar',
  },
  expense: {
    newTitle: 'Nova despesa', editTitle: 'Editar despesa', what: 'Para quê?', whatPlaceholder: 'ex. Noite da pizza', amount: 'Quanto?',
    currency: 'Moeda', date: 'Quando?', rate: (code, home) => `Câmbio: 1 ${code} = ? ${home}`, ratePlaceholder: 'ex. 5.40',
    whoPaid: 'Quem pagou?', howSplit: 'Como dividir?', tapToggle: 'Toque para incluir ou excluir.', everyone: 'Todos!',
    hintExact: 'Informe quanto cada pessoa deve.', hintPercent: 'As porcentagens devem somar 100.', hintShares: 'ex. 2 para quem comeu em dobro. Deixe vazio para excluir.',
    itemPlaceholder: 'O que foi pedido?', pricePlaceholder: 'Preço', whoHadIt: 'Quem consumiu?', removeItem: 'remover item', addItem: '+ Adicionar item',
    tax: 'Imposto %', service: 'Serviço %', tip: 'Gorjeta', extrasNote: 'Imposto, serviço e gorjeta são divididos conforme o pedido de cada um.',
    eachShare: 'Parte de cada pessoa', deleteExpense: 'Excluir despesa', deleteTitle: 'Excluir despesa?', deleteMessage: (title) => `"${title}" será removida.`,
  },
  errors: {
    noTitle: 'Adicione uma descrição.', noPayer: 'Escolha quem pagou.', noAmount: 'Informe um valor.', noParticipants: 'Escolha pelo menos uma pessoa.',
    exactShort: (v) => `Faltam ${v} para distribuir.`, exactOver: (v) => `Passou ${v}.`, percentTotal: (v) => `As porcentagens somam ${v}%, não 100%.`,
    noShares: 'Dê uma parte a pelo menos uma pessoa.', noItems: 'Adicione pelo menos um item.', itemNoPrice: (name) => `Informe o preço de "${name}".`,
    itemNoMembers: (name) => `Escolha quem consumiu "${name}".`, badCurrency: 'A moeda deve ser um código de 3 letras.', badDate: 'A data deve ser como 2026-12-31.',
    needRate: (code) => `Informe o câmbio de ${code}.`,
  },
  report: {
    people: (n) => `${n} ${n === 1 ? 'pessoa' : 'pessoas'}`, rates: 'Taxas de câmbio', whoPaysWhom: 'QUEM PAGA QUEM', allSettled: 'TUDO QUITADO!', balances: 'SALDOS',
    expenses: 'DESPESAS', payments: 'PAGAMENTOS FEITOS', person: 'Pessoa', paid: 'Pagou', share: 'Parte', balance: 'Saldo',
    balanceNote: 'Saldo (+ a receber, − deve)', date: 'Data', what: 'Descrição', paidBy: 'Pago por', amount: 'Valor', rate: 'Câmbio',
    split: 'Divisão', item: 'Item', sharedBy: 'Dividido por', from: 'De', to: 'Para', homeCurrency: 'Moeda principal', totalSpent: 'Total gasto',
    thanks: 'valeu pela vaquinha!', sheetSummary: 'Resumo', sheetExpenses: 'Despesas', sheetItems: 'Itens', sheetPayments: 'Pagamentos',
  },
};
