import { useState } from 'react'
import Gelas from './Gelas.jsx'
import { terbang } from './gerak.js'
import Hias from './Hias.jsx'
import { JENIS, MENU, PRODUK, rupiah } from './isi.js'

const BULAT = 'grid size-11 flex-none place-items-center rounded-full text-2xl leading-none font-medium transition active:scale-90'

function Baris({ menu, jumlah, urutan, onUbah }) {
  return (
    <li data-menu className="group flex animate-ganti gap-4 border-t-2 border-espreso/12 py-5" style={{ animationDelay: `${urutan * 0.05}s` }}>
      <Gelas menu={menu} uap className="size-28 flex-none self-center transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-y-1.5 group-hover:-rotate-6" />
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="font-display text-[22px] leading-tight">{menu.nama}</h3>
        <p className="mt-1 text-[15px] leading-snug text-espreso/80">{menu.isi}</p>
        <div className="mt-auto flex min-h-11 items-center justify-between gap-2 pt-2">
          <span className="font-semibold tabular-nums">{rupiah(menu.harga)}</span>
          <span className="flex items-center gap-1">
            {jumlah > 0 && (
              <>
                <button type="button" aria-label={`Kurangi ${menu.nama}`} onClick={() => onUbah(jumlah - 1)} className={`${BULAT} hover:bg-stroberi`}>
                  −
                </button>
                <b key={jumlah} className="w-6 animate-lompat text-center tabular-nums">{jumlah}</b>
              </>
            )}
            <button type="button" aria-label={`Tambah ${menu.nama}`} onClick={(e) => {
                terbang(e.currentTarget.closest('li').querySelector('img'))
                onUbah(jumlah + 1)
              }} className={`${BULAT} bg-tomat text-white hover:bg-espreso`}>
              +
            </button>
          </span>
        </div>
      </div>
    </li>
  )
}

function Pesanan({ isi, total, terkirim, onKirim }) {
  return (
    <aside id="pesanan" data-samping className="rounded-[28px] bg-mentega p-7 scroll-mt-24 lg:sticky lg:top-24">
      <h3 className="font-display text-[26px] leading-tight">Pesanan Anda</h3>
      {isi.length === 0 ? (
        <p className="mt-3">Masih kosong. Tekan tanda tambah di menu, nanti totalnya muncul di sini.</p>
      ) : (
        <>
          <ul className="mt-4 grid gap-2">
            {isi.map(({ menu, jumlah }) => (
              <li key={menu.id} className="flex justify-between gap-4">
                <span>
                  {jumlah} {menu.nama}
                </span>
                <span className="tabular-nums">{rupiah(menu.harga * jumlah)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-baseline justify-between gap-4 border-t-2 border-espreso pt-4">
            <span>Total</span>
            <span aria-live="polite" className="font-display text-[32px] leading-none">
              {rupiah(total)}
            </span>
          </div>
          <button type="button" onClick={onKirim} className="mt-6 min-h-13 w-full rounded-full bg-espreso px-6 font-semibold text-white transition hover:bg-tomat active:scale-[.97]">
            Pesan untuk diambil
          </button>
        </>
      )}
      <div role="status">
        {terkirim && (
          <div className="mt-5 text-[15px]">
            <p className="rounded-2xl rounded-br-sm bg-[#D5F5C9] p-4">
              Halo Raos Kopi, saya mau pesan untuk diambil: {isi.map(({ menu, jumlah }) => `${jumlah} ${menu.nama}`).join(', ')}. Totalnya {rupiah(total)}.
            </p>
            <p className="mt-2.5">Pesan ini yang akan terbuka di WhatsApp. Karena ini demo, tidak ada yang dikirim.</p>
          </div>
        )}
      </div>
    </aside>
  )
}

export default function Menu({ keranjang, onUbah }) {
  const [jenis, setJenis] = useState('semua')
  const [terkirim, setTerkirim] = useState(false)
  const isi = PRODUK.filter((x) => keranjang[x.id]).map((menu) => ({ menu, jumlah: keranjang[menu.id] }))
  const total = isi.reduce((n, x) => n + x.menu.harga * x.jumlah, 0)
  const banyak = isi.reduce((n, x) => n + x.jumlah, 0)

  return (
    <section id="menu" className="relative">
      <Hias nama="tumpuk" jauh={70} putar={6} className="top-8 -right-10 w-[clamp(200px,24vw,400px)] max-md:hidden" />
      <Hias nama="biji2" jauh={170} putar={150} jeda={-2} className="top-[2%] right-[27%] w-16 max-md:hidden" />
      <div className="wadah relative py-[clamp(64px,9vw,112px)]">
      <h2 data-baris-judul className="max-w-[720px] font-display text-[clamp(36px,6vw,64px)] leading-[1.02]">Lihat isi gelasnya sebelum pesan</h2>
      <p data-muncul className="mt-5 max-w-[560px] text-lg">
        Dua belas menu yang kami buat setiap hari, dari kopi tubruk sampai singkong keju. Pilih yang Anda mau, lalu ambil di kedai tanpa antre.
      </p>
      <div role="group" aria-label="Jenis menu" className="mt-7 flex flex-wrap gap-2">
        {JENIS.map(([kode, nama]) => (
          <button key={kode} type="button" aria-pressed={jenis === kode} onClick={() => setJenis(kode)} className={`min-h-11 rounded-full px-5 font-semibold transition active:scale-95 ${jenis === kode ? 'bg-espreso text-white' : 'bg-stroberi hover:bg-mentega'}`}>
            {nama}
          </button>
        ))}
      </div>
      <div className="mt-7 grid items-start gap-10 lg:grid-cols-[1fr_340px]">
        <ul className="grid gap-x-10 border-b-2 border-espreso/12 sm:grid-cols-2">
          {MENU.filter((x) => jenis === 'semua' || x.jenis === jenis).map((x, i) => (
            <Baris
              key={jenis + x.id}
              urutan={i}
              menu={x}
              jumlah={keranjang[x.id] ?? 0}
              onUbah={(n) => {
                setTerkirim(false)
                onUbah(x.id, n)
              }}
            />
          ))}
        </ul>
        <Pesanan isi={isi} total={total} terkirim={terkirim && banyak > 0} onKirim={() => setTerkirim(true)} />
      </div>
      {banyak > 0 && (
        <a href="#pesanan" className="animate-ganti sticky bottom-4 z-5 mt-4 flex min-h-14 items-center justify-between rounded-full bg-espreso px-6 font-semibold text-white shadow-[0_10px_30px_rgba(42,15,12,.35)] lg:hidden">
          <span>{banyak} pesanan</span>
          <span className="tabular-nums">{rupiah(total)}</span>
        </a>
      )}
      </div>
    </section>
  )
}
