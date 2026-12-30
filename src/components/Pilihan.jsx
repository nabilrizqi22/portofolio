import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useBahasa from '../hooks/useBahasa.js'
import useTerlihat from '../hooks/useTerlihat.js'
import { tautanAman, tautanWhatsapp } from '../utils/tautan.js'
import { ada, pecah } from '../utils/teks.js'
import JudulBagian from './JudulBagian.jsx'
import Muncul from './Muncul.jsx'
import Tombol from './Tombol.jsx'

const PESAN = {
  id: (nama) => ({
    subjek: `Tanya soal: ${nama}`,
    isi: `Halo Nabil,\r\n\r\nSaya tertarik dengan: ${nama}.\r\n\r\nNama atau usaha saya:\r\nKebutuhan saya secara singkat:\r\nTarget selesai (kalau ada):\r\n`,
  }),
  en: (nama) => ({
    subjek: `Question about: ${nama}`,
    isi: `Hi Nabil,\r\n\r\nI am interested in: ${nama}.\r\n\r\nMy name or business:\r\nWhat I need, in short:\r\nTarget date (if any):\r\n`,
  }),
}

const NAIK = 'animate-naik motion-reduce:animate-none print:animate-none'
const jeda = (ms) => ({ animationDelay: `${ms}ms` })

function Rincian({ label, mulai, children }) {
  const { t } = useBahasa()
  return (
    <div style={jeda(mulai)} className={NAIK}>
      <h4 className="mt-6 text-[12.5px] leading-normal font-semibold tracking-[.06em] text-muted uppercase">{t(label)}</h4>
      {children}
    </div>
  )
}

/** Contoh hasil yang bisa dibuka calon pelanggan. */
function Contoh({ daftar }) {
  const { t } = useBahasa()
  const siap = daftar.filter((x) => x.tautan)
  if (!siap.length) return null
  return (
    <ul className={`mt-5 grid gap-x-4 gap-y-6 print:hidden ${siap.length > 1 ? 'sm:grid-cols-2' : ''}`}>
      {siap.map((x, i) => (
        <li key={x.tautan} style={jeda(80 + i * 110)} className={`group/demo flex flex-col items-start ${NAIK}`}>
          {x.gambar && (
            <div className="w-full overflow-hidden rounded-2xl border border-line transition-[box-shadow,translate] duration-500 ease-halus group-hover/demo:-translate-y-1 group-hover/demo:shadow-[0_18px_40px_rgba(11,32,25,.18)] motion-reduce:translate-none">
              <img src={tautanAman(x.gambar)} alt="" width="1200" height="750" loading="lazy" className="aspect-16/10 w-full object-cover object-top transition-[scale] duration-700 ease-halus group-hover/demo:scale-107 motion-reduce:scale-none" />
            </div>
          )}
          <div className="mt-3 text-[17px] leading-snug font-semibold">{t(x.nama)}</div>
          <Tombol href={tautanAman(x.tautan)} gaya="lime" luar className="mt-2.5">
            {t({ id: 'Lihat demo', en: 'See the demo' })}
            <span className="sr-only">: {t(x.nama)}</span>
          </Tombol>
        </li>
      ))}
    </ul>
  )
}

function Penjelasan({ data, umum }) {
  const { t, bahasa } = useBahasa()
  const nama = t(data.nama)
  const { subjek, isi } = PESAN[bahasa](nama)
  const wa = tautanWhatsapp(umum.whatsapp)
  const email = `mailto:${umum.email}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(isi)}`
  return (
    <>
      <h3 className={`${NAIK} font-display text-[clamp(25px,5vw,34px)] leading-[1.1] font-extrabold tracking-[-.02em]`}>{nama}</h3>
      <Contoh daftar={data.demo ?? []} />
      {ada(data.cocok) && (
        <Rincian label={{ id: 'Cocok kalau', en: 'A good fit if' }} mulai={180}>
          <p className="mt-1.5 text-body">{t(data.cocok)}</p>
        </Rincian>
      )}
      {ada(data.fitur) && (
        <Rincian label={{ id: 'Biasanya berisi', en: 'Usually includes' }} mulai={260}>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {pecah(t(data.fitur)).map((x, i) => (
              <li key={x} style={jeda(340 + i * 60)} className="animate-pil motion-reduce:animate-none print:animate-none rounded-2xl bg-mint px-3 py-1 text-sm leading-normal font-medium text-body">
                {x}
              </li>
            ))}
          </ul>
        </Rincian>
      )}
      {ada(data.siapkan) && (
        <Rincian label={{ id: 'Yang perlu disiapkan', en: 'What to prepare' }} mulai={340}>
          <p className="mt-1.5 text-body">{t(data.siapkan)}</p>
        </Rincian>
      )}
      <div style={jeda(420)} className={`mt-auto flex flex-wrap gap-3 pt-7 print:hidden ${NAIK}`}>
        {wa && (
          <Tombol href={`${wa}?text=${encodeURIComponent(isi)}`} luar className="flex-[1_1_200px] lg:flex-none">
            {t({ id: 'Tanya lewat WhatsApp', en: 'Ask on WhatsApp' })}
          </Tombol>
        )}
        <Tombol href={email} gaya={wa ? 'garis' : 'gelap'} className="flex-[1_1_200px] lg:flex-none">
          {t({ id: 'Tanya lewat email', en: 'Ask by email' })}
        </Tombol>
      </div>
    </>
  )
}

/** Latar gelap yang meluncur ke tombol yang dipilih */
function useSorotan(kini) {
  const daftar = useRef(null)
  const [gaya, setGaya] = useState(null)
  useLayoutEffect(() => {
    const ukur = () => {
      const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = daftar.current.querySelectorAll('button')[kini]
      setGaya({ left, top, width, height })
    }
    ukur()
    const pantau = new ResizeObserver(ukur)
    pantau.observe(daftar.current)
    return () => pantau.disconnect()
  }, [kini])
  return [daftar, gaya]
}

