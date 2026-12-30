/** Pilihan gambar bergerak. Sama dengan ANIMASI di src/admin/skema.js */
const NAMA = ['dokumen', 'dashboard', 'proyek', 'aplikasi']

/** Nama animasi sebuah layanan. Yang belum memilih memakai animasi sesuai urutannya. */
export const namaAdegan = (item, i) => (NAMA.includes(item.animasi) ? item.animasi : NAMA[i % NAMA.length])
