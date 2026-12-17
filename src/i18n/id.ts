// Bahasa Indonesia.
import type { Strings } from './en';

export const id: Strings = {
  common: { back: 'kembali', save: 'Simpan', cancel: 'Batal', delete: 'Hapus', edit: 'ubah', remove: 'hapus', add: 'Tambah', undo: 'urungkan', total: 'TOTAL' },
  language: { title: 'Bahasa', help: 'Pilih bahasa untuk tombol dan pesan. Grup dan jumlah uangmu tidak berubah.' },
  modes: { equal: 'Rata', exact: 'Pas', percent: '%', shares: 'Bagian', itemized: 'Per item' },
  categories: { title: 'Jenis apa?', food: 'Makan', drinks: 'Minum', coffee: 'Kopi', transport: 'Transport', stay: 'Penginapan', groceries: 'Belanjaan', fun: 'Hiburan', shopping: 'Belanja', other: 'Lainnya' },
  home: {
    newGroup: '+ Acara baru',
    emptyTitle: 'Belum ada acara.',
    emptyBody: 'Buat untuk makan malam, nongkrong atau liburan. Catat siapa yang bayar, kami yang hitung patungannya.',
    expenseCount: (n) => `${n} pengeluaran`,
    settledStamp: 'LUNAS',
  },
  groupEdit: {
    newTitle: 'Acara baru', editTitle: 'Ubah acara', name: 'Acara apa?', namePlaceholder: 'mis. Makan malam Jumat, liburan ke Bali',
    currency: 'Mata uang (saldo ditampilkan dalam ini)', currencyWarn: 'Mengganti mata uang tidak mengonversi kurs. Periksa di bawah.',
    people: 'Orang', inUse: 'punya pengeluaran', addPlaceholder: 'Siapa lagi yang ikut?', rates: 'Kurs',
    ratesHelp: (cur) => `Dipakai untuk mengonversi pengeluaran mata uang asing ke ${cur}.`,
    deleteGroup: 'Hapus acara', deleteTitle: 'Hapus acara?',
    deleteMessage: (name) => `"${name}" dan semua pengeluarannya akan dihapus dari perangkat ini.`,
    needName: 'Beri nama acaranya.', needCurrency: 'Pakai kode mata uang 3 huruf, mis. IDR, USD, SGD.', needTwo: 'Tambahkan minimal dua orang. Patungan butuh teman!',
  },
  group: {
    notFound: 'Tidak ditemukan', notFoundMessage: 'Acara ini sudah dihapus.', addExpense: '+ Tambah pengeluaran', totalSpent: 'Total pengeluaran',
    tabExpenses: (n) => `Pengeluaran (${n})`, tabBalances: 'Pelunasan', noExpenses: 'Belum ada pengeluaran. Ketuk "Tambah pengeluaran".',
    paidSplit: (payer, n, mode) => `${payer} bayar · dibagi ${n} (${mode})`,
    settled: 'lunas', legend: '+ akan menerima uang · − masih berutang', whoPaysWhom: 'Siapa bayar ke siapa', pays: 'bayar ke',
    markPaid: 'Lunas!', allSettledStamp: 'SEMUA LUNAS!', allSettledMessage: 'Semua sudah bayar. 🎉', paymentsMade: 'Pembayaran',
    paidStamp: 'LUNAS', certified: 'TERVERIFIKASI', undoTitle: 'Urungkan pembayaran?', undoMessage: 'Akan kembali ke daftar utang.', undoConfirm: 'Urungkan',
    exportTitle: 'Kirim ringkasan', exportFailed: 'Gagal mengekspor',
  },
  expense: {
    newTitle: 'Pengeluaran baru', editTitle: 'Ubah pengeluaran', what: 'Untuk apa?', whatPlaceholder: 'mis. Malam pizza', amount: 'Berapa?',
    currency: 'Mata uang', date: 'Kapan?', rate: (code, home) => `Kurs: 1 ${code} = ? ${home}`, ratePlaceholder: 'mis. 15800',
    whoPaid: 'Siapa yang bayar?', howSplit: 'Bagaimana dibagi?', tapToggle: 'Ketuk untuk ikutkan atau keluarkan.', everyone: 'Semua!',
    hintExact: 'Masukkan berapa yang harus dibayar tiap orang.', hintPercent: 'Total persentase harus 100.', hintShares: 'mis. 2 untuk yang makan dua kali lipat. Kosongkan untuk tidak ikut.',
    itemPlaceholder: 'Apa yang dipesan?', pricePlaceholder: 'Harga', whoHadIt: 'Siapa yang makan/minum ini?', removeItem: 'hapus item', addItem: '+ Tambah item',
    tax: 'Pajak %', service: 'Servis %', tip: 'Tip', extrasNote: 'Pajak, servis dan tip dibagi sesuai pesanan masing-masing.',
    eachShare: 'Bagian tiap orang', deleteExpense: 'Hapus pengeluaran', deleteTitle: 'Hapus pengeluaran?', deleteMessage: (title) => `"${title}" akan dihapus.`,
  },
  errors: {
    noTitle: 'Tambahkan keterangan.', noPayer: 'Pilih siapa yang bayar.', noAmount: 'Masukkan jumlah.', noParticipants: 'Pilih minimal satu orang.',
    exactShort: (v) => `Masih kurang ${v}.`, exactOver: (v) => `Lebih ${v}.`, percentTotal: (v) => `Total persentase ${v}%, bukan 100%.`,
    noShares: 'Beri bagian ke minimal satu orang.', noItems: 'Tambahkan minimal satu item.', itemNoPrice: (name) => `Masukkan harga untuk "${name}".`,
    itemNoMembers: (name) => `Pilih siapa yang ikut "${name}".`, badCurrency: 'Mata uang harus kode 3 huruf.', badDate: 'Tanggal harus seperti 2026-12-31.',
    needRate: (code) => `Masukkan kurs untuk ${code}.`,
  },
  report: {
    people: (n) => `${n} orang`, rates: 'Kurs', whoPaysWhom: 'SIAPA BAYAR KE SIAPA', allSettled: 'SEMUA LUNAS!', balances: 'SALDO',
    expenses: 'PENGELUARAN', payments: 'PEMBAYARAN', person: 'Orang', paid: 'Dibayar', share: 'Bagian', balance: 'Saldo',
    balanceNote: 'Saldo (+ menerima, − berutang)', date: 'Tanggal', what: 'Keterangan', paidBy: 'Dibayar oleh', amount: 'Jumlah', rate: 'Kurs',
    split: 'Pembagian', item: 'Item', sharedBy: 'Dibagi oleh', from: 'Dari', to: 'Ke', homeCurrency: 'Mata uang utama', totalSpent: 'Total pengeluaran',
    thanks: 'makasih sudah patungan!', sheetSummary: 'Ringkasan', sheetExpenses: 'Pengeluaran', sheetItems: 'Item', sheetPayments: 'Pembayaran',
  },
};
