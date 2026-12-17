// Tiếng Việt.
import type { Strings } from './en';

export const vi: Strings = {
  common: { back: 'quay lại', save: 'Lưu', cancel: 'Hủy', delete: 'Xóa', edit: 'sửa', remove: 'bỏ', add: 'Thêm', undo: 'hoàn tác', total: 'TỔNG' },
  language: { title: 'Ngôn ngữ', help: 'Chọn ngôn ngữ cho nút và thông báo. Nhóm và số tiền của bạn vẫn giữ nguyên.' },
  modes: { equal: 'Chia đều', exact: 'Chính xác', percent: '%', shares: 'Phần', itemized: 'Theo món' },
  categories: { title: 'Loại gì?', food: 'Đồ ăn', drinks: 'Đồ uống', coffee: 'Cà phê', transport: 'Đi lại', stay: 'Chỗ ở', groceries: 'Đi chợ', fun: 'Vui chơi', shopping: 'Mua sắm', other: 'Khác' },
  home: {
    newGroup: '+ Chuyến đi mới',
    emptyTitle: 'Chưa có chuyến đi nào.',
    emptyBody: 'Tạo một chuyến cho bữa tối, buổi hẹn hay chuyến du lịch. Ghi lại ai đã trả, chúng tôi sẽ chia tiền.',
    expenseCount: (n) => `${n} khoản chi`,
    settledStamp: 'ĐÃ XONG',
  },
  groupEdit: {
    newTitle: 'Chuyến đi mới', editTitle: 'Sửa chuyến đi', name: 'Chuyến đi nào?', namePlaceholder: 'vd. Ăn tối thứ Sáu, đi Đà Lạt',
    currency: 'Tiền tệ (số dư hiển thị theo loại này)', currencyWarn: 'Đổi tiền tệ không tự quy đổi tỷ giá. Hãy kiểm tra bên dưới.',
    people: 'Thành viên', inUse: 'có khoản chi', addPlaceholder: 'Ai đi cùng nữa?', rates: 'Tỷ giá',
    ratesHelp: (cur) => `Dùng để quy đổi các khoản chi ngoại tệ sang ${cur}.`,
    deleteGroup: 'Xóa chuyến đi', deleteTitle: 'Xóa chuyến đi?',
    deleteMessage: (name) => `"${name}" và mọi khoản chi sẽ bị xóa khỏi thiết bị này.`,
    needName: 'Đặt tên cho chuyến đi.', needCurrency: 'Dùng mã tiền tệ 3 chữ cái, vd. VND, USD.', needTwo: 'Thêm ít nhất hai người. Chia tiền thì phải có bạn!',
  },
  group: {
    notFound: 'Không tìm thấy', notFoundMessage: 'Chuyến đi này đã bị xóa.', addExpense: '+ Thêm khoản chi', totalSpent: 'Tổng chi',
    tabExpenses: (n) => `Khoản chi (${n})`, tabBalances: 'Thanh toán', noExpenses: 'Chưa có khoản chi. Chạm "Thêm khoản chi".',
    paidSplit: (payer, n, mode) => `${payer} đã trả · chia ${n} người (${mode})`,
    settled: 'đã xong', legend: '+ được nhận lại · − còn nợ', whoPaysWhom: 'Ai trả cho ai', pays: 'trả cho',
    markPaid: 'Đã trả!', allSettledStamp: 'XONG HẾT!', allSettledMessage: 'Mọi người đã trả đủ. 🎉', paymentsMade: 'Đã thanh toán',
    paidStamp: 'ĐÃ TRẢ', certified: 'XÁC NHẬN', undoTitle: 'Hoàn tác thanh toán?', undoMessage: 'Khoản này sẽ quay lại danh sách nợ.', undoConfirm: 'Hoàn tác',
    exportTitle: 'Gửi bản tóm tắt', exportFailed: 'Xuất thất bại',
  },
  expense: {
    newTitle: 'Khoản chi mới', editTitle: 'Sửa khoản chi', what: 'Chi cho gì?', whatPlaceholder: 'vd. Lẩu tối nay', amount: 'Bao nhiêu?',
    currency: 'Tiền tệ', date: 'Khi nào?', rate: (code, home) => `Tỷ giá: 1 ${code} = ? ${home}`, ratePlaceholder: 'vd. 25400',
    whoPaid: 'Ai đã trả?', howSplit: 'Chia thế nào?', tapToggle: 'Chạm để thêm hoặc bỏ.', everyone: 'Tất cả!',
    hintExact: 'Nhập số tiền mỗi người phải trả.', hintPercent: 'Tổng phần trăm phải bằng 100.', hintShares: 'vd. 2 cho người ăn gấp đôi. Để trống để loại ra.',
    itemPlaceholder: 'Đã gọi món gì?', pricePlaceholder: 'Giá', whoHadIt: 'Ai đã dùng món này?', removeItem: 'bỏ món', addItem: '+ Thêm món',
    tax: 'Thuế %', service: 'Phí dịch vụ %', tip: 'Tiền boa', extrasNote: 'Thuế, phí dịch vụ và tiền boa được chia theo món mỗi người gọi.',
    eachShare: 'Phần của mỗi người', deleteExpense: 'Xóa khoản chi', deleteTitle: 'Xóa khoản chi?', deleteMessage: (title) => `"${title}" sẽ bị xóa.`,
  },
  errors: {
    noTitle: 'Thêm mô tả.', noPayer: 'Chọn người đã trả.', noAmount: 'Nhập số tiền.', noParticipants: 'Chọn ít nhất một người.',
    exactShort: (v) => `Còn thiếu ${v}.`, exactOver: (v) => `Thừa ${v}.`, percentTotal: (v) => `Tổng phần trăm là ${v}%, không phải 100%.`,
    noShares: 'Chia phần cho ít nhất một người.', noItems: 'Thêm ít nhất một món.', itemNoPrice: (name) => `Nhập giá cho "${name}".`,
    itemNoMembers: (name) => `Chọn ai đã dùng "${name}".`, badCurrency: 'Tiền tệ phải là mã 3 chữ cái.', badDate: 'Ngày phải có dạng 2026-12-31.',
    needRate: (code) => `Nhập tỷ giá cho ${code}.`,
  },
  report: {
    people: (n) => `${n} người`, rates: 'Tỷ giá', whoPaysWhom: 'AI TRẢ CHO AI', allSettled: 'XONG HẾT!', balances: 'SỐ DƯ',
    expenses: 'KHOẢN CHI', payments: 'ĐÃ THANH TOÁN', person: 'Người', paid: 'Đã trả', share: 'Phần', balance: 'Số dư',
    balanceNote: 'Số dư (+ được nhận, − còn nợ)', date: 'Ngày', what: 'Mô tả', paidBy: 'Người trả', amount: 'Số tiền', rate: 'Tỷ giá',
    split: 'Cách chia', item: 'Món', sharedBy: 'Người dùng', from: 'Từ', to: 'Đến', homeCurrency: 'Tiền tệ chính', totalSpent: 'Tổng chi',
    thanks: 'cảm ơn đã góp tiền!', sheetSummary: 'Tóm tắt', sheetExpenses: 'Khoản chi', sheetItems: 'Món', sheetPayments: 'Thanh toán',
  },
};
