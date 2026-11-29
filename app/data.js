// Seed data for Dompet Keluarga: the Santoso household, November 2026.
// Every figure on the site is computed from these lists, so the dashboard,
// budgets, transactions and insights always agree with each other.
// All people, amounts and notes are fictional and written for this site.

export const HOUSEHOLD = {
  name: 'Keluarga Santoso',
  members: 'Budi & Sari, Nadia (12) dan Raka (8)',
  city: 'Bandung',
  month: 'November 2026',
  monthKey: '2026-11',
  currency: 'IDR',
};

export const CATEGORIES = [
  { id: 'belanja', label: 'Belanja Harian', color: '#2e7d5b', icon: '🛒' },
  { id: 'makan', label: 'Makan di Luar', color: '#d98e32', icon: '🍜' },
  { id: 'transport', label: 'Transport', color: '#3a6ea5', icon: '🚌' },
  { id: 'tagihan', label: 'Tagihan & Utilitas', color: '#7a5c9e', icon: '💡' },
  { id: 'pendidikan', label: 'Pendidikan', color: '#c25b7a', icon: '📚' },
  { id: 'kesehatan', label: 'Kesehatan', color: '#4aa3a2', icon: '🩺' },
  { id: 'hiburan', label: 'Hiburan', color: '#b0563a', icon: '🎬' },
  { id: 'lainnya', label: 'Lainnya', color: '#8a8a7a', icon: '📦' },
];

export const INCOME = [
  { id: 'inc-1', date: '2026-11-01', source: 'Gaji Budi — PT Cakra Logistik', amount: 12500000 },
  { id: 'inc-2', date: '2026-11-01', source: 'Gaji Sari — SDN 4 Cibeunying', amount: 8750000 },
  { id: 'inc-3', date: '2026-11-14', source: 'Freelance desain Sari — logo warung kopi', amount: 1200000 },
  { id: 'inc-4', date: '2026-11-25', source: 'Bunga tabungan', amount: 85000 },
];

// Monthly spending plan per category, in rupiah.
export const BUDGETS = [
  { category: 'belanja', limit: 4000000 },
  { category: 'makan', limit: 1200000 },
  { category: 'transport', limit: 1800000 },
  { category: 'tagihan', limit: 2200000 },
  { category: 'pendidikan', limit: 2500000 },
  { category: 'kesehatan', limit: 800000 },
  { category: 'hiburan', limit: 900000 },
  { category: 'lainnya', limit: 500000 },
];

