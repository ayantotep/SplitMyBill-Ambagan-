// 한국어.
import type { Strings } from './en';

export const ko: Strings = {
  common: { back: '뒤로', save: '저장', cancel: '취소', delete: '삭제', edit: '편집', remove: '빼기', add: '추가', undo: '되돌리기', total: '합계' },
  language: { title: '언어', help: '버튼과 메시지에 쓸 언어를 고르세요. 모임과 금액은 그대로예요.' },
  modes: { equal: '균등', exact: '금액 지정', percent: '%', shares: '비율', itemized: '항목별' },
  categories: { title: '어떤 종류?', food: '식사', drinks: '술·음료', coffee: '커피', transport: '교통', stay: '숙소', groceries: '장보기', fun: '놀거리', shopping: '쇼핑', other: '기타' },
  home: {
    newGroup: '+ 새 모임',
    emptyTitle: '아직 모임이 없어요.',
    emptyBody: '저녁 식사, 모임, 여행을 만들어 보세요. 누가 냈는지만 적으면 정산은 저희가 할게요.',
    expenseCount: (n) => `지출 ${n}건`,
    settledStamp: '정산 완료',
  },
  groupEdit: {
    newTitle: '새 모임', editTitle: '모임 편집', name: '무슨 모임?', namePlaceholder: '예: 금요일 회식, 제주 여행',
    currency: '통화 (잔액이 이 통화로 표시돼요)', currencyWarn: '통화를 바꿔도 환율은 변환되지 않아요. 아래에서 확인하세요.',
    people: '멤버', inUse: '지출 있음', addPlaceholder: '또 누가 와요?', rates: '환율',
    ratesHelp: (cur) => `외화 지출을 ${cur}(으)로 환산할 때 사용해요.`,
    deleteGroup: '모임 삭제', deleteTitle: '모임을 삭제할까요?',
    deleteMessage: (name) => `"${name}"과(와) 모든 지출이 이 기기에서 삭제돼요.`,
    needName: '모임 이름을 정해 주세요.', needCurrency: '3글자 통화 코드를 쓰세요. 예: KRW, USD.', needTwo: '두 명 이상 추가하세요. 정산엔 친구가 필요해요!',
  },
  group: {
    notFound: '찾을 수 없음', notFoundMessage: '이 모임은 삭제되었어요.', addExpense: '+ 지출 추가', totalSpent: '총 지출',
    tabExpenses: (n) => `지출 (${n})`, tabBalances: '정산', noExpenses: '아직 지출이 없어요. "지출 추가"를 누르세요.',
    paidSplit: (payer, n, mode) => `${payer} 결제 · ${n}명이 나눔 (${mode})`,
    settled: '정산 완료', legend: '+ 받을 돈 · − 줄 돈', whoPaysWhom: '누가 누구에게', pays: '→',
    markPaid: '보냈어요!', allSettledStamp: '모두 정산 완료!', allSettledMessage: '모두 다 냈어요. 🎉', paymentsMade: '완료된 송금',
    paidStamp: '지불 완료', certified: '확인됨', undoTitle: '송금을 취소할까요?', undoMessage: '빚 목록으로 다시 돌아가요.', undoConfirm: '되돌리기',
    exportTitle: '정산 요약 보내기', exportFailed: '내보내기 실패',
  },
  expense: {
    newTitle: '새 지출', editTitle: '지출 편집', what: '무엇에 썼나요?', whatPlaceholder: '예: 삼겹살', amount: '얼마?',
    currency: '통화', date: '언제?', rate: (code, home) => `환율: 1 ${code} = ? ${home}`, ratePlaceholder: '예: 1380',
    whoPaid: '누가 냈나요?', howSplit: '어떻게 나눌까요?', tapToggle: '눌러서 포함하거나 뺄 수 있어요.', everyone: '모두!',
    hintExact: '각자 낼 금액을 입력하세요.', hintPercent: '비율 합계가 100이어야 해요.', hintShares: '예: 두 배 먹은 사람은 2. 비워 두면 제외돼요.',
    itemPlaceholder: '무엇을 주문했나요?', pricePlaceholder: '가격', whoHadIt: '누가 먹었나요?', removeItem: '항목 삭제', addItem: '+ 항목 추가',
    tax: '세금 %', service: '봉사료 %', tip: '팁', extrasNote: '세금, 봉사료, 팁은 각자 주문한 만큼 나눠요.',
    eachShare: '1인당 부담', deleteExpense: '지출 삭제', deleteTitle: '지출을 삭제할까요?', deleteMessage: (title) => `"${title}"이(가) 삭제돼요.`,
  },
  errors: {
    noTitle: '설명을 입력하세요.', noPayer: '낸 사람을 고르세요.', noAmount: '금액을 입력하세요.', noParticipants: '한 명 이상 고르세요.',
    exactShort: (v) => `아직 ${v}이(가) 배정되지 않았어요.`, exactOver: (v) => `${v} 초과예요.`, percentTotal: (v) => `비율 합계가 ${v}%예요. 100%여야 해요.`,
    noShares: '한 명 이상에게 비율을 주세요.', noItems: '항목을 하나 이상 추가하세요.', itemNoPrice: (name) => `"${name}"의 가격을 입력하세요.`,
    itemNoMembers: (name) => `"${name}"을(를) 먹은 사람을 고르세요.`, badCurrency: '통화는 3글자 코드여야 해요.', badDate: '날짜는 2026-12-31 형식이어야 해요.',
    needRate: (code) => `${code}의 환율을 입력하세요.`,
  },
  report: {
    people: (n) => `${n}명`, rates: '환율', whoPaysWhom: '누가 누구에게', allSettled: '모두 정산 완료!', balances: '잔액',
    expenses: '지출', payments: '완료된 송금', person: '멤버', paid: '낸 돈', share: '부담', balance: '잔액',
    balanceNote: '잔액 (+ 받을 돈, − 줄 돈)', date: '날짜', what: '내용', paidBy: '결제자', amount: '금액', rate: '환율',
    split: '나누기', item: '항목', sharedBy: '나눈 사람', from: '보내는 사람', to: '받는 사람', homeCurrency: '기준 통화', totalSpent: '총 지출',
    thanks: '함께해 줘서 고마워요!', sheetSummary: '요약', sheetExpenses: '지출', sheetItems: '항목', sheetPayments: '송금',
  },
};
