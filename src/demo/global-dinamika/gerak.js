import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { siapkanLaptop } from './laptop.js'

gsap.registerPlugin(ScrollTrigger)

const BOLEH = '(prefers-reduced-motion: no-preference)'
/** Harus sama dengan varian `tancap` di index.css */
const TANCAP = `${BOLEH} and (min-height: 600px)`
const LEBAR = '(min-width: 1024px)'
/** Laptop sudah sedikit terbuka saat halaman dibuka */
const AWAL = 0.2

/** Laptop terbuka, bidang biru melebar, layarnya menjadi dasbor, lalu dasbor terurai menjadi tiga lapisan. */
function bukaLaptop(cari) {
  const [layar] = cari('[data-layar]')
  const [kotak] = cari('[data-kotak]')
  const [kanvas] = cari('[data-laptop]')
  const [dasbor] = cari('[data-dasbor]')
  const [bidang] = cari('[data-bidang]')
  const [data, aturan] = cari('[data-lapis]')
  const laptop = siapkanLaptop(kanvas)
  const putar = { n: AWAL }
  laptop.ke(AWAL)
  const lebar = () => matchMedia(LEBAR).matches
  const w = () => layar.clientWidth
  const jarak = () => kotak.offsetWidth * (lebar() ? 0.2 : 0.24)
  gsap.from(kotak.parentElement, { opacity: 0, xPercent: lebar() ? 12 : 0, yPercent: lebar() ? 0 : 12, duration: 1.4, delay: 0.3, ease: 'power3.out' })
  gsap
    .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: cari('[data-pembuka]')[0], start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true } })
    .fromTo(kotak, { x: () => (lebar() ? w() * 0.255 : 0), y: () => (lebar() ? 0 : innerHeight * 0.25), scale: () => (lebar() ? (w() * 0.68) / kotak.offsetWidth : 1) }, { x: 0, y: 0, scale: 1, duration: 0.3, ease: 'power1.inOut' }, 0.04)
    .to(putar, { n: 1, duration: 0.44, onUpdate: () => laptop.ke(putar.n) }, 0)
    .to(bidang, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.22, ease: 'power1.in' }, 0.06)
    .to(cari('[data-judul]'), { x: () => (lebar() ? -w() * 0.25 : 0), y: () => (lebar() ? 0 : -80), autoAlpha: 0, duration: 0.14, ease: 'power1.in' }, 0.04)
    .fromTo(kanvas, { '--alas': '0%' }, { '--alas': '26%', duration: 0.08 }, 0.12)
    .to(kanvas, { '--alas': '0%', duration: 0.08 }, 0.34)
    .to(dasbor, { opacity: 1, duration: 0.04 }, 0.42)
    .to(kanvas, { opacity: 0, duration: 0.02 }, 0.46)
    .fromTo(cari('[data-dasbor] [data-garis]'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.14 }, 0.46)
    .set([data, aturan], { opacity: 1 }, 0.54)
    .to(kotak, { rotationX: 54, rotationZ: -34, scale: () => (lebar() ? Math.min(0.45, (w() - 400) / 1.45 / kotak.offsetWidth) : Math.min(0.74, (innerHeight - 330) / 1.15 / kotak.offsetWidth)), x: () => (lebar() ? w() * 0.17 : 0), y: () => (lebar() ? 0 : innerHeight * 0.17), duration: 0.2, ease: 'power2.inOut' }, 0.56)
    .to(dasbor, { z: jarak, duration: 0.2, ease: 'power2.inOut' }, 0.62)
    .to(data, { z: () => -jarak(), duration: 0.2, ease: 'power2.inOut' }, 0.62)
    .fromTo(cari('[data-keterangan]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0.68)
    .fromTo(cari('[data-keterangan] > p, [data-keterangan] li'), { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.08, stagger: 0.045, ease: 'power2.out' }, 0.68)
    .to(kotak, { rotationZ: -28, duration: 0.12 }, 0.8)
    .to({}, { duration: 0.06 }, 0.94)
  return laptop.lepas
}

/** Sistem yang berserakan merapat, lalu kabelnya tersambung satu per satu. */
function hubungkan(cari) {
  const [panggung] = cari('[data-panggung]')
  const kabel = cari('[data-kabel]')
  const sistem = cari('[data-sistem]')
  const { width: w, height: h } = panggung.viewBox.baseVal
  const serak = [
    [-0.09, 0.1, -14],
    [0.06, -0.09, 12],
    [0.08, 0.11, 13],
    [-0.07, -0.08, -11],
    [0.04, -0.02, 8],
  ]
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: cari('[data-terhubung]')[0], start: 'top 60%', end: 'bottom bottom', scrub: 0.6 } })
  gsap.set(kabel, { strokeDasharray: '1 2', strokeDashoffset: 1, opacity: 0 })
  gsap.set(cari('[data-paket]'), { opacity: 0 })
  tl.fromTo(sistem, { x: (i) => serak[i][0] * w, y: (i) => serak[i][1] * h, rotation: (i) => serak[i][2], opacity: 0, transformOrigin: '50% 50%' }, { opacity: 1, duration: 0.14, stagger: 0.02 }, 0.02)
    .fromTo(cari('[data-pusat]'), { opacity: 0, scale: 0.6, transformOrigin: '50% 80%' }, { opacity: 1, scale: 1, duration: 0.18, ease: 'back.out(1.6)' }, 0.34)
    .to(sistem, { x: 0, y: 0, rotation: 0, duration: 0.24, ease: 'power2.inOut', stagger: 0.015 }, 0.32)
    .to(cari('[data-sebelum]'), { opacity: 0, y: -24, duration: 0.07 }, 0.38)
    .fromTo(cari('[data-sesudah]'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.08 }, 0.46)
  kabel.forEach((el, i) => tl.set(el, { opacity: 1 }, 0.58 + i * 0.05).to(el, { strokeDashoffset: 0, duration: 0.13 }, 0.58 + i * 0.05))
  tl.to(cari('[data-paket]'), { opacity: 1, duration: 0.05, stagger: 0.03 }, 0.8).to({}, { duration: 0.12 }, 0.9)
}

