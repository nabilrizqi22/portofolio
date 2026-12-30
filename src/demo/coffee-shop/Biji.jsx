import { gambar } from './gambar.js'
import { terbang } from './gerak.js'
import Hias from './Hias.jsx'
import { BIJI, rupiah } from './isi.js'

/** Biji kopi kemasan. Kartunya miring mengikuti kursor. */
export default function Biji({ keranjang, onUbah }) {
  return (
    <section id="biji" className="relative overflow-hidden bg-espreso text-white">
      <Hias nama="biji2" jauh={150} putar={120} className="top-[6%] right-[6%] w-28 max-md:hidden" />
      <Hias nama="biji1" jauh={-90} putar={-90} jeda={-2} className="top-[21%] right-[17%] w-16 max-md:hidden" />
      <Hias nama="biji3" jauh={110} putar={70} jeda={-4} className="bottom-[4%] -left-6 w-28 md:left-[2%]" />
      <div className="wadah relative py-[clamp(72px,10vw,128px)]">
        <h2 data-baris-judul className="max-w-[760px] font-display text-[clamp(36px,6vw,64px)] leading-[1.02]">
          Bawa pulang bijinya
        </h2>
        <p data-muncul className="mt-5 max-w-[560px] text-lg text-white/90">
          Tiga kopi dari tiga pulau, disangrai sedang dalam jumlah kecil. Beri tahu alat seduh di rumah Anda, nanti kami giling sesuai ukurannya.
        </p>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {BIJI.map((x) => (
            <li key={x.id} data-menu className="[perspective:1000px]">
              <article data-miring style={{ backgroundColor: x.warna }} className="group flex h-full flex-col rounded-[32px] p-6 text-espreso [transform-style:preserve-3d]">
                <img src={gambar(`hias-${x.id}.webp`)} alt={`Kemasan kopi ${x.nama}`} width="600" height="600" loading="lazy" className="mx-auto -mt-2 aspect-square w-full max-w-[300px] object-contain transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-y-2 group-hover:-rotate-3" />
                <h3 className="mt-3 font-display text-[30px] leading-tight">{x.nama}</h3>
                <p className="mt-2">{x.isi}</p>
                <p className="mt-3 font-semibold">{x.rasa}</p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <span className="font-semibold tabular-nums">{rupiah(x.harga)}</span>
                  <button
                    type="button"
                    aria-label={`Tambah ${x.nama}`}
                    onClick={(e) => {
                      terbang(e.currentTarget.closest('li').querySelector('img'))
                      onUbah(x.id, (keranjang[x.id] ?? 0) + 1)
                    }}
                    className="min-h-11 rounded-full bg-espreso px-5 font-semibold text-white transition hover:bg-tomat active:scale-95"
                  >
                    {keranjang[x.id] ? `Tambah lagi (${keranjang[x.id]})` : 'Tambah'}
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
