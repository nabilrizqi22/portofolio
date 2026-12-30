import { useState } from 'react'
import { gambar } from './gambar.js'
import { LAYANAN } from './isi.js'

const GERAK = 'duration-700 ease-[cubic-bezier(.16,1,.3,1)]'

/** Lima panel berjajar. Panel yang ditunjuk atau diketuk melebar dan menampilkan penjelasannya. */
export default function Layanan() {
  const [aktif, setAktif] = useState(0)
  return (
    <section id="layanan" className="bg-kabut">
      <div className="px-5 py-[clamp(72px,9vw,120px)] sm:px-10 lg:px-[clamp(36px,4vw,80px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 data-sapu className="judul text-[clamp(34px,5vw,66px)] leading-[1.02]">
            Yang kami kerjakan
          </h2>
          <p data-muncul className="max-w-[400px] text-lg leading-snug">Bisa diambil satu per satu atau sebagai satu paket, dari pemetaan awal sampai dukungan harian.</p>
        </div>
        <ul data-panel-layanan className="mt-10 flex gap-3 max-lg:flex-col lg:h-[clamp(420px,66vh,640px)]">
          {LAYANAN.map((x, i) => {
            const buka = i === aktif
            return (
              <li
                key={x.nama}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setAktif(i)}
                className={`relative overflow-hidden rounded-[22px] bg-tinta text-white transition-[flex-grow,height] ${GERAK} lg:h-full lg:basis-0 ${buka ? 'h-[430px] lg:grow-[6]' : 'h-[76px] lg:grow'}`}
              >
                <img src={gambar(`ruang-${x.gambar}`)} alt={buka ? x.alt : ''} width="1400" height="1050" loading="lazy" className="absolute top-0 left-1/2 h-[430px] w-[max(100%,573px)] max-w-none -translate-x-1/2 object-cover lg:h-full lg:w-[min(58vw,1000px)]" />
                <span aria-hidden="true" className={`absolute inset-0 transition-opacity ${GERAK} bg-tinta/65 ${buka ? 'opacity-0' : ''}`} />
                <div className={`absolute inset-x-0 bottom-0 w-full bg-tinta p-6 transition-transform lg:w-[min(560px,46vw)] lg:rounded-tr-[22px] ${GERAK} ${buka ? '' : 'translate-y-full'}`}>
                  <h3 className="judul text-[26px] leading-tight">{x.nama}</h3>
                  <p className="mt-1.5 leading-snug">{x.teks}</p>
                </div>
                <button type="button" aria-expanded={buka} onClick={() => setAktif(i)} onFocus={() => setAktif(i)} className="absolute inset-0 rounded-[22px] text-left -outline-offset-4! focus-visible:outline-kabel!">
                  <span className={`judul absolute top-1/2 left-6 -translate-y-1/2 text-xl whitespace-nowrap transition-opacity duration-300 lg:top-auto lg:bottom-7 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0 lg:rotate-180 lg:text-2xl lg:[writing-mode:vertical-rl] ${buka ? 'opacity-0' : 'delay-200'}`}>{x.nama}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