function saatDigulir(cari) {
  const masuk = (el, start = 'top 88%') => ({ trigger: el, start, once: true })
  // Judul tersapu dari kiri ke kanan
  cari('[data-sapu]').forEach((el) => gsap.fromTo(el, { clipPath: 'inset(-10% 100% -20% 0%)', x: -40 }, { clipPath: 'inset(-10% -5% -20% 0%)', x: 0, duration: 1.2, ease: 'power3.inOut', clearProps: 'all', scrollTrigger: masuk(el) }))
  cari('[data-muncul]').forEach((el) => gsap.from(el, { y: 36, opacity: 0, duration: 1, ease: 'power3.out', clearProps: 'all', scrollTrigger: masuk(el, 'top 92%') }))
  cari('[data-hias]').forEach((el) => {
    const { putar } = el.dataset
    gsap.fromTo(el.firstElementChild, { rotate: -putar / 2, scale: 0.86 }, { rotate: putar / 2, scale: 1.06, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 } })
  })

  // Kebiasaan lama dicoret, lalu gantinya muncul
  cari('[data-kebiasaan]').forEach((el) => {
    const [lama] = el.querySelectorAll('[data-lama]')
    gsap
      .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top 74%', end: 'top 40%', scrub: 0.5 } })
      .fromTo(lama, { '--coret': '0%' }, { '--coret': '100%', duration: 0.6 })
      .to(lama, { opacity: 0.62, duration: 0.3 }, 0.5)
      .from(el.querySelector('[data-baru]'), { opacity: 0, x: 40, duration: 0.4 }, 0.6)
  })

  const [panel] = cari('[data-panel-layanan]')
  gsap.from(panel.children, { y: 160, duration: 1.1, ease: 'power4.out', stagger: 0.08, clearProps: 'transform', scrollTrigger: masuk(panel, 'top 95%') })

  // Pembanding membesar saat datang
  gsap.fromTo(cari('[data-banding]'), { scale: 0.84, y: 80 }, { scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: cari('[data-banding]')[0], start: 'top bottom', end: 'top 40%', scrub: 0.6 } })

  // Tombol papan ketik jatuh ke tempatnya, lalu ditekan bergantian
  const [papan] = cari('[data-papan]')
  gsap
    .timeline({ scrollTrigger: masuk(papan, 'top 75%') })
    .from(cari('[data-tuts]'), { y: -140, opacity: 0, rotate: () => gsap.utils.random(-14, 14), duration: 0.8, ease: 'bounce.out', stagger: 0.07 })
    .to(cari('[data-tuts]'), { y: 6, duration: 0.09, stagger: 0.06, repeat: 1, yoyo: true, clearProps: 'transform' })

  // Cara kerja: kabel berjalan, nomor menyala saat dilewati
  const [daftar] = cari('[data-langkah-daftar]')
  const datar = matchMedia(LEBAR).matches
  gsap.fromTo(cari('[data-kabel-jalan]'), { clipPath: datar ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: daftar, start: datar ? 'top 75%' : 'top 60%', end: datar ? 'bottom 45%' : 'bottom 60%', scrub: 0.4 } })
  cari('[data-simpul]').forEach((el, i) => gsap.to(el, { backgroundColor: '#ffc21a', color: '#0b1530', scale: 1.15, duration: 0.35, ease: 'back.out(2)', scrollTrigger: datar ? { trigger: daftar, start: `top ${72 - i * 11}%`, toggleActions: 'play none none reverse' } : { trigger: el, start: 'center 60%', toggleActions: 'play none none reverse' } }))
  cari('[data-benda]').forEach((el, i) => gsap.fromTo(el, { y: 60, rotate: -14, scale: 0.7 }, { y: 0, rotate: 4, scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: `top ${100 - (datar ? i * 6 : 0)}%`, end: `top ${60 - (datar ? i * 6 : 0)}%`, scrub: 0.7 } }))

  gsap.fromTo(cari('[data-kemajuan]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
  gsap.fromTo(cari('[data-rak] > img'), { yPercent: -33 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: cari('[data-rak]')[0], start: 'top bottom', end: 'bottom bottom', scrub: true } })
}

