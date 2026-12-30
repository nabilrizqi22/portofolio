import Dasbor from './Dasbor.jsx'
import { gambar } from './gambar.js'
import { LAPISAN } from './isi.js'

const TOMBOL = 'inline-flex min-h-13 items-center rounded-xl px-6 font-bold whitespace-nowrap transition active:scale-95'

/** Lapisan kedua: alur persetujuan */
function LapisAturan() {
  return (
    <svg viewBox="0 0 1280 800" className="h-full w-full">
      <path d="M250 400H1030M640 400V640" fill="none" stroke="#1f4bff" strokeWidth="14" />
      {[
        [90, 'Diajukan'],
        [480, 'Diperiksa'],
        [870, 'Disetujui'],
      ].map(([x, nama]) => (
        <g key={nama}>
          <rect x={x} y="310" width="320" height="180" rx="28" fill="#fff" />
          <text x={x + 160} y="418" textAnchor="middle" fontSize="52" fontWeight="700" fill="#0b1530">
            {nama}
          </text>
        </g>
      ))}
      <rect x="480" y="580" width="320" height="130" rx="28" fill="#0b1530" />
      <text x="640" y="662" textAnchor="middle" fontSize="46" fontWeight="700" fill="#fff">
        Diperbaiki
      </text>
    </svg>
  )
}

/** Lapisan ketiga: tabel data */
function LapisData() {
  return (
    <svg viewBox="0 0 1280 800" className="h-full w-full">
      {Array.from({ length: 28 }, (_, i) => (
        <rect key={i} x={70 + (i % 4) * 290} y={70 + Math.floor(i / 4) * 96} width="270" height="76" rx="12" fill={i < 4 ? '#0b1530' : '#fff'} opacity={i < 4 ? 1 : 0.85} />
      ))}
    </svg>
  )
}

/** Laptop terbuka, layarnya mendekat menjadi dasbor, lalu dasbornya terurai menjadi tiga lapisan. */
export default function Pembuka() {
  return (
    <header data-pembuka className="relative bg-tinta max-lg:-mt-15 tancap:h-[440svh]">
      <div data-layar className="relative overflow-hidden text-white tancap:sticky tancap:top-0 tancap:h-svh">
        {/* Bidang biru yang melebar sampai memenuhi layar */}
        <div data-bidang aria-hidden="true" className="absolute inset-0 bg-biru [clip-path:inset(66%_0_0_0)] lg:[clip-path:inset(0_0_0_58%)]" />

        <div data-judul className="relative z-3 px-5 pt-[calc(60px+clamp(20px,4.5vh,48px))] sm:px-10 lg:flex lg:h-full lg:w-[62%] lg:flex-col lg:justify-center lg:py-10 lg:pr-0 lg:pl-[clamp(36px,4vw,80px)] max-tancap:lg:min-h-[640px]">
          <h1 className="judul max-w-[11em] text-[clamp(33px,min(9.6vw,5.4vh),46px)] leading-[.98] sm:text-[clamp(44px,7vw,64px)] lg:text-[clamp(44px,min(5.3vw,11vh),104px)]">
            {['Sistem yang', 'bergerak', 'bersama', 'bisnis Anda'].map((baris, i) => (
              <span key={baris} className="block overflow-hidden pb-[.12em] not-last:-mb-[.06em]">
                <span className="block animate-naik" style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
                  {baris}{' '}
                </span>
              </span>
            ))}
          </h1>
          <p className="mt-3 max-w-[430px] animate-muncul leading-snug lg:mt-5 lg:text-lg" style={{ animationDelay: '.55s' }}>
            Konsultan TI yang merancang, membuat, dan menghubungkan aplikasi, supaya semua bagian perusahaan bekerja dengan data yang sama.
          </p>
          <div className="mt-5 flex animate-muncul gap-3 lg:mt-8" style={{ animationDelay: '.7s' }}>
            <a href="#kontak" className={`${TOMBOL} bg-kabel text-tinta hover:bg-white`}>
              Mulai konsultasi
            </a>
            <a href="#layanan" className={`${TOMBOL} border-2 border-white/60 hover:border-white hover:bg-white hover:text-tinta max-[379px]:hidden`}>
              Lihat layanan
            </a>
          </div>
        </div>

        {/* Tanpa animasi: gambar laptop yang sudah terbuka */}
        <img src={gambar('laptop-diam')} alt="Laptop menampilkan dasbor perusahaan" width="1200" height="750" className="relative mt-4 block w-full lg:absolute lg:top-1/2 lg:right-0 lg:mt-0 lg:w-[56%] lg:-translate-y-1/2 tancap:hidden" />

        <div className="pointer-events-none absolute inset-0 hidden place-items-center perspective-[2400px] max-lg:pt-15 tancap:grid">
          <div data-kotak className="relative aspect-16/10 w-[min(92%,calc((100svh-60px)*1.6))] transform-3d">
            <div data-lapis className="absolute inset-0 overflow-hidden rounded-[18px] bg-kabel opacity-0">
              <LapisData />
            </div>
            <div data-lapis className="absolute inset-0 overflow-hidden rounded-[18px] bg-langit opacity-0">
              <LapisAturan />
            </div>
            <canvas data-laptop width="1000" height="625" role="img" aria-label="Laptop yang terbuka dan menampilkan dasbor perusahaan" className="alas-pudar absolute inset-0 h-full w-full" />
            <Dasbor data-dasbor className="absolute inset-0 rounded-[18px] opacity-0" />
          </div>
        </div>

        <div data-keterangan className="absolute inset-x-5 top-[84px] hidden sm:inset-x-10 tancap:block lg:inset-x-auto lg:top-1/2 lg:left-[clamp(36px,4vw,80px)] lg:w-[clamp(300px,25vw,420px)] lg:-translate-y-1/2">
          <p className="judul text-[clamp(28px,3vw,46px)] leading-[1.02]">Satu aplikasi, tiga lapisan</p>
          <ol className="mt-4 grid gap-2.5 lg:mt-8 lg:gap-6">
            {LAPISAN.map(([nama, teks], i) => (
              <li key={nama} className="flex gap-3">
                <span className={`mt-1 h-4 w-7 flex-none -skew-x-24 rounded-sm ${['bg-white', 'bg-langit', 'bg-kabel'][i]}`} />
                <p className="leading-snug">
                  <b className="block lg:text-xl">{nama}</b>
                  <span className="[@media(max-height:760px)]:max-lg:hidden">{teks}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </header>
  )
}
