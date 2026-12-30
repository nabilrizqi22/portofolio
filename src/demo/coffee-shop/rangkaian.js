import { gambar, muat } from './gambar.js'

/** Setiap lembar memuat 18 gambar, 6 kolom x 3 baris. Satu lembar untuk satu langkah membuat kopi. */
const LEMBAR = ['gelas-1.webp', 'gelas-2.webp', 'gelas-3.webp', 'gelas-4.webp']
const PER_LEMBAR = 18
const KOLOM = 6
export const JUMLAH = LEMBAR.length * PER_LEMBAR

/** Memutar rangkaian gambar di kanvas. Lembarnya baru diambil saat bagian ini hampir terlihat. */
export function siapkanGelas(kanvas) {
  const ctx = kanvas.getContext('2d')
  const { width: w, height: h } = kanvas
  const siap = []
  let kini = 0
  const lukis = () => {
    const lembar = siap[Math.floor(kini / PER_LEMBAR)]
    if (!lembar) return
    const i = kini % PER_LEMBAR
    ctx.clearRect(0, 0, w, h)
    ctx.drawImage(lembar, (i % KOLOM) * w, Math.floor(i / KOLOM) * h, w, h, 0, 0, w, h)
  }
  const mata = new IntersectionObserver(
    ([x]) => {
      if (!x.isIntersecting) return
      mata.disconnect()
      LEMBAR.forEach(async (nama, i) => {
        siap[i] = await muat(gambar(nama))
        lukis()
      })
    },
    { rootMargin: '200% 0px' },
  )
  mata.observe(kanvas)
  return {
    /** bagian: 0 kosong sampai 1 penuh */
    ke(bagian) {
      const baru = Math.round(bagian * (JUMLAH - 1))
      if (baru === kini) return
      kini = baru
      lukis()
    },
    lepas: () => mata.disconnect(),
  }
}