/** Memasang semua animasi halaman. Pengunjung yang mematikan animasi di perangkatnya mendapat halaman diam. */
export function pasangGerak(akar) {
  const mm = gsap.matchMedia(akar)
  const cari = gsap.utils.selector(akar)
  mm.add(TANCAP, () => bukaLaptop(cari))
  mm.add({ tegak: `${TANCAP} and (max-aspect-ratio: 1/1)`, rebah: `${TANCAP} and (min-aspect-ratio: 1/1)` }, () => {
    // Tunggu React menggambar susunan yang sesuai dengan bentuk layar
    let tl
    const t = requestAnimationFrame(() => (tl = gsap.context(() => hubungkan(cari), akar)))
    return () => {
      cancelAnimationFrame(t)
      tl?.revert()
    }
  })
  mm.add(BOLEH, () => {
    const lenis = new Lenis({ lerp: 0.11, anchors: true })
    const detak = (t) => lenis.raf(t * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(detak)
    gsap.ticker.lagSmoothing(0)

    saatDigulir(cari)

    let tunda
    const pantau = new ResizeObserver(() => {
      clearTimeout(tunda)
      tunda = setTimeout(() => ScrollTrigger.refresh(), 150)
    })
    pantau.observe(akar)
    return () => {
      clearTimeout(tunda)
      pantau.disconnect()
      gsap.ticker.remove(detak)
      lenis.destroy()
    }
  })
  return () => mm.revert()
}
