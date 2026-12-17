// 中文（简体）.
import type { Strings } from './en';

export const zh: Strings = {
  common: { back: '返回', save: '保存', cancel: '取消', delete: '删除', edit: '编辑', remove: '移除', add: '添加', undo: '撤销', total: '合计' },
  language: { title: '语言', help: '选择按钮和提示的语言。你的活动和金额不会改变。' },
  modes: { equal: '平分', exact: '指定金额', percent: '%', shares: '份数', itemized: '按项目' },
  categories: { title: '什么类型？', food: '餐饮', drinks: '饮品', coffee: '咖啡', transport: '交通', stay: '住宿', groceries: '超市', fun: '娱乐', shopping: '购物', other: '其他' },
  home: {
    newGroup: '+ 新活动',
    emptyTitle: '还没有活动。',
    emptyBody: '为聚餐、聚会或旅行建一个活动。记下谁付了钱，我们来算怎么分。',
    expenseCount: (n) => `${n} 笔支出`,
    settledStamp: '已结清',
  },
  groupEdit: {
    newTitle: '新活动', editTitle: '编辑活动', name: '什么活动？', namePlaceholder: '例如：周五聚餐、三亚旅行',
    currency: '货币（余额以此显示）', currencyWarn: '更改货币不会换算汇率，请检查下方汇率。',
    people: '成员', inUse: '有支出', addPlaceholder: '还有谁参加？', rates: '汇率',
    ratesHelp: (cur) => `用于把外币支出换算成 ${cur}。`,
    deleteGroup: '删除活动', deleteTitle: '删除活动？',
    deleteMessage: (name) => `“${name}”及其所有支出将从此设备中删除。`,
    needName: '给活动起个名字。', needCurrency: '请使用 3 个字母的货币代码，例如 CNY、USD。', needTwo: '至少添加两个人，分账需要伙伴！',
  },
  group: {
    notFound: '未找到', notFoundMessage: '该活动已被删除。', addExpense: '+ 添加支出', totalSpent: '总支出',
    tabExpenses: (n) => `支出 (${n})`, tabBalances: '结算', noExpenses: '还没有支出。点击“添加支出”。',
    paidSplit: (payer, n, mode) => `${payer} 付款 · ${n} 人分摊（${mode}）`,
    settled: '已结清', legend: '+ 应收回 · − 仍欠款', whoPaysWhom: '谁付给谁', pays: '付给',
    markPaid: '已付！', allSettledStamp: '全部结清！', allSettledMessage: '大家都付清了。🎉', paymentsMade: '已付款项',
    paidStamp: '已付款', certified: '已确认', undoTitle: '撤销付款？', undoMessage: '它会回到欠款列表中。', undoConfirm: '撤销',
    exportTitle: '发送账单摘要', exportFailed: '导出失败',
  },
  expense: {
    newTitle: '新支出', editTitle: '编辑支出', what: '用于什么？', whatPlaceholder: '例如：火锅之夜', amount: '多少钱？',
    currency: '货币', date: '日期', rate: (code, home) => `汇率：1 ${code} = ? ${home}`, ratePlaceholder: '例如 7.20',
    whoPaid: '谁付的？', howSplit: '怎么分？', tapToggle: '点击加入或排除。', everyone: '所有人！',
    hintExact: '输入每人应付的金额。', hintPercent: '百分比合计必须为 100。', hintShares: '例如吃了双份的人填 2。留空表示不参与。',
    itemPlaceholder: '点了什么？', pricePlaceholder: '价格', whoHadIt: '谁吃/喝了这个？', removeItem: '移除项目', addItem: '+ 添加项目',
    tax: '税 %', service: '服务费 %', tip: '小费', extrasNote: '税、服务费和小费按每人所点的比例分摊。',
    eachShare: '每人应付', deleteExpense: '删除支出', deleteTitle: '删除支出？', deleteMessage: (title) => `“${title}”将被删除。`,
  },
  errors: {
    noTitle: '请添加说明。', noPayer: '请选择付款人。', noAmount: '请输入金额。', noParticipants: '请至少选择一人。',
    exactShort: (v) => `还有 ${v} 未分配。`, exactOver: (v) => `超出 ${v}。`, percentTotal: (v) => `百分比合计为 ${v}%，不是 100%。`,
    noShares: '请至少给一人分配份数。', noItems: '请至少添加一个项目。', itemNoPrice: (name) => `请输入“${name}”的价格。`,
    itemNoMembers: (name) => `请选择谁享用了“${name}”。`, badCurrency: '货币必须是 3 个字母的代码。', badDate: '日期格式应为 2026-12-31。',
    needRate: (code) => `请输入 ${code} 的汇率。`,
  },
  report: {
    people: (n) => `${n} 人`, rates: '汇率', whoPaysWhom: '谁付给谁', allSettled: '全部结清！', balances: '余额',
    expenses: '支出', payments: '已付款项', person: '成员', paid: '已付', share: '应付', balance: '余额',
    balanceNote: '余额（+ 应收回，− 欠款）', date: '日期', what: '说明', paidBy: '付款人', amount: '金额', rate: '汇率',
    split: '分摊方式', item: '项目', sharedBy: '分摊人', from: '付款方', to: '收款方', homeCurrency: '主货币', totalSpent: '总支出',
    thanks: '感谢你的分摊！', sheetSummary: '摘要', sheetExpenses: '支出', sheetItems: '项目', sheetPayments: '付款',
  },
};
