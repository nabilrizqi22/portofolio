import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Biji from './Biji.jsx'
import Cerita from './Cerita.jsx'
import Gelas from './Gelas.jsx'
import { bolehBergerak, geser, pasangGerak } from './gerak.js'
import { BUKA, jamKini, MENU, NAV, rupiah, saran, sedangBuka, tulisJam, TUTUP } from './isi.js'
import { gambar, muat } from './gambar.js'
import Hias from './Hias.jsx'
import Kedai, { Langit } from './Kedai.jsx'
import Menu from './Menu.jsx'
import Navigasi from './Navigasi.jsx'
import Seduh from './Seduh.jsx'
import { campur, SUASANA, suasana } from './suasana.js'
import Tempat from './Tempat.jsx'

const PORTOFOLIO = '../../index.html#pilihan'

function PitaDemo() {
  return (
    <div id="atas" className="relative z-10 h-11 bg-espreso text-[15px] text-white">
      <div className="wadah flex h-full items-center justify-between gap-6 whitespace-nowrap">
        <span>
          <span className="max-md:hidden">Contoh landing page buatan Nabil Rizqi. Raos Kopi adalah usaha fiktif.</span>
          <span className="md:hidden">Demo, usaha fiktif</span>
        </span>
        <a href={PORTOFOLIO} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
          Kembali ke portofolio
        </a>
      </div>
    </div>
  )
}

