import { gambar, muat } from './gambar.js'

/** Setiap lembar memuat 15 gambar, 5 kolom x 3 baris. Semuanya 60 gambar: laptop tertutup sampai layarnya memenuhi kanvas. */
const LEMBAR = ['laptop-1', 'laptop-2', 'laptop-3', 'laptop-4']
const PER_LEMBAR = 15
const KOLOM = 5
const JUMLAH = LEMBAR.length * PER_LEMBAR

export function siapkanLaptop(kanvas) {
  const ctx = kanvas.getContext('2d')
  const { width: w, height: h } = kanvas
  const siap = []
  let kini = 0
  let batal = false
  const lukis = () => {
    // Kalau lembarnya belum selesai diunduh, pakai gambar terdekat sebelumnya
    let n = kini
    while (n >= 0 && !siap[Math.floor(n / PER_LEMBAR)]) n = Math.floor(n / PER_LEMBAR) * PER_LEMBAR - 1
    if (n < 0) return
    const i = n % PER_LEMBAR
    ctx.clearRect(0, 0, w, h)
    ctx.drawImage(siap[Math.floor(n / PER_LEMBAR)], (i % KOLOM) * w, Math.floor(i / KOLOM) * h, w, h, 0, 0, w, h)
  }
  ;(async () => {
    // Berurutan, supaya lembar pertama tampil secepatnya
    for (const [i, nama] of LEMBAR.entries()) {
      if (batal) return
      siap[i] = await muat(gambar(nama))
      lukis()
    }
  })()
  return {
    /** bagian: 0 tertutup sampai 1 layar penuh */
    ke(bagian) {
      const baru = Math.round(bagian * (JUMLAH - 1))
      if (baru === kini) return
      kini = baru
      lukis()
    },
    lepas() {
      batal = true
    },
  }
}
