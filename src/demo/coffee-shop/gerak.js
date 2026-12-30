import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { siapkanGelas } from './rangkaian.js'

gsap.registerPlugin(ScrollTrigger, SplitText)

const BOLEH = '(prefers-reduced-motion: no-preference)'
/** Harus sama dengan varian `tancap` di index.css: layar cukup tinggi untuk bagian yang menempel. */
const TANCAP = `${BOLEH} and (min-height: 740px), ${BOLEH} and (min-width: 768px) and (min-height: 560px)`

export const bolehBergerak = () => matchMedia(BOLEH).matches

/** Menggeser sebuah angka dengan halus. Mengembalikan fungsi untuk menghentikannya. */
export function geser(benda, ke, durasi, saatBerubah) {
  const t = gsap.to(benda, { nilai: ke, duration: bolehBergerak() ? durasi : 0, ease: 'power2.inOut', onUpdate: () => saatBerubah(benda.nilai) })
  return () => t.kill()
}

/** Gambar menu melompat ke daftar pesanan. */
export function terbang(gambar) {
  if (!gambar || !bolehBergerak()) return
  const tujuan = document.querySelector('[data-tujuan]')
  if (!tujuan) return
  const a = gambar.getBoundingClientRect()
  const b = tujuan.getBoundingClientRect()
  const salinan = gambar.cloneNode(true)
  Object.assign(salinan.style, { position: 'fixed', left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, zIndex: 50, pointerEvents: 'none' })
  document.body.append(salinan)
  const y = b.top + b.height / 2 - a.top - a.height / 2
  gsap
    .timeline({ onComplete: () => salinan.remove() })
    .to(salinan, { x: b.left + b.width / 2 - a.left - a.width / 2, duration: 0.75, ease: 'power1.in' }, 0)
    .to(salinan, { y, duration: 0.75, ease: 'power3.out' }, 0)
    .to(salinan, { scale: 0.18, rotate: 25, duration: 0.75, ease: 'power2.in' }, 0)
    .fromTo(tujuan, { scale: 1 }, { scale: 1.12, duration: 0.12, yoyo: true, repeat: 1, clearProps: 'transform' }, 0.72)
}

/** Saat halaman dibuka: kedai mendekat dan panel jam menyusul. */
function pembukaan(cari) {
  gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .from(cari('[data-layar] [data-paralaks]'), { yPercent: 9, scale: 1.05, opacity: 0, transformOrigin: '50% 100%', duration: 1.6 }, 0.1)
    .from(cari('[data-nav]'), { yPercent: -130, duration: 1, clearProps: 'transform' }, 0.2)
    .from(cari('[data-panel] > *'), { y: 40, opacity: 0, duration: 0.9, stagger: 0.12 }, 0.7)
}

/** Awan dan kedai bergeser sedikit mengikuti kursor, supaya terasa ada jaraknya. */
function ikutKursor(cari) {
  const lapis = [
    [cari('[data-awan]'), 26],
    [cari('[data-layar] [data-paralaks]'), -10],
  ].map(([el, jauh]) => [gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3.out' }), jauh])
  const saat = (e) => lapis.forEach(([ke, jauh]) => ke((e.clientX / innerWidth - 0.5) * jauh))
  addEventListener('pointermove', saat, { passive: true })
  return () => removeEventListener('pointermove', saat)
}

/** Menggulir membawa pengunjung masuk lewat jendela kedai. */
function masukKedai(cari) {
  const [wadah] = cari('[data-pembuka]')
  const [layar] = cari('[data-layar]')
  const [kedai] = cari('[data-layar] [data-kedai]')
  // Gambar kedai selebar 26 meter. Titik tuju ada di tengah jendela: 1 m di kiri, 1,75 m dari lantai.
  const ukur = () => {
    const k = kedai.offsetWidth / 26
    const x = 12 * k
    const y = kedai.offsetHeight - (1.75 + 0.35) * k
    const skala = Math.max(layar.clientWidth / (3.9 * k), layar.clientHeight / (1.8 * k))
    const bingkai = kedai.offsetParent.offsetParent
    return { x, y, skala, geserX: layar.clientWidth / 2 - x - kedai.offsetLeft, geserY: layar.clientHeight / 2 - bingkai.offsetTop - kedai.offsetTop - y }
  }
  gsap
    .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: wadah, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true } })
    .to(cari('[data-judul]'), { yPercent: -70, scale: 1.08, duration: 0.45 }, 0)
    .to(cari('[data-judul]'), { opacity: 0, duration: 0.2 }, 0.12)
    .to(cari('[data-panel]'), { opacity: 0, y: 60, duration: 0.25 }, 0.02)
    .fromTo(kedai, { transformOrigin: () => `${ukur().x}px ${ukur().y}px`, scale: 1, x: 0, y: 0 }, { scale: () => ukur().skala, duration: 0.72, ease: 'power2.in' }, 0)
    .to(kedai, { x: () => ukur().geserX, y: () => ukur().geserY, duration: 0.72, ease: 'power1.inOut' }, 0)
    .fromTo(cari('[data-dalam]'), { opacity: 0 }, { opacity: 1, duration: 0.16 }, 0.5)
    .fromTo(cari('[data-dalam] img'), { scale: 0.72 }, { scale: 1, duration: 0.24, ease: 'power1.out' }, 0.5)
    .to(cari('[data-dalam] img'), { scale: 1.09, duration: 0.26 }, 0.74)
}

