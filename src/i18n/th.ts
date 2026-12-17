// ไทย (Thai).
import type { Strings } from './en';

export const th: Strings = {
  common: { back: 'กลับ', save: 'บันทึก', cancel: 'ยกเลิก', delete: 'ลบ', edit: 'แก้ไข', remove: 'เอาออก', add: 'เพิ่ม', undo: 'เลิกทำ', total: 'รวม' },
  language: { title: 'ภาษา', help: 'เลือกภาษาสำหรับปุ่มและข้อความ กลุ่มและยอดเงินของคุณจะยังเหมือนเดิม' },
  modes: { equal: 'หารเท่ากัน', exact: 'ระบุยอด', percent: '%', shares: 'ส่วนแบ่ง', itemized: 'ตามรายการ' },
  categories: { title: 'ประเภทไหน?', food: 'อาหาร', drinks: 'เครื่องดื่ม', coffee: 'กาแฟ', transport: 'เดินทาง', stay: 'ที่พัก', groceries: 'ของชำ', fun: 'เที่ยวเล่น', shopping: 'ช้อปปิ้ง', other: 'อื่นๆ' },
  home: {
    newGroup: '+ ทริปใหม่',
    emptyTitle: 'ยังไม่มีทริป',
    emptyBody: 'สร้างทริปสำหรับมื้อเย็น ปาร์ตี้ หรือการเดินทาง จดว่าใครจ่าย แล้วเราจะหารให้',
    expenseCount: (n) => `${n} รายจ่าย`,
    settledStamp: 'เคลียร์แล้ว',
  },
  groupEdit: {
    newTitle: 'ทริปใหม่', editTitle: 'แก้ไขทริป', name: 'ทริปอะไร?', namePlaceholder: 'เช่น มื้อเย็นวันศุกร์ เที่ยวเชียงใหม่',
    currency: 'สกุลเงิน (แสดงยอดคงเหลือเป็นสกุลนี้)', currencyWarn: 'การเปลี่ยนสกุลเงินจะไม่แปลงอัตราแลกเปลี่ยน โปรดตรวจสอบด้านล่าง',
    people: 'สมาชิก', inUse: 'มีรายจ่าย', addPlaceholder: 'ใครมาด้วยอีก?', rates: 'อัตราแลกเปลี่ยน',
    ratesHelp: (cur) => `ใช้แปลงรายจ่ายสกุลเงินต่างประเทศเป็น ${cur}`,
    deleteGroup: 'ลบทริป', deleteTitle: 'ลบทริปนี้?',
    deleteMessage: (name) => `"${name}" และรายจ่ายทั้งหมดจะถูกลบออกจากเครื่องนี้`,
    needName: 'ตั้งชื่อทริป', needCurrency: 'ใช้รหัสสกุลเงิน 3 ตัวอักษร เช่น THB, USD', needTwo: 'เพิ่มอย่างน้อยสองคน หารเงินต้องมีเพื่อน!',
  },
  group: {
    notFound: 'ไม่พบ', notFoundMessage: 'ทริปนี้ถูกลบแล้ว', addExpense: '+ เพิ่มรายจ่าย', totalSpent: 'ใช้จ่ายรวม',
    tabExpenses: (n) => `รายจ่าย (${n})`, tabBalances: 'เคลียร์เงิน', noExpenses: 'ยังไม่มีรายจ่าย แตะ "เพิ่มรายจ่าย"',
    paidSplit: (payer, n, mode) => `${payer} จ่าย · หาร ${n} คน (${mode})`,
    settled: 'เคลียร์แล้ว', legend: '+ ได้เงินคืน · − ยังค้างจ่าย', whoPaysWhom: 'ใครจ่ายใคร', pays: 'จ่ายให้',
    markPaid: 'จ่ายแล้ว!', allSettledStamp: 'เคลียร์ครบแล้ว!', allSettledMessage: 'ทุกคนจ่ายครบแล้ว 🎉', paymentsMade: 'การจ่ายที่ทำแล้ว',
    paidStamp: 'จ่ายแล้ว', certified: 'รับรอง', undoTitle: 'เลิกทำการจ่ายเงิน?', undoMessage: 'รายการจะกลับไปอยู่ในรายการหนี้', undoConfirm: 'เลิกทำ',
    exportTitle: 'ส่งสรุป', exportFailed: 'ส่งออกไม่สำเร็จ',
  },
  expense: {
    newTitle: 'รายจ่ายใหม่', editTitle: 'แก้ไขรายจ่าย', what: 'จ่ายค่าอะไร?', whatPlaceholder: 'เช่น หมูกระทะ', amount: 'เท่าไหร่?',
    currency: 'สกุลเงิน', date: 'เมื่อไหร่?', rate: (code, home) => `อัตราแลกเปลี่ยน: 1 ${code} = ? ${home}`, ratePlaceholder: 'เช่น 36.50',
    whoPaid: 'ใครจ่าย?', howSplit: 'หารยังไง?', tapToggle: 'แตะเพื่อรวมหรือไม่รวม', everyone: 'ทุกคน!',
    hintExact: 'ใส่ยอดที่แต่ละคนต้องจ่าย', hintPercent: 'เปอร์เซ็นต์รวมกันต้องได้ 100', hintShares: 'เช่น 2 สำหรับคนที่กินสองเท่า เว้นว่างเพื่อไม่รวม',
    itemPlaceholder: 'สั่งอะไร?', pricePlaceholder: 'ราคา', whoHadIt: 'ใครกิน/ดื่มอันนี้?', removeItem: 'ลบรายการ', addItem: '+ เพิ่มรายการ',
    tax: 'ภาษี %', service: 'ค่าบริการ %', tip: 'ทิป', extrasNote: 'ภาษี ค่าบริการ และทิป หารตามสิ่งที่แต่ละคนสั่ง',
    eachShare: 'ส่วนของแต่ละคน', deleteExpense: 'ลบรายจ่าย', deleteTitle: 'ลบรายจ่ายนี้?', deleteMessage: (title) => `"${title}" จะถูกลบ`,
  },
  errors: {
    noTitle: 'ใส่รายละเอียด', noPayer: 'เลือกคนที่จ่าย', noAmount: 'ใส่จำนวนเงิน', noParticipants: 'เลือกอย่างน้อยหนึ่งคน',
    exactShort: (v) => `ยังขาดอีก ${v}`, exactOver: (v) => `เกินมา ${v}`, percentTotal: (v) => `เปอร์เซ็นต์รวมเป็น ${v}% ไม่ใช่ 100%`,
    noShares: 'ให้ส่วนแบ่งอย่างน้อยหนึ่งคน', noItems: 'เพิ่มอย่างน้อยหนึ่งรายการ', itemNoPrice: (name) => `ใส่ราคาของ "${name}"`,
    itemNoMembers: (name) => `เลือกคนที่กิน "${name}"`, badCurrency: 'สกุลเงินต้องเป็นรหัส 3 ตัวอักษร', badDate: 'วันที่ต้องเป็นแบบ 2026-12-31',
    needRate: (code) => `ใส่อัตราแลกเปลี่ยนของ ${code}`,
  },
  report: {
    people: (n) => `${n} คน`, rates: 'อัตราแลกเปลี่ยน', whoPaysWhom: 'ใครจ่ายใคร', allSettled: 'เคลียร์ครบแล้ว!', balances: 'ยอดคงเหลือ',
    expenses: 'รายจ่าย', payments: 'การจ่ายที่ทำแล้ว', person: 'สมาชิก', paid: 'จ่ายไป', share: 'ส่วนที่ต้องจ่าย', balance: 'คงเหลือ',
    balanceNote: 'คงเหลือ (+ ได้คืน, − ค้างจ่าย)', date: 'วันที่', what: 'รายละเอียด', paidBy: 'คนจ่าย', amount: 'จำนวน', rate: 'อัตรา',
    split: 'วิธีหาร', item: 'รายการ', sharedBy: 'หารกับ', from: 'จาก', to: 'ถึง', homeCurrency: 'สกุลเงินหลัก', totalSpent: 'ใช้จ่ายรวม',
    thanks: 'ขอบคุณที่ช่วยหาร!', sheetSummary: 'สรุป', sheetExpenses: 'รายจ่าย', sheetItems: 'รายการ', sheetPayments: 'การจ่าย',
  },
};
