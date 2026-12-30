/** Seluruh isi contoh. Ganti dengan data resmi perusahaan sebelum dipakai. */
export const NAV = [
  ['layanan', 'Layanan'],
  ['integrasi', 'Integrasi'],
  ['hasil', 'Hasil'],
  ['cara-kerja', 'Cara kerja'],
  ['kontak', 'Konsultasi'],
]

export const LAYANAN = [
  { nama: 'Konsultasi TI', gambar: 'konsultasi', alt: 'Bagan alur kerja di atas meja dengan catatan tempel dan laptop', teks: 'Kami memetakan alur kerja yang berjalan sekarang, lalu menyusun urutan perbaikan sesuai anggaran.' },
  { nama: 'Pembuatan aplikasi', gambar: 'aplikasi', alt: 'Laptop dan ponsel menampilkan aplikasi yang sama', teks: 'Aplikasi web dan ponsel yang mengikuti cara kerja tim Anda, dari formulir pengajuan sampai produksi.' },
  { nama: 'Integrasi sistem', gambar: 'integrasi', alt: 'Deretan server dengan kabel kuning', teks: 'ERP, gudang, absensi, dan mesin saling bertukar data. Tidak ada lagi input dua kali.' },
  { nama: 'Data dan laporan', gambar: 'data', alt: 'Ruang pantau dengan tiga layar besar berisi grafik', teks: 'Laporan terisi sendiri dari sumber aslinya, dan pimpinan melihat angka hari ini, bukan minggu lalu.' },
  { nama: 'Dukungan berjalan', gambar: 'dukungan', alt: 'Headset dan layar kerja di atas meja', teks: 'Setelah aplikasi dipakai, tim kami tetap memantau, memperbaiki, dan menambah fitur.' },
]

/** Posisi setiap sistem di panggung: [x, y] untuk layar lebar dan untuk HP */
export const SISTEM = [
  { id: 'gudang', nama: 'Gudang', lebar: [190, 165], hp: [82, 120] },
  { id: 'uang', nama: 'Keuangan', lebar: [170, 470], hp: [82, 335] },
  { id: 'mesin', nama: 'Mesin', lebar: [1010, 165], hp: [308, 120] },
  { id: 'kasir', nama: 'Penjualan', lebar: [1030, 470], hp: [308, 335] },
  { id: 'orang', nama: 'Kepegawaian', lebar: [600, 522], hp: [195, 520] },
]

export const LANGKAH = [
  { judul: 'Dengar', gambar: 'headset', teks: 'Kami duduk bersama orang yang mengerjakan prosesnya setiap hari, bukan hanya dengan pimpinannya.' },
  { judul: 'Rancang', gambar: 'nota', teks: 'Alur, tampilan, dan data digambar dulu. Anda mencoba purwarupanya sebelum satu baris kode ditulis.' },
  { judul: 'Bangun', gambar: 'tombol', teks: 'Dikerjakan bertahap dan diperlihatkan setiap dua minggu, jadi perubahan ketahuan lebih awal.' },
  { judul: 'Dampingi', gambar: 'kabel', teks: 'Pengguna dilatih, data lama dipindahkan, dan sistem dipantau sampai benar-benar jadi kebiasaan.' },
]

/** Kebiasaan lama dan gantinya setelah ada sistem */
export const KEBIASAAN = [
  { gambar: 'kertas', lama: 'Stok dicatat di kertas', baru: 'Stok tercatat saat barang dipindai' },
  { gambar: 'ponsel', lama: 'Persetujuan menunggu balasan chat', baru: 'Persetujuan cukup satu ketukan, lengkap dengan riwayatnya' },
  { gambar: 'nota', lama: 'Revisi menempel di pinggir monitor', baru: 'Semua orang membuka versi yang sama' },
  { gambar: 'headset', lama: 'Angka penjualan ditanyakan lewat telepon', baru: 'Angka terbaca langsung di dasbor' },
]

/** Tiga lapisan aplikasi di bagian pembuka */
export const LAPISAN = [
  ['Tampilan', 'Dipakai tim setiap hari, di laptop dan ponsel.'],
  ['Aturan kerja', 'Siapa mengajukan, siapa menyetujui.'],
  ['Satu sumber data', 'Semua bagian membaca angka yang sama.'],
]

/** Nama teknologi dan warna tombolnya, disusun per baris papan ketik */
export const TEKNOLOGI = [
  [['ASP.NET', 'putih'], ['SQL Server', 'putih'], ['Vue', 'biru']],
  [['React', 'biru'], ['Oracle', 'putih'], ['Power BI', 'putih']],
  [['Azure', 'putih'], ['Docker', 'biru'], ['REST API', 'kuning']],
]

export const KEBUTUHAN = ['Aplikasi baru', 'Integrasi sistem', 'Laporan dan data', 'Perbaikan aplikasi lama', 'Belum tahu']
