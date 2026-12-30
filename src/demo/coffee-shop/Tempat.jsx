import { useEffect, useRef } from 'react'
import { gambar } from './gambar.js'
import { bolehBergerak } from './gerak.js'
import Hias from './Hias.jsx'
import { TEMPAT } from './isi.js'

/** Kucing bergerak hanya saat terlihat di layar. */
function Kucing({ className }) {
  const video = useRef(null)
  useEffect(() => {
    if (!bolehBergerak()) return
    const el = video.current
    const mata = new IntersectionObserver(([x]) => (x.isIntersecting ? el.play().catch(() => {}) : el.pause()))
    mata.observe(el)
    return () => mata.disconnect()
  }, [])
  return <video ref={video} src={gambar('tempat-kucing.mp4')} poster={gambar('tempat-kucing.webp')} muted loop playsInline preload="none" aria-label="Kucing hitam rebahan di atas bantal merah" className={className} />
}

/** Kartu saling menumpuk saat digulir. */
export default function Tempat() {
  return (
    <section id="tempat" className="relative">
      <Hias nama="bawa" jauh={90} putar={-10} className="top-6 right-[3%] w-[clamp(150px,18vw,280px)] max-md:hidden" />
      <Hias nama="biji3" jauh={-120} putar={130} jeda={-3} className="top-14 right-[24%] w-16 max-md:hidden" />
      <div className="wadah relative py-[clamp(64px,9vw,112px)]">
      <h2 data-baris-judul className="max-w-[820px] font-display text-[clamp(40px,7.5vw,88px)] leading-[1.02]">
        Betah itu soal tempat duduk
      </h2>
      <p data-muncul className="mt-5 max-w-[540px] text-lg">
        Kopinya boleh habis, obrolannya jangan. Kami menata kedai supaya Anda bisa duduk lama tanpa merasa sungkan.
      </p>
      <ul className="mt-12">
        {TEMPAT.map(({ judul, teks, foto, warna }) => (
          <li key={judul} data-kartu className="mb-6 motion-safe:sticky motion-safe:top-24">
            <div style={{ backgroundColor: warna }} className="relative grid origin-top overflow-hidden rounded-[40px] md:h-[min(560px,78svh)] md:grid-cols-[1fr_1.45fr]">
              <div className="p-[clamp(26px,4vw,56px)] max-md:min-h-[230px] md:self-center">
                <h3 className="font-display text-[clamp(32px,4.6vw,56px)] leading-[1.04]">{judul}</h3>
                <p className="mt-4 max-w-[380px] text-lg">{teks}</p>
              </div>
              <div className="relative h-[min(78vw,340px)] overflow-hidden md:h-full">
                <div data-foto className="absolute inset-0">
                  {foto === 'kucing' ? <Kucing className="h-full w-full object-cover" /> : <img src={gambar(`tempat-${foto}.webp`)} alt="" width="1200" height="900" loading="lazy" className="h-full w-full object-cover" />}
                </div>
              </div>
              <div data-redup className="pointer-events-none absolute inset-0 bg-espreso opacity-0" />
            </div>
          </li>
        ))}
      </ul>
      </div>
    </section>
  )
}
