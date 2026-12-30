import { useLayoutEffect, useRef } from 'react'
import Banding from './Banding.jsx'
import CaraKerja from './CaraKerja.jsx'
import Cerita from './Cerita.jsx'
import { pasangGerak } from './gerak.js'
import { gambar } from './gambar.js'
import { NAV } from './isi.js'
import Kontak from './Kontak.jsx'
import Layanan from './Layanan.jsx'
import Navigasi from './Navigasi.jsx'
import Pembuka from './Pembuka.jsx'
import Teknologi from './Teknologi.jsx'
import Terhubung from './Terhubung.jsx'

const PORTOFOLIO = '../../index.html#pilihan'

function PitaDemo() {
  return (
    <div id="atas" className="relative z-10 h-11 bg-kabel text-[15px]">
      <div className="flex px-5 sm:px-10 lg:px-[clamp(36px,4vw,80px)] h-full items-center justify-between gap-6 whitespace-nowrap">
        <span>
          <span className="max-md:hidden">Contoh rancangan buatan Nabil Rizqi, bukan situs resmi PT Global Dinamika.</span>
          <span className="md:hidden">Contoh, bukan situs resmi</span>
        </span>
        <a href={PORTOFOLIO} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
          <span className="max-md:hidden">Kembali ke portofolio</span>
          <span className="md:hidden">Portofolio</span>
        </a>
      </div>
    </div>
  )
}

function Penutup() {
  const tautan = 'inline-flex min-h-11 items-center underline-offset-4 hover:text-kabel hover:underline'
  return (
    <footer className="overflow-hidden bg-tinta text-white">
      <div className="wadah pt-16">
        <div className="grid gap-x-10 gap-y-10 pb-14 max-lg:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr_1.4fr]">
          <div className="max-lg:col-span-2">
            <div className="judul text-2xl">Global Dinamika</div>
            <p className="mt-3 max-w-[330px] text-white/85">Konsultan TI untuk perusahaan yang ingin prosesnya rapi, datanya satu, dan aplikasinya benar-benar dipakai.</p>
          </div>
          <nav aria-label="Menu kaki halaman">
            <h2 className="font-semibold text-kabel">Halaman</h2>
            <ul className="mt-2">
              {NAV.map(([id, nama]) => (
                <li key={id}>
                  <a href={`#${id}`} className={tautan}>
                    {nama}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="font-semibold text-kabel">Kantor</h2>
            <p className="mt-4 text-white/85">Alamat, telepon, email, dan peta resmi perusahaan akan tampil di sini.</p>
          </div>
          <div className="max-lg:col-span-2">
            <p className="judul text-xl leading-tight">Perusahaan Anda butuh halaman seperti ini?</p>
            <a href={PORTOFOLIO} className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-kabel px-6 font-bold text-tinta transition hover:bg-white active:scale-95">
              Hubungi Nabil
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t-2 border-white/15 py-5 text-[15px] text-white/85">
          <p>Halaman ini contoh rancangan. Isinya bukan pernyataan resmi perusahaan, dan gambarnya dibuat dengan 3D.</p>
          <a href="#atas" className={tautan}>
            Kembali ke atas
          </a>
        </div>
      </div>
      <div data-rak className="h-[clamp(150px,20vw,300px)] overflow-hidden">
        <img src={gambar('ruang-integrasi')} alt="" width="1400" height="1050" loading="lazy" className="h-[150%] w-full object-cover" />
      </div>
    </footer>
  )
}

export default function GlobalDinamika() {
  const akar = useRef(null)
  useLayoutEffect(() => pasangGerak(akar.current), [])
  return (
    <div ref={akar} className="overflow-x-clip lg:pl-[148px]">
      <PitaDemo />
      <Navigasi />
      <Pembuka />
      <main>
        <Cerita />
        <Layanan />
        <Terhubung />
        <Banding />
        <Teknologi />
        <CaraKerja />
        <Kontak />
      </main>
      <Penutup />
    </div>
  )
}
