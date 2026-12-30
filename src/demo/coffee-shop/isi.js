/** Seluruh isi contoh. Usaha, menu, dan harganya fiktif. */
export const BUKA = 6
export const TUTUP = 22

/** Gambar setiap menu ada di gambar/menu-<id>.webp */
export const MENU = [
  { id: 'tubruk', nama: 'Kopi tubruk', jenis: 'kopi', harga: 14000, isi: 'Kopi giling kasar, air panas, gula kalau mau', panas: true },
  { id: 'aren', nama: 'Es kopi gula aren', jenis: 'kopi', harga: 22000, isi: 'Gula aren, susu segar, espreso' },
  { id: 'susu', nama: 'Kopi susu hangat', jenis: 'kopi', harga: 20000, isi: 'Espreso, susu kukus, busa tipis', panas: true },
  { id: 'dingin', nama: 'Kopi hitam dingin', jenis: 'kopi', harga: 18000, isi: 'Dua espreso, air dingin, irisan jeruk' },
  { id: 'pandan', nama: 'Kopi susu pandan', jenis: 'kopi', harga: 24000, isi: 'Sirop pandan, susu, espreso' },
  { id: 'alpukat', nama: 'Kopi alpukat', jenis: 'kopi', harga: 28000, isi: 'Alpukat, susu kental manis, espreso' },
  { id: 'teh', nama: 'Teh tarik', jenis: 'lain', harga: 18000, isi: 'Teh hitam, susu kental manis', panas: true },
  { id: 'cokelat', nama: 'Cokelat panas', jenis: 'lain', harga: 22000, isi: 'Cokelat Sulawesi, susu, sejumput garam', panas: true },
  { id: 'jahe', nama: 'Wedang jahe', jenis: 'lain', harga: 15000, isi: 'Jahe bakar, serai, gula batu', panas: true },
  { id: 'pisang', nama: 'Pisang goreng sambal', jenis: 'makan', harga: 16000, isi: 'Pisang kepok, tepung renyah, sambal roa' },
  { id: 'roti', nama: 'Roti bakar srikaya', jenis: 'makan', harga: 18000, isi: 'Roti kasur, selai srikaya, mentega' },
  { id: 'singkong', nama: 'Singkong keju', jenis: 'makan', harga: 17000, isi: 'Singkong goreng, keju parut, susu' },
]

/** Biji kopi kemasan. Gambarnya ada di gambar/hias-<id>.webp */
export const BIJI = [
  { id: 'gayo', nama: 'Biji Gayo', harga: 78000, warna: '#FFDCD5', isi: 'Dari dataran tinggi Aceh. Badannya tebal dan enak untuk tubruk atau moka pot.', rasa: 'Cokelat, rempah, sedikit herbal' },
  { id: 'toraja', nama: 'Biji Toraja', harga: 85000, warna: '#CFE6D6', isi: 'Dari pegunungan Sulawesi. Asamnya rendah, cocok untuk yang suka kopi pekat.', rasa: 'Karamel, kacang, kayu manis' },
  { id: 'kintamani', nama: 'Biji Kintamani', harga: 82000, warna: '#FFD65C', isi: 'Dari lereng Gunung Batur di Bali. Paling segar kalau diseduh saring atau dingin.', rasa: 'Jeruk, madu, bersih di akhir' },
]
/** Semua yang bisa dipesan */
export const PRODUK = [...MENU, ...BIJI]

/** Menu bar: id bagian dan namanya */
export const NAV = [
  ['cerita', 'Cerita'],
  ['menu', 'Menu'],
  ['biji', 'Biji kopi'],
  ['tempat', 'Tempat'],
  ['lokasi', 'Jam dan lokasi'],
]

