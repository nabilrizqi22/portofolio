/** Seluruh isi contoh. Perusahaan, angka, dan produknya fiktif. */
const berkas = import.meta.glob('./gambar/*.webp', { eager: true, query: '?url', import: 'default' })
/** Gambar dirender 3D. Ganti file di folder gambar/ untuk memakai foto asli. */
export const gambar = (nama) => berkas[`./gambar/${nama}.webp`]

export const NAV = [
  ['produk', 'Produk'],
  ['tentang', 'Tentang'],
  ['proses', 'Proses'],
  ['kemitraan', 'Kemitraan'],
]

export const PRODUK = [
  { nama: 'Gula putih', gambar: 'putih', besar: 1.55, teks: 'Kristal kering dan bersih, larut cepat. Untuk dapur rumah, toko, dan pabrik makanan.', kemasan: '1 kg, 5 kg, dan karung 50 kg', utama: true, latar: 'bg-langit' },
  { nama: 'Gula merah tebu', gambar: 'merah', besar: 1.15, teks: 'Dimasak dari nira tebu sampai pekat, lalu dicetak. Warnanya cokelat alami dan wanginya kuat.', kemasan: 'Cetak 500 gram dan dus 20 kg', utama: true, latar: 'bg-karamel' },
  { nama: 'Gula semut', gambar: 'semut', besar: 1.5, teks: 'Gula merah berbentuk butiran, mudah ditakar untuk minuman dan kue.', kemasan: '500 gram dan karung 25 kg', latar: 'bg-pucuk' },
  { nama: 'Gula cair', gambar: 'cair', besar: 0.95, teks: 'Siap tuang untuk kedai kopi dan pabrik minuman.', kemasan: 'Botol 1 liter dan jeriken 20 liter', latar: 'bg-pucuk' },
  { nama: 'Tetes tebu', gambar: 'tetes', besar: 0.95, teks: 'Bahan baku pakan ternak, bumbu, dan etanol.', kemasan: 'Drum 250 kg dan truk tangki', latar: 'bg-pucuk' },
]

export const ANGKA = [
  ['1987', 'Tahun giling pertama'],
  ['4.200 ton', 'Tebu yang digiling per hari'],
  ['3.100', 'Petani mitra di empat kabupaten'],
]

export const PROSES = [
  { judul: 'Digiling', gambar: 'giling', alt: 'Tiga mesin gilingan tebu berwarna hijau', teks: 'Tebu masuk gilingan secepatnya setelah ditebang, supaya kadar gulanya tidak turun. Yang keluar adalah nira dan ampas.' },
  { judul: 'Dimasak', gambar: 'masak', alt: 'Deretan ketel masak dari baja dan tembaga', teks: 'Nira dijernihkan, diuapkan, lalu dimasak sampai kristalnya tumbuh. Untuk gula merah, nira pekat langsung dicetak.' },
  { judul: 'Dikemas', gambar: 'gudang', alt: 'Gudang berisi tumpukan karung gula Intirosan', teks: 'Kristal diputar, dikeringkan, dan diperiksa sebelum masuk karung. Setiap karung punya kode produksi.' },
]

export const SISA = [
  ['Ampas', 'Bahan bakar ketel', 'Uapnya menggerakkan gilingan dan menyalakan listrik pabrik.'],
  ['Blotong', 'Pupuk', 'Endapan dari penjernihan nira diolah menjadi pupuk dan kembali ke kebun.'],
  ['Tetes', 'Bahan baku', 'Dikirim ke pabrik pakan, bumbu, dan etanol.'],
]
