import { useEffect, useState } from 'react'
import { NAV } from './isi.js'

/** Bagian yang sedang dibaca, untuk menandai menunya. */
function useBagian() {
  const [aktif, setAktif] = useState('')
  useEffect(() => {
    const mata = new IntersectionObserver((daftar) => daftar.forEach((x) => (x.isIntersecting ? setAktif(x.target.id) : setAktif((lama) => (lama === x.target.id ? '' : lama)))), { rootMargin: '-45% 0px -54%' })
    NAV.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) mata.observe(el)
    })
    return () => mata.disconnect()
  }, [])
  return aktif
}

export default function Navigasi({ banyak }) {
  const [buka, setBuka] = useState(false)
  const aktif = useBagian()

  useEffect(() => {
    if (!buka) return
    const tutup = (e) => e.key === 'Escape' && setBuka(false)
    addEventListener('keydown', tutup)
    return () => removeEventListener('keydown', tutup)
  }, [buka])

  return (
    <div className="pointer-events-none sticky top-0 z-30 h-0">
      <nav data-nav aria-label="Menu utama" className="wadah pointer-events-auto pt-2.5">
        <div className="relative overflow-hidden rounded-[32px] bg-susu shadow-[0_8px_28px_rgba(42,15,12,.18)]">
          <div className="flex h-16 items-center justify-between gap-2 pr-2.5 pl-4 sm:pl-6">
            <a href="#atas" onClick={() => setBuka(false)} className="font-display text-[21px] leading-none whitespace-nowrap text-tomat sm:text-[26px]">
              Raos Kopi
            </a>
            <ul className="hidden items-center gap-1 lg:flex">
              {NAV.map(([id, nama]) => (
                <li key={id}>
                  <a href={`#${id}`} aria-current={aktif === id ? 'true' : undefined} className={`inline-flex min-h-11 items-center rounded-full px-4 font-semibold transition-colors ${aktif === id ? 'bg-stroberi' : 'hover:bg-stroberi/60'}`}>
                    {nama}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-1.5">
              <a href="#pesanan" data-tujuan onClick={() => setBuka(false)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-tomat px-3.5 font-semibold text-white sm:px-5 transition hover:bg-espreso active:scale-95">
                Pesanan
                <span key={banyak} aria-label={`${banyak} barang`} className="grid h-6 min-w-6 animate-lompat place-items-center rounded-full bg-white px-1.5 text-[15px] leading-none text-tomat tabular-nums">
                  {banyak}
                </span>
              </a>
              <button type="button" aria-expanded={buka} aria-controls="menu-hp" aria-label={buka ? 'Tutup menu' : 'Buka menu'} onClick={() => setBuka(!buka)} className="grid size-11 place-items-center rounded-full bg-stroberi lg:hidden">
                <span className="relative block h-3 w-5">
                  <span className={`absolute inset-x-0 h-0.5 rounded bg-espreso transition-all duration-300 ${buka ? 'top-[5px] rotate-45' : 'top-0'}`} />
                  <span className={`absolute inset-x-0 h-0.5 rounded bg-espreso transition-all duration-300 ${buka ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
                </span>
              </button>
            </div>
          </div>
          <div id="menu-hp" inert={!buka} className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:hidden ${buka ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
            <ul className="min-h-0 overflow-hidden">
              {NAV.map(([id, nama]) => (
                <li key={id} className="border-t-2 border-espreso/10">
                  <a href={`#${id}`} onClick={() => setBuka(false)} className="flex min-h-14 items-center px-6 font-display text-2xl">
                    {nama}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div data-kemajuan aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-mentega" />
        </div>
      </nav>
    </div>
  )
}
