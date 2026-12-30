import gsap from 'gsap'

/** Menggambar garis dari ujung ke ujung. Garisnya harus punya pathLength="1". */
const gambarGaris = [{ strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0 }]
const garis = (tl, el, opsi, saat) => tl.fromTo(el, gambarGaris[0], { ...gambarGaris[1], ...opsi }, saat)
const TENGAH = { transformOrigin: '50% 50%' }

const ADEGAN = {
  dokumen(tl, q) {
    const keluhan = q('[data-keluhan]')
    tl.from(q('[data-kertas]'), { y: 90, rotation: -5, opacity: 0, duration: 0.9, ease: 'back.out(1.4)', transformOrigin: '50% 100%' }, 0)
      .from(q('[data-garis-judul]'), { scaleX: 0, duration: 0.6 }, 0.5)
      .fromTo(keluhan, { opacity: 0, scale: 0.4, ...TENGAH }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)', stagger: 0.22 }, 0.5)
    keluhan.forEach((el, i) => {
      const saat = 2.1 + i * 0.5
      tl.to(el, { x: Number(el.dataset.x), y: Number(el.dataset.y), scale: 0.12, opacity: 0, duration: 0.6, ease: 'power3.in', transformOrigin: '0% 0%' }, saat)
      tl.from(q('[data-butuh]')[i], { x: -20, opacity: 0, duration: 0.4 }, saat + 0.52)
      garis(tl, q('[data-centang]')[i], { duration: 0.35 }, saat + 0.62)
    })
    tl.from(q('[data-cap]'), { scale: 2.6, opacity: 0, duration: 0.4, ease: 'power4.in', ...TENGAH }, 4.7)
      .to(q('[data-kertas]'), { y: 7, duration: 0.09, yoyo: true, repeat: 1 }, 5.08)
      .from(q('[data-label]'), { scale: 0, opacity: 0, duration: 0.55, ease: 'back.out(2.4)', stagger: 0.09, ...TENGAH }, 5.15)
  },

  dashboard(tl, q) {
    tl.from(q('[data-papan]'), { y: 80, scale: 0.9, opacity: 0, duration: 0.9, ease: 'back.out(1.3)', ...TENGAH }, 0).from(q('[data-kartu]'), { y: 34, opacity: 0, duration: 0.5, stagger: 0.12 }, 0.45)
    q('[data-nilai]').forEach((el, i) => {
      const { nilai, akhir } = el.dataset
      const hitung = { n: 0 }
      tl.to(hitung, { n: Number(nilai), duration: 1.5, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(hitung.n).toLocaleString('id-ID') + akhir) }, 0.6 + i * 0.12)
    })
    tl.from(q('[data-batang]'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.8, ease: 'back.out(1.7)', stagger: 0.09 }, 1)
    garis(tl, q('[data-tren]'), { duration: 1.1, ease: 'power1.inOut' }, 1.9)
    tl.from(q('[data-donat]'), { strokeDasharray: '0 100', duration: 1.2, ease: 'power2.inOut' }, 1.3)
      .from(q('[data-kursor]'), { x: 190, y: 160, opacity: 0, duration: 1.1, ease: 'power2.inOut' }, 2.8)
      .to(q('[data-batang="5"]'), { scaleX: 1.2, transformOrigin: '50% 100%', duration: 0.25, yoyo: true, repeat: 1 }, 3.8)
      .from(q('[data-info]'), { scale: 0, duration: 0.45, ease: 'back.out(2)', transformOrigin: '50% 100%' }, 3.85)
  },

  proyek(tl, q) {
    tl.from(q('[data-pihak]'), { scale: 0, duration: 0.65, ease: 'back.out(1.9)', stagger: 0.16, ...TENGAH }, 0).from(q('[data-tengah]'), { scale: 0, rotation: -120, duration: 0.8, ease: 'back.out(1.7)', ...TENGAH }, 0.75)
    garis(tl, q('[data-jalur]'), { duration: 0.6, stagger: 0.14, ease: 'power2.inOut' }, 0.6)
    tl.from(q('[data-pesan]'), { opacity: 0, duration: 0.3 }, 1.5)
    q('[data-tugas]').forEach((el, i) => {
      tl.from(el, { x: i % 2 ? 380 : -380, opacity: 0, duration: 0.7, ease: 'power3.out' }, 1.2 + i * 0.16)
        .from(q('[data-maju]')[i], { scaleX: 0, duration: 1, ease: 'power2.inOut' }, 2 + i * 0.75)
        .from(q('[data-beres]')[i], { scale: 0, duration: 0.45, ease: 'back.out(3)', ...TENGAH }, 2.95 + i * 0.75)
    })
  },

  aplikasi(tl, q) {
    const arah = { kiri: { x: -160 }, atas: { y: -120 }, kanan: { x: 190 } }
    tl.from(q('[data-jendela]'), { y: -90, opacity: 0, duration: 0.8, ease: 'back.out(1.4)' }, 0)
    q('[data-potong]').forEach((el, i) => tl.from(el, { ...arah[el.dataset.potong], opacity: 0, duration: 0.6, ease: 'back.out(1.3)' }, 0.55 + i * 0.14))
    tl.from(q('[data-tombol]'), { scale: 0, duration: 0.5, ease: 'back.out(2)', ...TENGAH }, 1.35)
    q('[data-ketik]').forEach((el, i) => {
      const teks = el.textContent
      const ketik = { n: 0 }
      tl.to(ketik, { n: teks.length, duration: 0.6, ease: 'none', onUpdate: () => (el.textContent = teks.slice(0, Math.round(ketik.n))) }, 1.75 + i * 0.6)
    })
    tl.from(q('[data-kursor]'), { x: 210, y: 90, opacity: 0, duration: 0.8, ease: 'power2.inOut' }, 3.3).to(q('[data-tombol]'), { scale: 0.88, duration: 0.12, yoyo: true, repeat: 1, ...TENGAH }, 4.1)
    garis(tl, q('[data-kabel]'), { duration: 0.35 }, 4.3)
    tl.from(q('[data-basis]'), { y: 60, opacity: 0, duration: 0.5, ease: 'back.out(1.8)', stagger: 0.1 }, 4.35)
      .from(q('[data-ponsel]'), { y: 440, rotation: 14, duration: 0.8, ease: 'back.out(1.2)' }, 4.7)
      .from(q('[data-status]'), { scale: 0, duration: 0.5, ease: 'back.out(2.6)', ...TENGAH }, 5.5)
  },
}

/** Memutar animasi `nama` di dalam `akar`. Mengembalikan fungsi untuk mengembalikan gambarnya seperti semula. */
export function mainkan(nama, akar) {
  const teks = [...akar.querySelectorAll('[data-nilai], [data-ketik]')].map((el) => [el, el.textContent])
  const konteks = gsap.context((diri) => ADEGAN[nama](gsap.timeline({ defaults: { ease: 'power2.out' } }), diri.selector), akar)
  return () => {
    konteks.revert()
    teks.forEach(([el, isi]) => (el.textContent = isi))
  }
}
