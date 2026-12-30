import { useEffect, useRef, useState } from 'react'
import useBahasa from '../hooks/useBahasa.js'
import useLayarLebar from '../hooks/useLayarLebar.js'
import { ada, nomor } from '../utils/teks.js'
import JudulBagian from './JudulBagian.jsx'
import Adegan from './layanan/Adegan.jsx'
import { namaAdegan } from './layanan/nama.js'
import Topo from './Topo.jsx'

/** Urutan layanan yang sedang berada di tengah layar, -1 kalau belum sampai. */
function useLayananAktif(jumlah) {
  const daftar = useRef(null)
  const [aktif, setAktif] = useState(-1)
  useEffect(() => {
    const isi = [...daftar.current.children]
    const mata = new IntersectionObserver((x) => x.forEach((y) => y.isIntersecting && setAktif(isi.indexOf(y.target))), { rootMargin: '-55% 0px -44%' })
    isi.forEach((el) => mata.observe(el))
    return () => mata.disconnect()
  }, [jumlah])
  return [daftar, aktif]
}

/** Panggung miring sedikit mengikuti kursor */
function miring(e) {
  if (e.pointerType !== 'mouse') return
  const kotak = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - kotak.left) / kotak.width - 0.5) * 9}deg`)
  e.currentTarget.style.setProperty('--rx', `${((e.clientY - kotak.top) / kotak.height - 0.5) * -9}deg`)
}
function tegak(e) {
  e.currentTarget.style.setProperty('--ry', '0deg')
  e.currentTarget.style.setProperty('--rx', '0deg')
}

/** Layar lebar: satu panggung menempel di kanan, gambarnya berganti mengikuti layanan yang dibaca. */
function Panggung({ item, aktif }) {
  return (
    <div onPointerMove={miring} onPointerLeave={tegak} className="sticky top-[96px] h-[min(calc(100svh-124px),620px)] perspective-[1200px] print:hidden">
      <div className="relative h-full overflow-hidden rounded-[36px] transition-transform duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-reduce:transform-none">
        {item.map((x, i) => (
          <div key={i} className={`absolute inset-0 transition-[clip-path] duration-900 ease-geser motion-reduce:transition-none ${i <= Math.max(aktif, 0) ? '[clip-path:inset(0)]' : '[clip-path:inset(100%_0_0)]'}`}>
            <Adegan nama={namaAdegan(x, i)} main={i === aktif} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Layanan({ data }) {
  const { t } = useBahasa()
  const lebar = useLayarLebar()
  const [daftar, aktif] = useLayananAktif(data.item.length)
  return (
    <section id="services" className="gulir-buka relative overflow-clip bg-ink py-section text-snow print:py-8">
      <Topo className="text-lime opacity-16" />
      <div className="wadah">
        <JudulBagian>{t(data.judul)}</JudulBagian>
        <div className="mt-[clamp(28px,5vw,44px)] md:mt-0 md:grid md:grid-cols-[1fr_1.08fr] md:gap-x-[clamp(32px,5vw,72px)]">
          <div className="relative">
            {/* Garis yang terisi mengikuti gulir */}
            <div aria-hidden="true" className="absolute inset-y-[min(calc(50svh-45px),335px)] left-[23px] w-0.5 bg-pine max-md:hidden print:hidden" />
            <div aria-hidden="true" className="gulir-rel absolute inset-y-[min(calc(50svh-45px),335px)] left-[23px] w-0.5 origin-top bg-lime max-md:hidden print:hidden" />
            <ol ref={daftar} className="grid gap-16 md:gap-0">
              {data.item.map((x, i) => (
                <li
                  key={i}
                  className={`relative break-inside-avoid transition-opacity duration-500 md:flex md:min-h-[min(calc(100svh-90px),670px)] md:flex-col md:justify-center md:pl-[76px] motion-reduce:opacity-100 print:min-h-0 print:pb-6 print:opacity-100 ${lebar && i !== Math.max(aktif, 0) ? 'opacity-45' : ''}`}
                >
                  {!lebar && (
                    <div className="mb-6 aspect-square overflow-hidden rounded-[28px] print:hidden">
                      <Adegan nama={namaAdegan(x, i)} main={i === aktif} />
                    </div>
                  )}
                  <div
                    className={`grid size-12 place-items-center rounded-full font-mono transition-[background-color,color,scale] duration-500 ease-halus md:absolute md:top-1/2 md:left-0 md:-translate-y-1/2 max-md:mb-4 motion-reduce:transition-none ${
                      i <= Math.max(aktif, 0) || !lebar ? 'bg-lime text-ink' : 'bg-pine text-snow'
                    } ${lebar && i === aktif ? 'md:scale-120' : ''}`}
                  >
                    {nomor(i)}
                  </div>
                  <h3 className="font-display text-[clamp(28px,3.6vw,42px)] leading-[1.06] font-extrabold tracking-[-.025em] text-balance">{t(x.judul)}</h3>
                  <p className="mt-4 text-fog">{t(x.teks)}</p>
                  {ada(x.tautan) && (
                    <a href="#contact" className="group/tautan mt-5 self-start font-semibold text-lime underline underline-offset-4">
                      {t(x.tautan)} <span aria-hidden="true" className="inline-block transition-[translate] duration-300 group-hover/tautan:translate-x-1.5">→</span>
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </div>
          {lebar && (
            <div className="py-[clamp(17px,calc((100svh-124px)*.04),25px)]">
              <Panggung item={data.item} aktif={aktif} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
