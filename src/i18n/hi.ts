// हिन्दी (Hindi).
import type { Strings } from './en';

export const hi: Strings = {
  common: { back: 'वापस', save: 'सहेजें', cancel: 'रद्द करें', delete: 'हटाएँ', edit: 'बदलें', remove: 'हटाएँ', add: 'जोड़ें', undo: 'पूर्ववत करें', total: 'कुल' },
  language: { title: 'भाषा', help: 'बटन और संदेशों की भाषा चुनें। आपके ग्रुप और रकम वैसे ही रहेंगे।' },
  modes: { equal: 'बराबर', exact: 'तय रकम', percent: '%', shares: 'हिस्से', itemized: 'आइटम के हिसाब से' },
  categories: { title: 'किस तरह का?', food: 'खाना', drinks: 'ड्रिंक्स', coffee: 'कॉफ़ी', transport: 'सफ़र', stay: 'ठहरना', groceries: 'राशन', fun: 'मौज-मस्ती', shopping: 'शॉपिंग', other: 'अन्य' },
  home: {
    newGroup: '+ नई आउटिंग',
    emptyTitle: 'अभी कोई आउटिंग नहीं।',
    emptyBody: 'डिनर, मिलने-जुलने या ट्रिप के लिए एक बनाइए। किसने पैसे दिए यह लिखिए, बँटवारा हम कर देंगे।',
    expenseCount: (n) => `${n} खर्च`,
    settledStamp: 'हिसाब साफ़',
  },
  groupEdit: {
    newTitle: 'नई आउटिंग', editTitle: 'आउटिंग बदलें', name: 'कौन-सी आउटिंग?', namePlaceholder: 'जैसे शुक्रवार डिनर, गोवा ट्रिप',
    currency: 'मुद्रा (बकाया इसी में दिखेगा)', currencyWarn: 'मुद्रा बदलने से विनिमय दरें नहीं बदलतीं। नीचे जाँच लें।',
    people: 'लोग', inUse: 'खर्च है', addPlaceholder: 'और कौन आ रहा है?', rates: 'विनिमय दरें',
    ratesHelp: (cur) => `विदेशी मुद्रा के खर्च को ${cur} में बदलने के लिए।`,
    deleteGroup: 'आउटिंग हटाएँ', deleteTitle: 'आउटिंग हटाएँ?',
    deleteMessage: (name) => `"${name}" और उसके सारे खर्च इस डिवाइस से हट जाएँगे।`,
    needName: 'आउटिंग का नाम रखें।', needCurrency: '3 अक्षर का मुद्रा कोड लिखें, जैसे INR, USD।', needTwo: 'कम से कम दो लोग जोड़ें। बँटवारे के लिए साथी चाहिए!',
  },
  group: {
    notFound: 'नहीं मिला', notFoundMessage: 'यह आउटिंग हटा दी गई है।', addExpense: '+ खर्च जोड़ें', totalSpent: 'कुल खर्च',
    tabExpenses: (n) => `खर्च (${n})`, tabBalances: 'हिसाब करें', noExpenses: 'अभी कोई खर्च नहीं। "खर्च जोड़ें" दबाएँ।',
    paidSplit: (payer, n, mode) => `${payer} ने दिए · ${n} में बँटा (${mode})`,
    settled: 'हिसाब साफ़', legend: '+ पैसे वापस मिलेंगे · − अभी देने हैं', whoPaysWhom: 'कौन किसे देगा', pays: 'देगा',
    markPaid: 'दे दिए!', allSettledStamp: 'सब हिसाब साफ़!', allSettledMessage: 'सबने पैसे दे दिए। 🎉', paymentsMade: 'किए गए भुगतान',
    paidStamp: 'भुगतान हुआ', certified: 'प्रमाणित', undoTitle: 'भुगतान वापस लें?', undoMessage: 'यह फिर से उधार की सूची में चला जाएगा।', undoConfirm: 'वापस लें',
    exportTitle: 'सारांश भेजें', exportFailed: 'एक्सपोर्ट नहीं हो सका',
  },
  expense: {
    newTitle: 'नया खर्च', editTitle: 'खर्च बदलें', what: 'किस लिए?', whatPlaceholder: 'जैसे पिज़्ज़ा नाइट', amount: 'कितना?',
    currency: 'मुद्रा', date: 'कब?', rate: (code, home) => `विनिमय दर: 1 ${code} = ? ${home}`, ratePlaceholder: 'जैसे 83.50',
    whoPaid: 'किसने दिए?', howSplit: 'कैसे बाँटें?', tapToggle: 'शामिल करने या हटाने के लिए दबाएँ।', everyone: 'सब!',
    hintExact: 'हर व्यक्ति कितना देगा, लिखें।', hintPercent: 'प्रतिशत का जोड़ 100 होना चाहिए।', hintShares: 'जैसे दोगुना खाने वाले के लिए 2। बाहर रखने के लिए खाली छोड़ें।',
    itemPlaceholder: 'क्या ऑर्डर किया?', pricePlaceholder: 'दाम', whoHadIt: 'यह किसने खाया/पिया?', removeItem: 'आइटम हटाएँ', addItem: '+ आइटम जोड़ें',
    tax: 'टैक्स %', service: 'सर्विस %', tip: 'टिप', extrasNote: 'टैक्स, सर्विस और टिप हर किसी के ऑर्डर के हिसाब से बँटते हैं।',
    eachShare: 'हर व्यक्ति का हिस्सा', deleteExpense: 'खर्च हटाएँ', deleteTitle: 'खर्च हटाएँ?', deleteMessage: (title) => `"${title}" हटा दिया जाएगा।`,
  },
  errors: {
    noTitle: 'विवरण लिखें।', noPayer: 'चुनें किसने पैसे दिए।', noAmount: 'रकम लिखें।', noParticipants: 'कम से कम एक व्यक्ति चुनें।',
    exactShort: (v) => `अभी ${v} बाँटना बाकी है।`, exactOver: (v) => `${v} ज़्यादा है।`, percentTotal: (v) => `प्रतिशत का जोड़ ${v}% है, 100% नहीं।`,
    noShares: 'कम से कम एक व्यक्ति को हिस्सा दें।', noItems: 'कम से कम एक आइटम जोड़ें।', itemNoPrice: (name) => `"${name}" का दाम लिखें।`,
    itemNoMembers: (name) => `चुनें "${name}" किसने लिया।`, badCurrency: 'मुद्रा 3 अक्षर का कोड होनी चाहिए।', badDate: 'तारीख 2026-12-31 जैसी होनी चाहिए।',
    needRate: (code) => `${code} की विनिमय दर लिखें।`,
  },
  report: {
    people: (n) => `${n} लोग`, rates: 'विनिमय दरें', whoPaysWhom: 'कौन किसे देगा', allSettled: 'सब हिसाब साफ़!', balances: 'बकाया',
    expenses: 'खर्च', payments: 'किए गए भुगतान', person: 'व्यक्ति', paid: 'दिया', share: 'हिस्सा', balance: 'बकाया',
    balanceNote: 'बकाया (+ वापस मिलेगा, − देना है)', date: 'तारीख', what: 'विवरण', paidBy: 'किसने दिया', amount: 'रकम', rate: 'दर',
    split: 'बँटवारा', item: 'आइटम', sharedBy: 'किनमें बँटा', from: 'से', to: 'को', homeCurrency: 'मुख्य मुद्रा', totalSpent: 'कुल खर्च',
    thanks: 'हिस्सा देने के लिए धन्यवाद!', sheetSummary: 'सारांश', sheetExpenses: 'खर्च', sheetItems: 'आइटम', sheetPayments: 'भुगतान',
  },
};
