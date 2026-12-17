// 日本語.
import type { Strings } from './en';

export const ja: Strings = {
  common: { back: '戻る', save: '保存', cancel: 'キャンセル', delete: '削除', edit: '編集', remove: '外す', add: '追加', undo: '元に戻す', total: '合計' },
  language: { title: '言語', help: 'ボタンやメッセージの言語を選んでください。グループや金額は変わりません。' },
  modes: { equal: '均等', exact: '金額指定', percent: '%', shares: '比率', itemized: '品目ごと' },
  categories: { title: '種類は？', food: '食事', drinks: '飲み物', coffee: 'カフェ', transport: '交通', stay: '宿泊', groceries: '買い出し', fun: '遊び', shopping: 'ショッピング', other: 'その他' },
  home: {
    newGroup: '+ 新しいおでかけ',
    emptyTitle: 'まだおでかけがありません。',
    emptyBody: '食事会、集まり、旅行などを作成しましょう。誰が払ったかを記録すれば、割り勘はおまかせ。',
    expenseCount: (n) => `支出 ${n} 件`,
    settledStamp: '精算済み',
  },
  groupEdit: {
    newTitle: '新しいおでかけ', editTitle: 'おでかけを編集', name: '何のおでかけ？', namePlaceholder: '例：金曜の飲み会、京都旅行',
    currency: '通貨（残高はこの通貨で表示）', currencyWarn: '通貨を変えても為替レートは換算されません。下で確認してください。',
    people: 'メンバー', inUse: '支出あり', addPlaceholder: 'ほかに誰が来る？', rates: '為替レート',
    ratesHelp: (cur) => `外貨の支出を ${cur} に換算するために使います。`,
    deleteGroup: 'おでかけを削除', deleteTitle: 'おでかけを削除しますか？',
    deleteMessage: (name) => `「${name}」とすべての支出がこの端末から削除されます。`,
    needName: 'おでかけに名前を付けてください。', needCurrency: '3 文字の通貨コードを使ってください（例：JPY、USD）。', needTwo: '2 人以上追加してください。割り勘には仲間が必要！',
  },
  group: {
    notFound: '見つかりません', notFoundMessage: 'このおでかけは削除されました。', addExpense: '+ 支出を追加', totalSpent: '支出合計',
    tabExpenses: (n) => `支出 (${n})`, tabBalances: '精算', noExpenses: 'まだ支出がありません。「支出を追加」をタップ。',
    paidSplit: (payer, n, mode) => `${payer} が支払い · ${n} 人で割り勘（${mode}）`,
    settled: '精算済み', legend: '+ 受け取る · − まだ払う', whoPaysWhom: '誰が誰に払う', pays: '→',
    markPaid: '支払った！', allSettledStamp: '全員精算済み！', allSettledMessage: '全員支払い完了。🎉', paymentsMade: '支払い済み',
    paidStamp: '支払済', certified: '確認済', undoTitle: '支払いを取り消しますか？', undoMessage: '借りのリストに戻ります。', undoConfirm: '取り消す',
    exportTitle: 'まとめを送る', exportFailed: '書き出しに失敗しました',
  },
  expense: {
    newTitle: '新しい支出', editTitle: '支出を編集', what: '何の支出？', whatPlaceholder: '例：焼肉', amount: 'いくら？',
    currency: '通貨', date: 'いつ？', rate: (code, home) => `為替レート：1 ${code} = ? ${home}`, ratePlaceholder: '例：150',
    whoPaid: '誰が払った？', howSplit: 'どう分ける？', tapToggle: 'タップで参加・除外を切り替え。', everyone: '全員！',
    hintExact: '各自の支払額を入力してください。', hintPercent: '割合の合計は 100 にしてください。', hintShares: '例：倍食べた人は 2。空欄で除外。',
    itemPlaceholder: '何を注文した？', pricePlaceholder: '価格', whoHadIt: '誰が食べた/飲んだ？', removeItem: '品目を削除', addItem: '+ 品目を追加',
    tax: '税 %', service: 'サービス料 %', tip: 'チップ', extrasNote: '税・サービス料・チップは各自の注文額に応じて分けます。',
    eachShare: '一人あたりの負担', deleteExpense: '支出を削除', deleteTitle: '支出を削除しますか？', deleteMessage: (title) => `「${title}」を削除します。`,
  },
  errors: {
    noTitle: '内容を入力してください。', noPayer: '支払った人を選んでください。', noAmount: '金額を入力してください。', noParticipants: '1 人以上選んでください。',
    exactShort: (v) => `あと ${v} が未割り当てです。`, exactOver: (v) => `${v} 多すぎます。`, percentTotal: (v) => `割合の合計が ${v}% です（100% にしてください）。`,
    noShares: '少なくとも 1 人に比率を設定してください。', noItems: '品目を 1 つ以上追加してください。', itemNoPrice: (name) => `「${name}」の価格を入力してください。`,
    itemNoMembers: (name) => `「${name}」を食べた人を選んでください。`, badCurrency: '通貨は 3 文字のコードにしてください。', badDate: '日付は 2026-12-31 の形式にしてください。',
    needRate: (code) => `${code} の為替レートを入力してください。`,
  },
  report: {
    people: (n) => `${n} 人`, rates: '為替レート', whoPaysWhom: '誰が誰に払う', allSettled: '全員精算済み！', balances: '残高',
    expenses: '支出', payments: '支払い済み', person: 'メンバー', paid: '支払額', share: '負担額', balance: '残高',
    balanceNote: '残高（+ 受け取る、− 払う）', date: '日付', what: '内容', paidBy: '支払者', amount: '金額', rate: 'レート',
    split: '分け方', item: '品目', sharedBy: '対象者', from: '支払う人', to: '受け取る人', homeCurrency: '基準通貨', totalSpent: '支出合計',
    thanks: '割り勘ありがとう！', sheetSummary: 'まとめ', sheetExpenses: '支出', sheetItems: '品目', sheetPayments: '支払い',
  },
};
