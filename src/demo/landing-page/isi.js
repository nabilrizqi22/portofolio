/** Seluruh isi contoh. Usaha, harga, dan jadwalnya fiktif. */
export const HARGA = 1850000
export const DISKON = { mulai: 6, persen: 10 }
export const KURSI = 12

export const PERJALANAN = [
  {
    hari: 'Hari 1',
    judul: 'Menyeberang dari Kendari',
    teks: 'Kumpul pagi di Kendari, lalu lanjut naik kapal menuju Labengki. Sore dipakai untuk berenang santai di dekat penginapan sambil menunggu matahari terbenam.',
  },
  {
    hari: 'Hari 2',
    judul: 'Laguna, snorkeling, dan bukit',
    teks: 'Hari paling padat. Pagi masuk ke laguna, siang snorkeling, lalu naik ke titik pandang untuk melihat gugusan pulau karst dari atas.',
  },
  {
    hari: 'Hari 3',
    judul: 'Kampung pesisir, lalu pulang',
    teks: 'Sarapan, mampir ke kampung pesisir, lalu kembali menyeberang. Anda sampai di Kendari sore hari.',
  },
]

export const TERMASUK = ['Kapal pulang pergi dari Kendari', 'Penginapan 2 malam', 'Makan 7 kali', 'Alat snorkeling dan pelampung', 'Pemandu lokal', 'Foto selama perjalanan']
export const TIDAK_TERMASUK = ['Tiket pesawat ke Kendari', 'Asuransi perjalanan', 'Pengeluaran pribadi']

export const TANYA = [
  ['Saya tidak bisa berenang. Boleh ikut?', 'Boleh. Semua peserta memakai pelampung, dan pemandu ikut masuk ke air bersama Anda.'],
  ['Bagaimana kalau cuaca buruk?', 'Kalau kapal tidak aman untuk berangkat, Anda bisa pindah ke tanggal lain atau uang dikembalikan penuh.'],
  ['Kapan harus membayar?', 'Uang muka 30% untuk mengamankan kursi, sisanya paling lambat 7 hari sebelum berangkat.'],
  ['Boleh datang sendirian?', 'Boleh. Banyak peserta open trip datang sendiri. Kamar dibagi dengan peserta lain sesama jenis kelamin.'],
]

/** Empat keberangkatan Jumat berikutnya, supaya tanggal di demo tidak pernah kedaluwarsa. */
export function jadwal(kini = new Date()) {
  const awal = new Date(kini.getFullYear(), kini.getMonth(), kini.getDate() + 14)
  awal.setDate(awal.getDate() + ((5 - awal.getDay() + 7) % 7))
  return [2, 7, 9, 12].map((sisa, i) => {
    const pergi = new Date(awal)
    pergi.setDate(awal.getDate() + i * 14)
    const pulang = new Date(pergi)
    pulang.setDate(pergi.getDate() + 2)
    return { pergi, pulang, sisa }
  })
}

export const rupiah = (n) => `Rp${n.toLocaleString('id-ID')}`

const fmt = (d, opsi) => d.toLocaleDateString('id-ID', opsi)
export function rentang({ pergi, pulang }) {
  const akhir = fmt(pulang, { day: 'numeric', month: 'long', year: 'numeric' })
  return pergi.getMonth() === pulang.getMonth() ? `${pergi.getDate()} sampai ${akhir}` : `${fmt(pergi, { day: 'numeric', month: 'long' })} sampai ${akhir}`
}