// Every expense of November 2026. Amounts are rupiah.
export const TRANSACTIONS = [
  { id: 'tx-01', date: '2026-11-01', description: 'Belanja mingguan — Pasar Cihapit', category: 'belanja', amount: 486000 },
  { id: 'tx-02', date: '2026-11-01', description: 'Listrik PLN (token)', category: 'tagihan', amount: 350000 },
  { id: 'tx-03', date: '2026-11-02', description: 'Bensin motor Budi', category: 'transport', amount: 120000 },
  { id: 'tx-04', date: '2026-11-02', description: 'Makan siang keluarga — Mie Ayam Pak Dedi', category: 'makan', amount: 142000 },
  { id: 'tx-05', date: '2026-11-03', description: 'SPP Nadia bulan November', category: 'pendidikan', amount: 950000 },
  { id: 'tx-06', date: '2026-11-04', description: 'Belanja mingguan — Supermarket Griya', category: 'belanja', amount: 612500 },
  { id: 'tx-07', date: '2026-11-05', description: 'Air PDAM', category: 'tagihan', amount: 185000 },
  { id: 'tx-08', date: '2026-11-06', description: 'Ongkos angkot & ojek Raka', category: 'transport', amount: 96000 },
  { id: 'tx-09', date: '2026-11-07', description: 'Buku latihan & alat tulis Nadia', category: 'pendidikan', amount: 278000 },
  { id: 'tx-10', date: '2026-11-08', description: 'Belanja mingguan — Pasar Cihapit', category: 'belanja', amount: 534000 },
  { id: 'tx-11', date: '2026-11-08', description: 'Nonton bioskop — film animasi', category: 'hiburan', amount: 210000 },
  { id: 'tx-12', date: '2026-11-09', description: 'Internet rumah (Indihome)', category: 'tagihan', amount: 385000 },
  { id: 'tx-13', date: '2026-11-10', description: 'Periksa gigi Raka — Klinik Sehat', category: 'kesehatan', amount: 175000 },
  { id: 'tx-14', date: '2026-11-11', description: 'Bensin motor Budi', category: 'transport', amount: 130000 },
  { id: 'tx-15', date: '2026-11-12', description: 'Makan malam — Soto Bandung Bu Tini', category: 'makan', amount: 168000 },
  { id: 'tx-16', date: '2026-11-13', description: 'Belanja mingguan — Supermarket Griya', category: 'belanja', amount: 598000 },
  { id: 'tx-17', date: '2026-11-14', description: 'Les piano Nadia', category: 'pendidikan', amount: 450000 },
  { id: 'tx-18', date: '2026-11-15', description: 'Langganan streaming keluarga', category: 'hiburan', amount: 149000 },
  { id: 'tx-19', date: '2026-11-16', description: 'Pulsa & paket data keluarga', category: 'tagihan', amount: 240000 },
  { id: 'tx-20', date: '2026-11-17', description: 'Obat flu & vitamin', category: 'kesehatan', amount: 128500 },
  { id: 'tx-21', date: '2026-11-18', description: 'Belanja mingguan — Pasar Cihapit', category: 'belanja', amount: 472000 },
  { id: 'tx-22', date: '2026-11-19', description: 'Servis motor — ganti oli', category: 'transport', amount: 285000 },
  { id: 'tx-23', date: '2026-11-20', description: 'Makan siang — Nasi Padang Sederhana', category: 'makan', amount: 156000 },
  { id: 'tx-24', date: '2026-11-21', description: 'SPP Raka bulan November', category: 'pendidikan', amount: 750000 },
  { id: 'tx-25', date: '2026-11-22', description: 'Belanja mingguan — Supermarket Griya', category: 'belanja', amount: 641000 },
  { id: 'tx-26', date: '2026-11-23', description: 'Iuran RT & kebersihan', category: 'tagihan', amount: 75000 },
  { id: 'tx-27', date: '2026-11-24', description: 'Bensin motor Budi', category: 'transport', amount: 125000 },
  { id: 'tx-28', date: '2026-11-25', description: 'Buku cerita & komik Raka', category: 'hiburan', amount: 98000 },
  { id: 'tx-29', date: '2026-11-26', description: 'Belanja mingguan — Pasar Cihapit', category: 'belanja', amount: 518000 },
  { id: 'tx-30', date: '2026-11-27', description: 'Makan malam — Bakso & es teh', category: 'makan', amount: 121000 },
  { id: 'tx-31', date: '2026-11-28', description: 'Hadiah ulang tahun sepupu Nadia', category: 'lainnya', amount: 150000 },
];

export const GOALS = [
  { id: 'goal-1', name: 'Dana Darurat', note: 'Enam bulan pengeluaran pokok, di rekening terpisah.', target: 30000000, saved: 18750000, deadline: 'Juni 2027' },
  { id: 'goal-2', name: 'Liburan ke Yogyakarta', note: 'Kereta, hotel 3 malam, dan kuliner untuk berempat.', target: 12000000, saved: 7200000, deadline: 'Juni 2027' },
  { id: 'goal-3', name: 'Renovasi Dapur', note: 'Ganti meja dapur, keran, dan cat ulang.', target: 25000000, saved: 4000000, deadline: 'Desember 2027' },
  { id: 'goal-4', name: 'Laptop untuk Nadia', note: 'Untuk tugas sekolah dan belajar coding.', target: 8500000, saved: 5600000, deadline: 'Maret 2027' },
];

export const TIPS = [
  { title: 'Belanja mingguan, bukan harian', body: 'Satu kali belanja besar tiap minggu di pasar membuat Keluarga Santoso menghabiskan rata-rata Rp 560 ribu per minggu — lebih hemat daripada belanja harian yang sering berakhir dengan jajan tambahan.' },
  { title: 'Pisahkan dana darurat sejak gajian', body: 'Pindahkan Rp 1,5 juta ke rekening dana darurat setiap tanggal 1, sebelum uangnya sempat terpakai. Bulan ini dana darurat sudah 62,5% dari target.' },
  { title: 'Tagihan tetap di awal bulan', body: 'Listrik, air, internet, dan SPP dibayar tanggal 1–12. Membayar di awal membuat sisa bulan terasa lebih tenang karena yang tersisa hanya belanja dan transport.' },
  { title: 'Batas makan di luar Rp 300 ribu seminggu', body: 'Empat kali makan di luar bulan ini menghabiskan Rp 587 ribu — masih di bawah anggaran Rp 1,2 juta. Menahan satu kali makan di luar sama dengan menambah Rp 150 ribu ke tabungan liburan.' },
];