export const ALASAN = [
  ['Digiling saat dipesan', 'Biji baru masuk penggiling setelah Anda memesan, jadi wanginya masih utuh sampai di meja.'],
  ['Manisnya dari gula aren', 'Kami rebus sendiri setiap pagi dengan daun pandan. Bilang saja kalau mau kurang manis.'],
  ['Susunya bisa diganti', 'Ada susu sapi, oat, dan kelapa. Semua kopi susu di menu bisa memakai ketiganya.'],
]

export const JENIS = [
  ['semua', 'Semua'],
  ['kopi', 'Kopi'],
  ['lain', 'Bukan kopi'],
  ['makan', 'Camilan'],
]

const SARAN = [
  [9, 'tubruk', 'Kedai baru buka dan jalanan masih sepi. Yang pahit dan panas dulu.'],
  [12, 'susu', 'Teman kerja sampai jam makan siang. Hangat dan tidak terlalu berat.'],
  [16, 'dingin', 'Matahari sedang terik. Kopi hitam dengan es dan sedikit jeruk.'],
  [18, 'aren', 'Jam pulang kerja, jam yang manis. Ini yang paling sering dipesan sore.'],
  [20, 'cokelat', 'Sudah gelap dan ingin yang manis. Cokelat panas, duduk dekat jendela.'],
  [25, 'jahe', 'Sebentar lagi tutup. Tanpa kafein, supaya tetap bisa tidur.'],
]
export function saran(jam) {
  const [, id, alasan] = SARAN.find(([sampai]) => jam < sampai)
  return { menu: MENU.find((x) => x.id === id), alasan }
}

export const LANGKAH = [
  { judul: 'Gula aren dulu', teks: 'Kental dan masih hangat, jadi alas di dasar gelas. Takarannya dua sendok, cukup untuk menemani espreso.', hias: 'aren', warna: '#F4C9A0' },
  { judul: 'Lalu susu segar', teks: 'Dituang pelan supaya lapisannya tidak langsung tercampur. Susunya dingin dari kulkas.', hias: 'susu', warna: '#FFDCD5' },
  { judul: 'Es batu, tiga saja', teks: 'Cukup untuk dingin, tidak sampai membuat kopinya hambar.', hias: 'batues', warna: '#DFF1F5' },
  { judul: 'Espreso terakhir', teks: 'Mengapung di atas susu. Aduk sendiri kalau sudah siap.', hias: 'tumpuk', warna: '#FFD65C' },
]

export const TEMPAT = [
  { judul: 'Colokan di setiap meja', teks: 'Tidak perlu berebut kursi dekat dinding. Wi-Finya cepat dan sandinya tertulis di struk.', foto: 'colokan', warna: '#FFD65C' },
  { judul: 'Ruang belakang yang tenang', teks: 'Tanpa musik sampai jam lima sore. Pas untuk membaca, menulis, atau rapat pelan-pelan.', foto: 'tenang', warna: '#BFE3EE' },
  { judul: 'Meja panjang untuk ramai-ramai', teks: 'Muat sepuluh orang dan bisa dipesan dulu untuk arisan, kerja kelompok, atau ulang tahun kecil.', foto: 'meja', warna: '#F4B8A8' },
  { judul: 'Kucing kedai bernama Ampas', teks: 'Boleh dielus kalau dia yang datang duluan. Tempat favoritnya bantal merah dekat jendela.', foto: 'kucing', warna: '#FFDCD5' },
]

export const rupiah = (n) => `Rp${n.toLocaleString('id-ID')}`
export const tulisJam = (jam) => `${String(Math.floor(jam)).padStart(2, '0')}.${jam % 1 ? '30' : '00'}`

/** Jam pengunjung saat ini, dibulatkan ke setengah jam dan dibatasi ke jam buka. */
export function jamKini(kini = new Date()) {
  const jam = kini.getHours() + (kini.getMinutes() >= 30 ? 0.5 : 0)
  return Math.min(TUTUP - 0.5, Math.max(BUKA, jam))
}
export const sedangBuka = (kini = new Date()) => kini.getHours() >= BUKA && kini.getHours() < TUTUP