/** Gelas terisi lapis demi lapis, dan keterangannya berganti. */
function seduh(cari) {
  const langkah = cari('[data-langkah]')
  const [latar] = cari('[data-latar]')
  gsap.set(langkah.slice(1), { autoAlpha: 0, y: 40 })
  const gelas = siapkanGelas(cari('[data-gelas]')[0])
  const putar = { n: 0 }
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: cari('[data-seduh]')[0], start: 'top 35%', end: 'bottom bottom', scrub: 0.6 } })
  tl.to(putar, { n: 1, duration: 4, onUpdate: () => gelas.ke(putar.n) }, 0)
  langkah.forEach((el, i) => {
    if (!i) return
    tl.to(langkah[i - 1], { autoAlpha: 0, y: -40, duration: 0.18, ease: 'power2.in' }, i - 0.2)
      .to(el, { autoAlpha: 1, y: 0, duration: 0.22, ease: 'power2.out' }, i)
      .to(latar, { backgroundColor: el.dataset.warna, duration: 0.4 }, i - 0.2)
  })
  langkah.forEach((el, i) => i && tl.fromTo(el.querySelector('[data-bahan]'), { scale: 0.4, rotate: -40, y: -60 }, { scale: 1, rotate: 0, y: 0, duration: 0.35, ease: 'back.out(1.8)' }, i))
  tl.to({}, { duration: 0.25 })
  return gelas.lepas
}

function saatDigulir(cari) {
  // Judul naik per baris
  cari('[data-baris-judul]').forEach((el) =>
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 1.15, ease: 'power4.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 86%', once: true } }),
    }),
  )

  // Kalimat menyala per kata, gambar kecil di dalamnya membuka
  const [cerita] = cari('[data-cerita]')
  gsap.fromTo(cari('[data-kata]'), { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.08, scrollTrigger: { trigger: cerita, start: 'top 80%', end: 'bottom 55%', scrub: true } })
  cari('[data-sisipan]').forEach((el) => {
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: 'top 88%', end: 'top 55%', scrub: 0.6 } })
      .fromTo(el, { clipPath: 'inset(0% 50% 0% 50% round 99px)' }, { clipPath: 'inset(0% 0% 0% 0% round 99px)', ease: 'none' }, 0)
      .fromTo(el.firstElementChild, { yPercent: 70, rotate: -25 }, { yPercent: 0, rotate: 0, ease: 'none' }, 0)
  })

  // Bahan-bahan melayang dengan kecepatan berbeda, supaya terasa ada jaraknya
  cari('[data-hias]').forEach((el) => {
    const { jauh, putar } = el.dataset
    const p = matchMedia('(max-width: 767px)').matches ? 0.35 : 1
    gsap.fromTo(el, { y: jauh * p, rotate: -putar / 2 }, { y: -jauh * p, rotate: putar / 2, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.8 } })
  })

  // Foto meja membuka sampai selebar layar
  const [bentang] = cari('[data-bentang]')
  gsap
    .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: bentang, start: 'top 95%', end: 'top 12%', scrub: 0.5 } })
    .fromTo(bentang, { clipPath: 'inset(9% 22% 9% 22% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, 0)
    .fromTo(bentang.firstElementChild, { scale: 1.3 }, { scale: 1.02 }, 0)

  // Paragraf dan daftar muncul dari bawah
  cari('[data-muncul]').forEach((el) => gsap.from(el, { y: 36, opacity: 0, duration: 1, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }))

  // Garis kemajuan di menu bar
  gsap.fromTo(cari('[data-kemajuan]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })

  // Menu datang bergantian
  const menu = cari('[data-menu]')
  gsap.set(menu, { y: 70, opacity: 0 })
  ScrollTrigger.batch(menu, { start: 'top 92%', once: true, onEnter: (el) => gsap.to(el, { y: 0, opacity: 1, duration: 1, ease: 'power4.out', stagger: 0.09, clearProps: 'all' }) })
  gsap.from(cari('[data-samping]'), { x: 90, opacity: 0, duration: 1.1, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: cari('[data-samping]')[0], start: 'top 90%', once: true } })

  // Kartu bertumpuk: kartu lama mengecil dan meredup saat kartu baru menutupinya
  const kartu = cari('[data-kartu]')
  kartu.forEach((el, i) => {
    gsap.fromTo(el.querySelector('[data-foto]'), { yPercent: -9, scale: 1.28 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 15%', scrub: 0.5 } })
    const berikut = kartu[i + 1]
    if (!berikut) return
    gsap
      .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: berikut, start: 'top bottom', end: 'top 96px', scrub: true } })
      .to(el.firstElementChild, { scale: 0.9, duration: 1 }, 0)
      .to(el.querySelector('[data-redup]'), { opacity: 0.45, duration: 1 }, 0)
  })

  gsap.fromTo(cari('[data-jam-buka]'), { scale: 0.78, y: 90 }, { scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: cari('[data-jam-buka]')[0], start: 'top bottom', end: 'top 45%', scrub: 0.6 } })

  // Penutup: huruf muncul satu per satu dari balik tepi
  gsap.fromTo(cari('[data-huruf]'), { yPercent: 115, rotate: 6 }, { yPercent: 0, rotate: 0, ease: 'back.out(1.7)', stagger: 0.08, scrollTrigger: { trigger: cari('[data-nama]')[0], start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } })
}