/** Menempel di layar. Yang lebih tinggi dari layar baru menempel setelah bagian bawahnya terbaca. */
function KartuPilihan({ lewat, children }) {
  const [ref, terlihat] = useTerlihat()
  const [tinggi, setTinggi] = useState(0)
  useLayoutEffect(() => {
    const pantau = new ResizeObserver(([x]) => setTinggi(x.target.offsetHeight))
    pantau.observe(ref.current)
    return () => pantau.disconnect()
  }, [ref])
  return (
    <li
      ref={ref}
      inert={lewat}
      data-tunggu={terlihat ? undefined : ''}
      style={{ top: `min(var(--atas), calc(100svh - ${tinggi + 20}px))` }}
      className={`sticky flex min-h-[min(calc(100svh-var(--atas)-20px),600px)] flex-col rounded-3xl bg-white p-[clamp(24px,4vw,40px)] shadow-[0_-10px_40px_rgba(11,32,25,.1)] transition-[opacity,scale] duration-500 ease-halus motion-reduce:static motion-reduce:opacity-100 motion-reduce:transition-none print:static print:mb-6 print:min-h-0 print:scale-none print:break-inside-avoid print:opacity-100 ${lewat ? 'scale-94 opacity-0 motion-reduce:scale-none' : ''}`}
    >
      {children}
    </li>
  )
}

/** Posisi asli sebuah kartu di halaman, tanpa pengaruh posisi menempelnya. */
function posisi(daftar, urutan) {
  const jarak = parseFloat(getComputedStyle(daftar).rowGap) || 0
  let y = daftar.getBoundingClientRect().top + window.scrollY
  for (let i = 0; i < urutan; i++) y += daftar.children[i].offsetHeight + jarak
  return y
}

/** Calon pelanggan menggulir atau memilih jenis aplikasi, lalu bertanya dengan pesan yang sudah terisi. */
export default function Pilihan({ data, umum }) {
  const { t } = useBahasa()
  const [kini, setKini] = useState(0)
  const kartu = useRef(null)
  const jumlah = data.item.length
  const [daftar, sorotan] = useSorotan(Math.min(kini, jumlah - 1))

  useEffect(() => {
    const cek = () => {
      const batas = window.scrollY + window.innerHeight * 0.45
      let i = jumlah - 1
      while (i > 0 && posisi(kartu.current, i) > batas) i--
      setKini(i)
    }
    cek()
    window.addEventListener('scroll', cek, { passive: true })
    window.addEventListener('resize', cek)
    return () => {
      window.removeEventListener('scroll', cek)
      window.removeEventListener('resize', cek)
    }
  }, [jumlah])

  // Di HP daftarnya mendatar, jadi pilihan yang aktif digeser ke tengah
  useEffect(() => {
    const el = daftar.current
    const tombol = el.querySelectorAll('button')[kini]
    if (tombol) el.scrollTo({ left: tombol.offsetLeft - (el.clientWidth - tombol.offsetWidth) / 2 })
  }, [kini, daftar])

  const tuju = (i) => window.scrollTo({ top: posisi(kartu.current, i) - parseFloat(getComputedStyle(kartu.current).getPropertyValue('--atas')) })

  return (
    <section id="pilihan" className="bg-mint py-section print:py-8">
      <div className="wadah">
        <JudulBagian>{t(data.judul)}</JudulBagian>
        <Muncul as="p" className="mt-3.5 max-w-[640px] text-[#2A4A42]">
          {t(data.teks)}
        </Muncul>
        <div className="mt-[clamp(20px,5vw,44px)] md:grid md:grid-cols-[minmax(240px,340px)_1fr] md:items-start md:gap-8">
          <div className="sticky top-0 z-10 -mx-gutter bg-mint pt-[80px] pb-3 md:top-[96px] md:mx-0 md:bg-transparent md:p-0 print:hidden">
            <div role="group" aria-label={t(data.judul)} ref={daftar} className="relative flex gap-2 overflow-x-auto scroll-smooth px-gutter [scrollbar-width:none] md:grid md:overflow-visible md:px-0 motion-reduce:scroll-auto">
              {sorotan && <span aria-hidden="true" style={sorotan} className="absolute z-1 rounded-[27px] bg-ink transition-[left,top,width,height] duration-[450ms] ease-geser md:rounded-2xl motion-reduce:transition-none" />}
              {data.item.map((x, i) => (
                <button
                  key={i}
                  type="button"
                  aria-current={i === kini ? 'true' : undefined}
                  onClick={() => tuju(i)}
                  className={`relative min-h-11 flex-none rounded-full px-[18px] text-left text-[15px] leading-tight font-semibold transition-[background-color,color,translate] duration-200 md:min-h-[min(54px,calc((100svh-170px)/7))] md:rounded-2xl md:px-5 md:text-[17px] motion-reduce:transition-none ${
                    i === kini ? 'z-2 text-lime' : 'bg-white hover:bg-[#C4E6DA] md:hover:translate-x-1'
                  }`}
                >
                  {t(x.nama)}
                </button>
              ))}
            </div>
          </div>
          <ol ref={kartu} className="flex min-w-0 flex-col gap-y-[24svh] after:content-[''] [--atas:146px] md:[--atas:96px] motion-reduce:gap-y-6 print:block">
            {data.item.map((x, i) => (
              <KartuPilihan key={i} lewat={i < kini}>
                <Penjelasan data={x} umum={umum} />
              </KartuPilihan>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
