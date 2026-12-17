// Español.
import type { Strings } from './en';

export const es: Strings = {
  common: { back: 'atrás', save: 'Guardar', cancel: 'Cancelar', delete: 'Eliminar', edit: 'editar', remove: 'quitar', add: 'Añadir', undo: 'deshacer', total: 'TOTAL' },
  language: { title: 'Idioma', help: 'Elige el idioma de los botones y mensajes. Tus grupos e importes no cambian.' },
  modes: { equal: 'Igual', exact: 'Exacto', percent: '%', shares: 'Partes', itemized: 'Por artículo' },
  categories: { title: '¿De qué tipo?', food: 'Comida', drinks: 'Bebidas', coffee: 'Café', transport: 'Transporte', stay: 'Alojamiento', groceries: 'Súper', fun: 'Ocio', shopping: 'Compras', other: 'Otro' },
  home: {
    newGroup: '+ Nueva salida',
    emptyTitle: 'Aún no hay salidas.',
    emptyBody: 'Crea una para una cena, quedada o viaje. Anota quién pagó y nosotros hacemos las cuentas.',
    expenseCount: (n) => `${n} ${n === 1 ? 'gasto' : 'gastos'}`,
    settledStamp: 'SALDADO',
  },
  groupEdit: {
    newTitle: 'Nueva salida', editTitle: 'Editar salida', name: '¿Qué salida?', namePlaceholder: 'p. ej. Cena del viernes, viaje a la playa',
    currency: 'Moneda (los saldos se muestran en ella)', currencyWarn: 'Cambiar la moneda no convierte los tipos de cambio. Revísalos abajo.',
    people: 'Personas', inUse: 'tiene gastos', addPlaceholder: '¿Quién más viene?', rates: 'Tipos de cambio',
    ratesHelp: (cur) => `Se usan para convertir gastos en otras monedas a ${cur}.`,
    deleteGroup: 'Eliminar salida', deleteTitle: '¿Eliminar salida?',
    deleteMessage: (name) => `"${name}" y todos sus gastos se borrarán de este dispositivo.`,
    needName: 'Ponle un nombre a la salida.', needCurrency: 'Usa un código de moneda de 3 letras, p. ej. EUR, USD, MXN.', needTwo: 'Añade al menos dos personas. ¡Para dividir hace falta compañía!',
  },
  group: {
    notFound: 'No encontrado', notFoundMessage: 'Esta salida fue eliminada.', addExpense: '+ Añadir gasto', totalSpent: 'Total gastado',
    tabExpenses: (n) => `Gastos (${n})`, tabBalances: 'Saldar cuentas', noExpenses: 'Aún no hay gastos. Toca "Añadir gasto".',
    paidSplit: (payer, n, mode) => `Pagó ${payer} · entre ${n} (${mode})`,
    settled: 'saldado', legend: '+ le deben dinero · − todavía debe', whoPaysWhom: 'Quién paga a quién', pays: 'paga a',
    markPaid: '¡Pagado!', allSettledStamp: '¡TODO SALDADO!', allSettledMessage: 'Todos han pagado. 🎉', paymentsMade: 'Pagos realizados',
    paidStamp: 'PAGADO', certified: 'CERTIFICADO', undoTitle: '¿Deshacer pago?', undoMessage: 'Volverá a la lista de deudas.', undoConfirm: 'Deshacer',
    exportTitle: 'Enviar el resumen', exportFailed: 'No se pudo exportar',
  },
  expense: {
    newTitle: 'Nuevo gasto', editTitle: 'Editar gasto', what: '¿Para qué?', whatPlaceholder: 'p. ej. Noche de pizza', amount: '¿Cuánto?',
    currency: 'Moneda', date: '¿Cuándo?', rate: (code, home) => `Tipo de cambio: 1 ${code} = ? ${home}`, ratePlaceholder: 'p. ej. 0.92',
    whoPaid: '¿Quién pagó?', howSplit: '¿Cómo dividir?', tapToggle: 'Toca para incluir o excluir.', everyone: '¡Todos!',
    hintExact: 'Indica cuánto debe cada persona.', hintPercent: 'Los porcentajes deben sumar 100.', hintShares: 'p. ej. 2 para quien comió el doble. Déjalo vacío para excluir.',
    itemPlaceholder: '¿Qué se pidió?', pricePlaceholder: 'Precio', whoHadIt: '¿Quién lo consumió?', removeItem: 'quitar artículo', addItem: '+ Añadir artículo',
    tax: 'Impuesto %', service: 'Servicio %', tip: 'Propina', extrasNote: 'Impuestos, servicio y propina se reparten según lo que pidió cada uno.',
    eachShare: 'Parte de cada persona', deleteExpense: 'Eliminar gasto', deleteTitle: '¿Eliminar gasto?', deleteMessage: (title) => `Se eliminará "${title}".`,
  },
  errors: {
    noTitle: 'Añade una descripción.', noPayer: 'Elige quién pagó.', noAmount: 'Introduce un importe.', noParticipants: 'Elige al menos una persona.',
    exactShort: (v) => `Faltan ${v} por asignar.`, exactOver: (v) => `Sobran ${v}.`, percentTotal: (v) => `Los porcentajes suman ${v}%, no 100%.`,
    noShares: 'Da al menos una parte a alguien.', noItems: 'Añade al menos un artículo.', itemNoPrice: (name) => `Pon un precio a "${name}".`,
    itemNoMembers: (name) => `Elige quién consumió "${name}".`, badCurrency: 'La moneda debe ser un código de 3 letras.', badDate: 'La fecha debe ser como 2026-12-31.',
    needRate: (code) => `Introduce el tipo de cambio de ${code}.`,
  },
  report: {
    people: (n) => `${n} ${n === 1 ? 'persona' : 'personas'}`, rates: 'Tipos de cambio', whoPaysWhom: 'QUIÉN PAGA A QUIÉN', allSettled: '¡TODO SALDADO!', balances: 'SALDOS',
    expenses: 'GASTOS', payments: 'PAGOS REALIZADOS', person: 'Persona', paid: 'Pagado', share: 'Parte', balance: 'Saldo',
    balanceNote: 'Saldo (+ le deben, − debe)', date: 'Fecha', what: 'Descripción', paidBy: 'Pagado por', amount: 'Importe', rate: 'Tipo',
    split: 'División', item: 'Artículo', sharedBy: 'Compartido por', from: 'De', to: 'A', homeCurrency: 'Moneda principal', totalSpent: 'Total gastado',
    thanks: '¡gracias por poner tu parte!', sheetSummary: 'Resumen', sheetExpenses: 'Gastos', sheetItems: 'Artículos', sheetPayments: 'Pagos',
  },
};