/** Kartu kemasan miring mengikuti kursor. */
function miring(cari) {
  if (!matchMedia('(hover: hover)').matches) return () => {}
  const lepas = cari('[data-miring]').map((el) => {
    const x = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' })
    const y = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' })
    const gerak = (e) => {
      const k = el.parentElement.getBoundingClientRect()
      x(((e.clientX - k.left) / k.width - 0.5) * 12)
      y(((e.clientY - k.top) / k.height - 0.5) * -10)
    }
    const pergi = () => {
      x(0)
      y(0)
    }
    el.parentElement.addEventListener('pointermove', gerak)
    el.parentElement.addEventListener('pointerleave', pergi)
    return () => {
      el.parentElement.removeEventListener('pointermove', gerak)
      el.parentElement.removeEventListener('pointerleave', pergi)
    }
  })
  return () => lepas.forEach((f) => f())
}

/** Pita minuman melaju lebih cepat selama halaman digulir. */
function pitaMelaju(cari, lenis) {
  const [animasi] = cari('[data-pita]')[0].getAnimations()
  if (!animasi) return
  const laju = { n: 1 }
  const atur = gsap.quickTo(laju, 'n', { duration: 0.5, ease: 'power2.out', onUpdate: () => animasi.updatePlaybackRate(laju.n) })
  lenis.on('scroll', ({ velocity }) => atur(1 + Math.min(Math.abs(velocity) / 6, 7)))
}

/** Memasang semua animasi halaman. Pengunjung yang mematikan animasi di perangkatnya mendapat halaman diam. */
export function pasangGerak(akar) {
  const mm = gsap.matchMedia(akar)
  const cari = gsap.utils.selector(akar)
  mm.add(BOLEH, () => {
    const lenis = new Lenis({ lerp: 0.11, anchors: true })
    const detak = (t) => lenis.raf(t * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(detak)
    gsap.ticker.lagSmoothing(0)

    pembukaan(cari)
    saatDigulir(cari)
    const lepasKursor = ikutKursor(cari)
    const lepasMiring = miring(cari)
    pitaMelaju(cari, lenis)

    // Tinggi halaman berubah saat menu disaring atau pesanan bertambah
    let tunda
    const pantau = new ResizeObserver(() => {
      clearTimeout(tunda)
      tunda = setTimeout(() => ScrollTrigger.refresh(), 150)
    })
    pantau.observe(akar)
    return () => {
      clearTimeout(tunda)
      lepasKursor()
      lepasMiring()
      pantau.disconnect()
      gsap.ticker.remove(detak)
      lenis.destroy()
    }
  })
  mm.add(TANCAP, () => {
    masukKedai(cari)
    return seduh(cari)
  })
  // Layar pendek: gelas tidak menempel, jadi terisi selama lewat di layar
  mm.add(`${BOLEH} and (max-height: 739px) and (max-width: 767px), ${BOLEH} and (max-height: 559px)`, () => {
    const [kanvas] = cari('[data-gelas]')
    const gelas = siapkanGelas(kanvas)
    const putar = { n: 0 }
    gsap.to(putar, { n: 1, ease: 'none', onUpdate: () => gelas.ke(putar.n), scrollTrigger: { trigger: kanvas, start: 'top 75%', end: 'bottom 60%', scrub: 0.5 } })
    return gelas.lepas
  })
  return () => mm.revert()
}
