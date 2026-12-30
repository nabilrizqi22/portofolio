import { HARGA, KURSI, PERJALANAN, rupiah, TANYA, TERMASUK, TIDAK_TERMASUK } from './isi.js'
import Pemandangan, { DasarLaut, Kawanan } from './Pemandangan.jsx'
import Pemesanan from './Pemesanan.jsx'

const PORTOFOLIO = '../../index.html#pilihan'
const JUDUL = 'font-display text-[clamp(34px,6vw,60px)] leading-[1.02] font-black tracking-[-.02em]'

function PitaDemo() {
  return (
    <div className="bg-malam text-[15px] text-white">
      <div className="wadah flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5">
        <span>Contoh landing page buatan Nabil Rizqi. Layar Kecil adalah usaha fiktif.</span>
        <a href={PORTOFOLIO} className="font-semibold underline underline-offset-4">
          Kembali ke portofolio
        </a>
      </div>
    </div>
  )
}

function Pembuka() {
  return (
    <header className="relative flex flex-col overflow-hidden bg-linear-to-b from-[#8FDCF0] to-[#DDF6EE] md:min-h-[min(860px,calc(100svh-44px))]">
      <div className="wadah relative z-1 w-full">
        <div className="flex items-center justify-between py-5">
          <span className="flex items-center gap-2.5 font-display text-2xl font-black">
            <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
              <path d="M15 2v20H4C5 13 9 6 15 2Z" fill="#fff" />
              <path d="M17 7c5 4 9 9 10 15H17Z" fill="#FF5A1F" />
              <path d="M2 24h28c-2 5-5 6-8 6H10c-3 0-6-1-8-6Z" fill="#062B4F" />
            </svg>
            Layar Kecil
          </span>
          <a href="#pesan" className="inline-flex min-h-11 items-center rounded-full bg-laut px-5 font-semibold text-white hover:bg-bara">
            Pesan kursi
          </a>
        </div>
        <div className="max-w-[640px] pt-[clamp(24px,6vh,72px)] md:max-w-[56%]">
          <h1 className="font-display text-[clamp(44px,7.4vw,92px)] leading-[.95] font-black tracking-[-.03em]">Tiga hari di antara pulau karst Labengki.</h1>
          <p className="mt-5 max-w-[460px] text-lg">Open trip dari Kendari untuk {KURSI} orang. Kapal, penginapan, dan makan sudah kami urus, Anda tinggal datang.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#pesan" className="inline-flex min-h-14 items-center rounded-full bg-bara px-7 font-display text-lg font-bold text-white transition-colors hover:bg-laut">
              Pilih tanggal
            </a>
            <span className="leading-tight">
              Mulai <b className="block font-display text-2xl font-black">{rupiah(HARGA)}</b>
            </span>
          </div>
        </div>
      </div>
      <Pemandangan className="mt-2 h-[380px] w-full md:absolute md:inset-0 md:mt-0 md:h-full" />
    </header>
  )
}

function Perjalanan() {
  return (
    <section className="wadah pt-[clamp(56px,9vw,110px)]">
      <h2 className={`${JUDUL} max-w-[720px]`}>Dari dermaga sampai pulang lagi</h2>
      <ol className="mt-[clamp(32px,5vw,56px)] grid gap-10 md:grid-cols-3 md:gap-8">
        {PERJALANAN.map((x) => (
          <li key={x.hari} className="border-t-2 border-white/35 pt-5">
            <div className="font-semibold text-[#A8EEF0]">{x.hari}</div>
            <h3 className="mt-1.5 font-display text-[26px] leading-[1.1] font-bold">{x.judul}</h3>
            <p className="mt-3 text-white/90">{x.teks}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Paket() {
  return (
    <section className="wadah grid gap-x-16 gap-y-10 pt-[clamp(72px,11vw,140px)] md:grid-cols-[1.5fr_1fr]">
      <div>
        <h2 className={JUDUL}>Yang sudah termasuk</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {TERMASUK.map((x) => (
            <li key={x} className="flex gap-3 text-lg leading-snug font-medium">
              <svg viewBox="0 0 24 24" className="mt-0.5 size-6 flex-none" aria-hidden="true">
                <circle cx="12" cy="12" r="12" fill="#A8EEF0" />
                <path d="m7 12.5 3.4 3.4L17 9" fill="none" stroke="#062B4F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {x}
            </li>
          ))}
        </ul>
      </div>
      <div className="self-end">
        <h3 className="font-display text-xl font-bold">Belum termasuk</h3>
        <ul className="mt-3 text-white/90">
          {TIDAK_TERMASUK.map((x) => (
            <li key={x} className="border-t border-white/25 py-2.5">
              {x}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Tanya() {
  return (
    <section className="wadah grid gap-x-16 gap-y-10 pt-[clamp(72px,11vw,140px)] lg:grid-cols-2">
      <div>
        <h2 className={JUDUL}>Sebelum Anda memesan</h2>
        <div className="mt-8">
          {TANYA.map(([tanya, jawab]) => (
            <details key={tanya} className="group border-t border-white/25 last:border-b">
              <summary className="flex items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {tanya}
                <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[56ch] pb-5 text-white/90">{jawab}</p>
            </details>
          ))}
        </div>
      </div>
      <figure className="self-center rounded-[32px] bg-white/10 p-[clamp(24px,4vw,44px)]">
        <blockquote className="font-display text-[clamp(22px,3vw,30px)] leading-[1.25] font-medium">Di sini nanti tampil ulasan asli dari pelanggan Anda, lengkap dengan nama dan fotonya.</blockquote>
        <figcaption className="mt-5 text-white/85">Contoh tempat testimoni</figcaption>
      </figure>
    </section>
  )
}

function Penutup() {
  return (
    <footer className="bg-[#0B3A63] pb-12 text-white">
      <div className="wadah flex flex-wrap items-center justify-between gap-x-10 gap-y-6 pt-8">
        <p className="max-w-[520px] font-display text-[clamp(22px,3vw,30px)] leading-tight font-bold">Ingin landing page seperti ini untuk usaha Anda?</p>
        <a href={PORTOFOLIO} className="inline-flex min-h-14 items-center rounded-full bg-white px-7 font-display text-lg font-bold text-laut hover:bg-[#A8EEF0]">
          Hubungi Nabil
        </a>
      </div>
    </footer>
  )
}

/** Ikan lewat di jarak antar bagian, jadi tidak menutupi teks. */
const Berenang = ({ jeda }) => (
  <div className="relative h-0">
    <Kawanan jeda={jeda} />
  </div>
)

/** Halaman ini menyelam: mulai dari permukaan laut, berakhir di dasar. */
export default function LandingPage() {
  return (
    <>
      <PitaDemo />
      <Pembuka />
      <main className="relative overflow-hidden bg-linear-to-b from-laguna to-malam text-white">
        <Perjalanan />
        <Berenang jeda={-9} />
        <Paket />
        <Tanya />
        <Berenang jeda={-26} />
        <section id="pesan" className="wadah pt-[clamp(72px,11vw,140px)]">
          <h2 className={JUDUL}>Pilih tanggal Anda</h2>
          <div className="mt-8 text-laut">
            <Pemesanan />
          </div>
        </section>
        <DasarLaut className="-mb-px mt-14 h-40 w-full" />
      </main>
      <Penutup />
    </>
  )
}
