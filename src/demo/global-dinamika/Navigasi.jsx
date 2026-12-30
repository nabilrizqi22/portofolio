import { useEffect, useState } from 'react'
import { NAV } from './isi.js'

/** Layar lebar: menu di sisi kiri, kabel kuning tersambung sampai bagian yang sedang dibaca. */
function Sisi({ aktif }) {
  const ke = NAV.findIndex(([id]) => id === aktif)
  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-[148px] flex-col border-r border-white/15 bg-tinta text-white max-lg:hidden">
      <a href="#atas" className="judul px-5 pt-6 pb-5 text-[19px] leading-[1.05]">
        Global Dinamika
      </a>
      <nav aria-label="Menu utama" className="flex max-h-[520px] min-h-0 flex-1 px-5">
        <ul className="relative flex flex-1 flex-col">
          <li aria-hidden="true" className="absolute top-0 bottom-[10%] left-[8px] w-1 rounded-full bg-white/15" />
          <li aria-hidden="true" style={{ height: `${ke < 0 ? 0 : (ke + 0.5) * (100 / NAV.length)}%` }} className="absolute top-0 left-[8px] w-1 rounded-full bg-kabel transition-[height] duration-700 ease-[cubic-bezier(.16,1,.3,1)]" />
          {NAV.map(([id, nama], i) => (
            <li key={id} className="relative flex flex-1">
              <a href={`#${id}`} aria-current={aktif === id ? 'true' : undefined} className={`flex w-full items-center gap-2.5 text-[15px] font-semibold transition-colors hover:text-kabel ${aktif === id ? 'text-kabel' : ''}`}>
                <span className={`size-5 flex-none rounded-full border-4 transition-colors duration-500 ${i <= ke ? 'border-kabel bg-tinta' : 'border-tinta bg-white/55'}`} />
                {nama}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

/** HP dan tablet: bilah di atas dengan menu selayar penuh. */
function Bilah({ aktif }) {
  const [buka, setBuka] = useState(false)
  useEffect(() => {
    if (!buka) return
    const tutup = (e) => e.key === 'Escape' && setBuka(false)
    const lebar = matchMedia('(min-width: 1024px)')
    const ganti = () => setBuka(false)
    document.documentElement.style.overflow = 'hidden'
    addEventListener('keydown', tutup)
    lebar.addEventListener('change', ganti)
    return () => {
      document.documentElement.style.overflow = ''
      removeEventListener('keydown', tutup)
      lebar.removeEventListener('change', ganti)
    }
  }, [buka])
  return (
    <div className="sticky top-0 z-30 h-15 bg-tinta text-white lg:hidden">
      <div className="relative z-2 flex h-full items-center justify-between bg-tinta px-5">
        <a href="#atas" onClick={() => setBuka(false)} className="judul text-[19px]">
          Global Dinamika
        </a>
        <button type="button" aria-expanded={buka} aria-controls="menu-hp" onClick={() => setBuka(!buka)} className="-mr-2 min-h-11 px-2 font-bold text-kabel">
          {buka ? 'Tutup' : 'Menu'}
        </button>
        <div data-kemajuan aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-kabel" />
      </div>
      <nav id="menu-hp" aria-label="Menu utama" inert={!buka} data-lenis-prevent className={`fixed inset-x-0 top-0 h-svh overflow-y-auto bg-biru pt-26 transition-[clip-path] duration-600 ease-[cubic-bezier(.16,1,.3,1)] ${buka ? '[clip-path:inset(0)]' : '[clip-path:inset(0_0_100%_0)]'}`}>
        <ul className="grid px-5 py-6">
          {NAV.map(([id, nama]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setBuka(false)} aria-current={aktif === id ? 'true' : undefined} className="judul flex min-h-16 items-center gap-4 text-[clamp(30px,9vw,44px)] leading-none">
                <span className={`size-4 flex-none rounded-full ${aktif === id ? 'bg-kabel' : 'bg-white/40'}`} />
                {nama}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default function Navigasi() {
  const [aktif, setAktif] = useState('')
  useEffect(() => {
    const mata = new IntersectionObserver((daftar) => daftar.forEach((x) => {
          // Di antara dua bagian, kabel tetap tersambung ke bagian terakhir yang dilewati
          const i = NAV.findIndex(([id]) => id === x.target.id)
          if (x.isIntersecting) setAktif(x.target.id)
          else if (x.boundingClientRect.top > 0) setAktif((lama) => (lama === x.target.id ? (NAV[i - 1]?.[0] ?? '') : lama))
        }), { rootMargin: '-45% 0px -54%' })
    NAV.forEach(([id]) => mata.observe(document.getElementById(id)))
    return () => mata.disconnect()
  }, [])
  return (
    <>
      <Sisi aktif={aktif} />
      <Bilah aktif={aktif} />
    </>
  )
}
