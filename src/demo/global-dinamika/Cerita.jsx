import Hias from './Hias.jsx'
import { KEBIASAAN } from './isi.js'

/** Kebiasaan lama dicoret satu per satu saat digulir, lalu gantinya muncul. */
export default function Cerita() {
  return (
    <section className="bg-white">
      <div className="wadah grid gap-x-16 gap-y-10 py-[clamp(72px,10vw,140px)] xl:grid-cols-[1fr_1.7fr]">
        <div className="self-start xl:sticky xl:top-[14vh]">
          <h2 data-sapu className="judul text-[clamp(34px,4.6vw,60px)] leading-[1.02]">
            Kebiasaan kantor yang bisa dicoret
          </h2>
          <p data-muncul className="mt-5 max-w-[420px] text-lg">Pekerjaannya tetap sama. Yang hilang adalah menyalin, menunggu, dan bertanya berulang kali.</p>
        </div>
        <ul>
          {KEBIASAAN.map((x) => (
            <li key={x.gambar} data-kebiasaan className="grid grid-cols-[84px_1fr] items-center gap-x-5 border-t-2 border-tinta py-6 sm:grid-cols-[170px_1fr] sm:gap-x-9 sm:py-5">
              <Hias nama={x.gambar} />
              <div>
                <p className="judul text-[clamp(22px,2.9vw,38px)] leading-[1.15]">
                  <span data-lama className="coret">
                    {x.lama}
                  </span>
                </p>
                <p data-baru className="mt-2.5 max-w-[460px] text-[clamp(17px,1.5vw,20px)] leading-snug font-semibold text-biru">{x.baru}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