/** Pengunjung menggeser jam: langit, lampu kedai, dan minuman yang disarankan ikut berubah. */
function Pembuka({ jam, tampil, onJam, onPesan }) {
  const { atas, bawah, malam, teduh } = suasana(tampil)
  const { menu, alasan } = saran(jam)

  return (
    <header data-pembuka className="-mt-11 tancap:h-[230svh]">
      <div data-layar style={{ backgroundImage: `linear-gradient(${atas}, ${bawah} 75%)` }} className="relative flex flex-col overflow-hidden tancap:sticky tancap:top-0 tancap:h-svh">
        <Langit jam={tampil} malam={malam} />
        {/* Langit senja masih terang, jadi diteduhkan dulu sebelum teksnya menjadi putih */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-linear-to-b from-[rgb(26_12_44/.82)] via-[rgb(26_12_44/.55)] via-55% to-transparent" style={{ opacity: teduh }} />
        <div data-judul className={`wadah relative z-3 pt-[calc(118px+clamp(8px,6vh-32px,52px))] text-center transition-colors duration-300 ${teduh > 0.5 ? 'text-white' : 'text-espreso'}`}>
          <h1 className="mx-auto max-w-[640px] font-display text-[clamp(44px,8vw,72px)] leading-[.98] lg:max-w-none lg:text-[clamp(48px,min(5.6vw,8.6vh),78px)]">
            {'Selalu ada jam untuk ngopi'.split(' ').map((kata, i) => (
              <span key={kata}>
                <span className="-mb-[.22em] inline-block overflow-hidden pb-[.22em]">
                  <span className="animate-naik inline-block" style={{ animationDelay: `${0.15 + i * 0.09}s` }}>
                    {kata}
                  </span>
                </span>{' '}
              </span>
            ))}
          </h1>
          <p className="animate-muncul mx-auto mt-3 max-w-[560px] text-lg leading-snug text-balance lg:max-w-none font-medium" style={{ animationDelay: '.7s' }}>
            Kopi Nusantara yang digiling saat Anda pesan, ditemani gula aren, camilan hangat, dan kursi yang tidak buru-buru.
          </p>
        </div>
        <div className="pointer-events-none relative z-2 mt-4 h-[320px] flex-none tancap:h-auto tancap:min-h-0 tancap:flex-1">
          <Kedai data-kedai jam={tampil} malam={malam} className="absolute inset-0" />
        </div>
        <picture data-dalam className="pointer-events-none absolute inset-0 z-4 opacity-0">
          <source media="(max-aspect-ratio: 1/1)" srcSet={gambar('dalam-hp.webp')} />
          <img src={gambar('dalam.webp')} alt="" className="h-full w-full object-cover" />
        </picture>

        <div className="relative z-1 bg-espreso pt-1 pb-8 text-white md:[@media(max-height:700px)]:pb-2">
          <div data-panel className="wadah grid items-center gap-x-14 gap-y-5 md:grid-cols-[1.1fr_1fr]">
            <div>
              <label htmlFor="jam" className="flex items-baseline justify-between gap-4">
                <span>Geser jamnya</span>
                <span className="font-display text-[34px] leading-none text-mentega">{tulisJam(jam)}</span>
              </label>
              <input id="jam" type="range" min={BUKA} max={TUTUP - 0.5} step="0.5" value={jam} aria-valuetext={`Jam ${tulisJam(jam)}`} onChange={(e) => onJam(Number(e.target.value))} className="jam mt-2 w-full" />
              <div aria-hidden="true" className="flex justify-between text-[15px] text-white/80">
                <span>06.00</span>
                <span>21.30</span>
              </div>
            </div>
            <div key={menu.id} className="flex animate-ganti items-center gap-5">
              <div className="flex-none rounded-3xl bg-stroberi p-1.5">
                <Gelas menu={menu} uap className="size-26" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-2xl leading-tight">{menu.nama}</div>
                <p className="mt-1 text-[15px] leading-snug text-white/90">{alasan}</p>
                <a href="#menu" onClick={() => onPesan(menu.id)} className="mt-3 inline-flex min-h-11 items-center rounded-full bg-mentega px-5 font-semibold text-espreso transition hover:bg-white active:scale-95">
                  Pesan, {rupiah(menu.harga)}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

/** Pita minuman yang berjalan. Hanya hiasan, isinya sama dengan daftar menu. */
function Pita() {
  return (
    <div aria-hidden="true" className="overflow-hidden bg-tomat py-7 text-white">
      <div data-pita className="flex w-max animate-pita hover:[animation-play-state:paused]">
        {[...MENU, ...MENU].map((x, i) => (
          <div key={i} className="flex items-center gap-4 pr-14">
            <span className="grid size-24 place-items-center rounded-full bg-stroberi">
              <Gelas menu={x} className="size-20" />
            </span>
            <span className="font-display text-[clamp(28px,4vw,44px)] whitespace-nowrap">{x.nama}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function JamBuka() {
  return (
    <section id="lokasi" className="wadah pb-[clamp(64px,9vw,112px)]">
      <div data-jam-buka className="relative overflow-hidden rounded-[40px] bg-linear-to-b from-[#1b1a45] to-[#54478c] text-center text-white">
        <div className="relative z-1 px-6 pt-[clamp(44px,6vw,80px)]">
          <div className="inline-block rounded-full bg-mentega px-4 py-1 font-semibold text-espreso">{sedangBuka() ? 'Sedang buka' : 'Sedang tutup'}</div>
          <h2 className="mt-5 font-display text-[clamp(42px,8.5vw,108px)] leading-none">
            {tulisJam(BUKA)} sampai {tulisJam(TUTUP)}
          </h2>
          <p className="mx-auto mt-5 max-w-[520px] text-lg">Setiap hari, termasuk hari libur. Pesanan terakhir kami terima setengah jam sebelum tutup. Di sini nanti ada alamat, peta, dan tombol petunjuk arah ke kedai Anda.</p>
        </div>
        <Kedai jam={21} malam={1} className="relative mt-6 h-[clamp(260px,36vw,440px)]" />
      </div>
    </section>
  )
}

const TAUTAN = 'inline-flex min-h-11 items-center underline-offset-4 hover:text-mentega hover:underline'

function Penutup() {
  return (
    <footer className="relative overflow-hidden rounded-t-[40px] bg-espreso text-white">
      <Hias nama="biji1" jauh={90} putar={120} className="top-10 right-[4%] w-20 max-md:hidden" />
      <div className="wadah relative pt-16">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 rounded-[32px] bg-tomat p-[clamp(24px,4vw,48px)]">
          <p className="max-w-[560px] font-display text-[clamp(26px,4vw,38px)] leading-tight">Punya kedai atau kafe? Halaman seperti ini bisa jadi milik Anda.</p>
          <a href={PORTOFOLIO} className="inline-flex min-h-14 items-center rounded-full bg-mentega px-7 text-lg font-semibold text-espreso transition hover:bg-white active:scale-95">
            Hubungi Nabil
          </a>
        </div>
        <div className="grid gap-x-10 gap-y-10 py-14 max-lg:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1.3fr]">
          <div className="max-lg:col-span-2">
            <div className="font-display text-3xl text-mentega">Raos Kopi</div>
            <p className="mt-3 max-w-[320px] text-white/85">Kedai kopi kecil dengan biji Nusantara, gula aren rebusan sendiri, dan satu kucing bernama Ampas.</p>
          </div>
          <nav aria-label="Menu kaki halaman">
            <h2 className="font-semibold text-mentega">Jelajahi</h2>
            <ul className="mt-2">
              {NAV.map(([id, nama]) => (
                <li key={id}>
                  <a href={`#${id}`} className={TAUTAN}>
                    {nama}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="font-semibold text-mentega">Jam buka</h2>
            <p className="mt-4">
              Setiap hari
              <br />
              {tulisJam(BUKA)} sampai {tulisJam(TUTUP)}
            </p>
            <p className="mt-4 text-white/85">Pesanan terakhir {tulisJam(TUTUP - 0.5)}</p>
          </div>
          <div className="max-lg:col-span-2">
            <h2 className="font-semibold text-mentega">Kunjungi kami</h2>
            <p className="mt-4">Alamat, WhatsApp, dan akun media sosial kedai Anda akan tampil di sini.</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t-2 border-white/15 py-5 text-[15px] text-white/85">
          <p>Raos Kopi adalah usaha fiktif untuk contoh. Gambarnya dibuat dengan 3D.</p>
          <a href="#atas" className={TAUTAN}>
            Kembali ke atas
          </a>
        </div>
      </div>
      <div data-nama aria-hidden="true" className="flex justify-center overflow-hidden font-display text-[19vw] leading-[1.2] text-mentega">
        {[...'Raos Kopi'].map((huruf, i) => (
          <span key={i} data-huruf className="inline-block whitespace-pre">
            {huruf}
          </span>
        ))}
      </div>
    </footer>
  )
}

export default function CoffeeShop() {
  const [keranjang, setKeranjang] = useState({})
  const [jam, setJam] = useState(jamKini)
  // Jam yang tampil mengejar jam pilihan dengan halus. Saat dibuka, hari berjalan dari pagi.
  const [tampil, setTampil] = useState(() => (bolehBergerak() ? BUKA : jam))
  const posisi = useRef({ nilai: tampil })
  const pertama = useRef(true)
  const akar = useRef(null)

  useLayoutEffect(() => pasangGerak(akar.current), [])
  useEffect(() => {
    let berhenti
    let batal = false
    const mulai = (detik) => {
      if (!batal) berhenti = geser(posisi.current, jam, detik, setTampil)
    }
    // Tunggu semua suasana kedai siap, paling lama dua setengah detik
    if (pertama.current) Promise.race([Promise.all(SUASANA.map(([n]) => muat(gambar(`kedai-${n}.webp`)))), new Promise((s) => setTimeout(s, 2500))]).then(() => mulai(2.8))
    else mulai(0.9)
    return () => {
      batal = true
      berhenti?.()
    }
  }, [jam])

  const ubah = (id, jumlah) => setKeranjang((lama) => ({ ...lama, [id]: jumlah }))
  const banyak = Object.values(keranjang).reduce((a, b) => a + b, 0)
  return (
    <div ref={akar} className="overflow-x-clip">
      <PitaDemo />
      <Navigasi banyak={banyak} />
      <Pembuka
        jam={jam}
        tampil={tampil}
        onJam={(n) => {
          pertama.current = false
          setJam(n)
        }}
        onPesan={(id) => ubah(id, (keranjang[id] ?? 0) + 1)}
      />
      <main>
        <Cerita warna={campur('#FFE9C9', '#FFD98A', suasana(tampil).malam)} />
        <Seduh />
        <Menu keranjang={keranjang} onUbah={ubah} />
        <Pita />
        <Biji keranjang={keranjang} onUbah={ubah} />
        <Tempat />
        <JamBuka />
      </main>
      <Penutup />
    </div>
  )
}
