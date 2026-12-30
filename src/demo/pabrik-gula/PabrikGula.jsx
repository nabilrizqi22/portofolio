import { useState } from 'react'
import { ANGKA, gambar, NAV, PRODUK, PROSES, SISA } from './isi.js'
import Muncul from './Muncul.jsx'
import Penawaran from './Penawaran.jsx'

const PORTOFOLIO = '../../index.html#pilihan'
const JUDUL = 'font-display text-[clamp(30px,4.6vw,52px)] leading-[1.12]'

function Kepala() {
  const [buka, setBuka] = useState(false)
  return (
    <>
      <div className="bg-molase text-base text-white">
        <div className="wadah flex min-h-11 items-center justify-between gap-6">
          <span>
            <span className="max-md:hidden">Contoh company profile buatan Nabil Rizqi. PT Intirosan adalah perusahaan fiktif.</span>
            <span className="md:hidden">Demo, usaha fiktif</span>
          </span>
          <a href={PORTOFOLIO} className="inline-flex min-h-11 items-center font-semibold whitespace-nowrap underline underline-offset-4">
            Kembali ke portofolio
          </a>
        </div>
      </div>
      <header className="sticky top-0 z-20 bg-white">
        <div className="wadah flex min-h-18 items-center justify-between gap-4">
          <a href="#atas" className="font-display text-[clamp(18px,5vw,22px)] text-daun">
            INTIROSAN
          </a>
          <div className="flex items-center gap-2 lg:gap-8">
            <nav id="menu-hp" aria-label="Menu utama" className={`max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:border-t-2 max-lg:border-pucuk max-lg:bg-white max-lg:shadow-[0_20px_30px_rgba(58,23,8,.15)] ${buka ? '' : 'max-lg:hidden'}`}>
              <ul className="max-lg:wadah max-lg:py-3 lg:flex lg:gap-7">
                {NAV.map(([id, nama]) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={() => setBuka(false)} className="flex min-h-12 items-center font-semibold underline-offset-8 hover:underline">
                      {nama}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <a href="#penawaran" onClick={() => setBuka(false)} className="inline-flex min-h-11 items-center rounded-full bg-daun px-5 font-bold whitespace-nowrap text-white transition-colors hover:bg-molase max-sm:hidden">
              Minta penawaran
            </a>
            <button type="button" aria-expanded={buka} aria-controls="menu-hp" onClick={() => setBuka(!buka)} className="min-h-11 rounded-full bg-pucuk px-4 font-bold lg:hidden">
              {buka ? 'Tutup' : 'Menu'}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

function Pembuka() {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-[#8cc7e2] via-[#cfe6ea] via-55% to-[#ffe9c4] lg:flex lg:min-h-[max(560px,min(calc(100svh-116px),860px))]">
      <div className="wadah w-full pt-[clamp(36px,8vh,88px)]">
        <h1 className="max-w-[640px] font-display text-[clamp(34px,4.5vw,64px)] leading-[1.1]">Dari kebun tebu sampai ke dapur Anda</h1>
        <p className="mt-5 max-w-[480px] text-xl leading-normal">Kami menggiling tebu petani menjadi gula putih, gula merah, dan produk turunannya, untuk rumah tangga dan industri.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#penawaran" className="inline-flex min-h-14 items-center rounded-full bg-molase px-7 font-bold text-white transition-colors hover:bg-daun">
            Minta penawaran
          </a>
          <a href="#produk" className="inline-flex min-h-14 items-center rounded-full bg-white px-7 font-bold transition-colors hover:bg-pucuk">
            Lihat produk
          </a>
        </div>
      </div>
      <img src={gambar('kebun')} alt="Pabrik gula Intirosan dengan dua cerobong bata di tengah kebun tebu" width="2400" height="1090" fetchPriority="high" className="-z-1 -mt-6 h-[380px] w-full object-cover object-[78%_100%] sm:h-[460px] lg:absolute lg:inset-0 lg:mt-0 lg:h-full lg:object-[60%_100%]" />
    </section>
  )
}

function Produk() {
  return (
    <section id="produk" className="wadah py-[clamp(64px,9vw,120px)]">
      <h2 className={JUDUL}>Satu tebu, banyak hasil</h2>
      <p className="mt-4 max-w-[600px]">Semua produk dibuat di satu pabrik, jadi mutunya kami jaga dari nira sampai karung terakhir.</p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {PRODUK.map((x, i) => (
          <Muncul as="li" key={x.nama} jeda={(i % 3) * 80} className={`flex flex-col ${x.utama ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === 4 ? 'max-lg:sm:col-span-2' : ''}`}>
            <div className={`flex-none overflow-hidden rounded-3xl ${x.latar} ${x.utama ? 'h-[clamp(260px,30vw,360px)]' : 'h-[280px]'}`}>
              <img src={gambar(x.gambar)} alt={x.nama} width="640" height="640" loading="lazy" style={{ scale: x.besar }} className="h-full w-full object-contain" />
            </div>
            <h3 className="mt-5 font-display text-[23px] leading-tight">{x.nama}</h3>
            <p className="mt-2">{x.teks}</p>
            <p className="mt-2 font-semibold">{x.kemasan}</p>
          </Muncul>
        ))}
      </ul>
    </section>
  )
}

function Tentang() {
  return (
    <section id="tentang" className="bg-daun text-white">
      <div className="wadah grid items-center gap-x-16 gap-y-10 py-[clamp(64px,9vw,120px)] lg:grid-cols-[1.15fr_1fr]">
        <Muncul>
          <h2 className={JUDUL}>Pabrik yang tumbuh bersama petaninya</h2>
          <p className="mt-5 max-w-[560px]">Intirosan berdiri di tengah kebun, bukan di pinggir kota. Jaraknya dekat supaya tebu cepat digiling dan petani tidak menunggu lama di antrean.</p>
          <p className="mt-4 max-w-[560px]">Setiap truk ditimbang dan diukur kadar gulanya di depan petani. Hasilnya bisa dilihat hari itu juga, dan pembayarannya mengikuti angka tersebut.</p>
        </Muncul>
        <img src={gambar('batang')} alt="Potongan batang tebu segar" width="640" height="640" loading="lazy" className="mx-auto -my-10 w-full max-w-[520px]" />
      </div>
      <dl className="wadah grid gap-x-10 gap-y-8 border-t-2 border-white/20 py-12 sm:grid-cols-3">
        {ANGKA.map(([nilai, nama]) => (
          <div key={nama} className="flex flex-col-reverse justify-end">
            <dt className="mt-2">{nama}</dt>
            <dd className="font-display text-[clamp(30px,3.6vw,42px)] leading-none text-karamel">{nilai}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Proses() {
  return (
    <section id="proses" className="wadah py-[clamp(64px,9vw,120px)]">
      <h2 className={JUDUL}>Tiga tahap di dalam pabrik</h2>
      <ol className="mt-12 grid gap-[clamp(48px,7vw,88px)]">
        {PROSES.map((x, i) => (
          <Muncul as="li" key={x.judul} className={`grid items-center gap-x-14 gap-y-6 ${i % 2 ? 'md:grid-cols-[1fr_1.5fr]' : 'md:grid-cols-[1.5fr_1fr]'}`}>
            <img src={gambar(x.gambar)} alt={x.alt} width="1500" height="1000" loading="lazy" className={`h-auto w-full rounded-3xl ${i % 2 ? 'md:order-2' : ''}`} />
            <div>
              <h3 className="font-display text-[clamp(26px,3.4vw,38px)] leading-tight">
                {i + 1}. {x.judul}
              </h3>
              <p className="mt-3 max-w-[440px]">{x.teks}</p>
            </div>
          </Muncul>
        ))}
      </ol>
    </section>
  )
}

function Sisa() {
  return (
    <section className="bg-pucuk">
      <div className="wadah grid gap-x-16 gap-y-8 py-[clamp(64px,8vw,104px)] lg:grid-cols-[1fr_1.4fr]">
        <h2 className={JUDUL}>Sisanya juga terpakai</h2>
        <dl>
          {SISA.map(([nama, jadi, teks]) => (
            <div key={nama} className="grid gap-x-8 gap-y-1 border-t-2 border-molase/20 py-6 sm:grid-cols-[1fr_1.6fr]">
              <dt className="font-display text-xl">{nama}</dt>
              <dd>
                <b>{jadi}.</b> {teks}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Kemitraan() {
  return (
    <section id="kemitraan" className="bg-molase text-white">
      <div className="wadah grid items-center gap-x-16 gap-y-12 py-[clamp(64px,9vw,120px)] lg:grid-cols-2">
        <div>
          <h2 className={JUDUL}>Untuk pembeli dan petani</h2>
          <p className="mt-5 max-w-[500px]">Pembeli mendapat jadwal kirim tetap dan contoh barang sebelum memesan. Petani mendapat bibit, pendampingan, dan jadwal tebang yang jelas.</p>
          <img src={gambar('karung')} alt="Karung gula putih Intirosan 50 kilogram" width="640" height="640" loading="lazy" className="mt-8 w-full max-w-[380px]" />
        </div>
        <div id="penawaran" className="scroll-mt-24">
          <Penawaran />
        </div>
      </div>
    </section>
  )
}

function Kaki() {
  const tautan = 'inline-flex min-h-11 items-center underline-offset-4 hover:underline'
  return (
    <footer>
      <div className="wadah grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr]">
        <div className="sm:max-lg:col-span-2">
          <div className="font-display text-2xl text-daun">INTIROSAN</div>
          <p className="mt-3 max-w-[380px]">Pabrik gula tebu yang membuat gula putih, gula merah, gula semut, gula cair, dan tetes.</p>
        </div>
        <nav aria-label="Menu kaki halaman">
          <h2 className="font-bold">Halaman</h2>
          <ul className="mt-1">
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
          <h2 className="font-bold">Kantor dan pabrik</h2>
          <p className="mt-3">Alamat, telepon, email, dan peta perusahaan Anda akan tampil di sini.</p>
          <a href={PORTOFOLIO} className="mt-5 inline-flex min-h-12 items-center rounded-full bg-karamel px-6 font-bold transition-colors hover:bg-pucuk">
            Buat halaman seperti ini
          </a>
        </div>
      </div>
      <div className="border-t-2 border-pucuk">
        <p className="wadah py-6 text-base">PT Intirosan adalah perusahaan fiktif untuk contoh. Angka di halaman ini juga contoh, dan gambarnya dibuat dengan 3D.</p>
      </div>
    </footer>
  )
}

export default function PabrikGula() {
  return (
    <div id="atas">
      <Kepala />
      <main>
        <Pembuka />
        <Produk />
        <Tentang />
        <Proses />
        <Sisa />
        <Kemitraan />
      </main>
      <Kaki />
    </div>
  )
}
