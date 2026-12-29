import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import useBagianAktif from '../hooks/useBagianAktif.js'
import useBahasa from '../hooks/useBahasa.js'
import { MENU } from '../utils/menu.js'
import MenuPenuh from './MenuPenuh.jsx'
import PilihBahasa from './PilihBahasa.jsx'

export default function Navbar({ umum }) {
  const { t, bahasa } = useBahasa()
  const { aktif, tergulir } = useBagianAktif()
  const [disorot, setDisorot] = useState(null)
  const [menuBuka, setMenuBuka] = useState(false)
  const [sorotan, setSorotan] = useState({ left: 0, width: 0 })
  const daftar = useRef(null)
  const tombolMenu = useRef(null)
  const dipilih = disorot ?? aktif

  const ukur = useCallback(() => {
    const a = daftar.current?.querySelectorAll('a')[dipilih]
    if (a?.offsetWidth) setSorotan({ left: a.offsetLeft, width: a.offsetWidth })
  }, [dipilih])

  // Lebar menu berubah saat ganti bahasa, ukuran layar, dan setelah font termuat
  useLayoutEffect(ukur, [ukur, bahasa])
  useEffect(() => {
    let hidup = true
    document.fonts?.ready.then(() => hidup && ukur())
    window.addEventListener('resize', ukur)
    return () => {
      hidup = false
      window.removeEventListener('resize', ukur)
    }
  }, [ukur])

  const tutupMenu = useCallback((kembalikanFokus) => {
    setMenuBuka(false)
    if (kembalikanFokus) tombolMenu.current?.focus()
  }, [])

  return (
    <>
      <div aria-hidden="true" className="gulir-maju pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-linear-to-r from-teal to-lime print:hidden" />
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-[clamp(12px,3vw,24px)] print:hidden">
        <div
          className={`pointer-events-auto mx-auto flex h-[58px] max-w-[1160px] items-center gap-2.5 rounded-full border border-ink/12 pr-2 pl-3.5 backdrop-blur-[14px] transition-[box-shadow,background-color] duration-300 xl:gap-3.5 ${
            tergulir ? 'bg-[rgba(246,247,244,.92)] shadow-[0_10px_30px_rgba(11,32,25,.12)]' : 'bg-[rgba(246,247,244,.78)]'
          }`}
        >
          <a href="#top" aria-label={umum.nama} className="flex flex-none items-center gap-2.5">
            <span className="grid size-[34px] place-items-center rounded-full bg-ink font-display text-[17px] leading-none font-extrabold text-lime">{umum.nama.charAt(0)}</span>
            <b className="font-display text-[17px] font-bold tracking-[-.01em] whitespace-nowrap">{umum.nama}</b>
          </a>

          <span aria-hidden="true" className="ml-auto rounded-full border border-ink/35 px-2.5 py-1.5 font-mono text-xs leading-none whitespace-nowrap text-soft max-[420px]:hidden xl:hidden">
            {t(MENU[aktif].label)}
          </span>

          <nav ref={daftar} aria-label="Menu" onMouseLeave={() => setDisorot(null)} className="relative ml-auto hidden items-center gap-0.5 xl:flex">
            <span aria-hidden="true" style={sorotan} className="absolute top-1/2 -mt-[18px] h-9 rounded-full bg-ink transition-[left,width] duration-[380ms] ease-geser motion-reduce:transition-none" />
            {MENU.map(({ tujuan, label }, i) => (
              <a
                key={tujuan}
                href={`#${tujuan}`}
                aria-current={i === aktif ? 'true' : undefined}
                onMouseEnter={() => setDisorot(i)}
                onFocus={() => setDisorot(i)}
                onBlur={() => setDisorot(null)}
                className={`group relative z-1 rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors duration-[250ms] ${i === dipilih ? 'text-lime' : ''}`}
              >
                <span
                  data-t={t(label)}
                  className="relative inline-block h-[1.4em] overflow-hidden align-top leading-[1.4em] after:absolute after:inset-x-0 after:top-full after:whitespace-nowrap after:transition-transform after:duration-[350ms] after:ease-geser after:content-[attr(data-t)] group-hover:after:-translate-y-full group-focus-visible:after:-translate-y-full motion-reduce:after:hidden"
                >
                  <span className="block transition-transform duration-[350ms] ease-geser group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transform-none">{t(label)}</span>
                </span>
              </a>
            ))}
          </nav>

          <div className="flex flex-none items-center gap-2 max-[420px]:ml-auto">
            <PilihBahasa className="hidden xl:flex" />
            <a href="#contact" className="hidden min-h-[42px] items-center gap-2 rounded-full bg-ink px-[18px] text-[14.5px] font-semibold whitespace-nowrap text-lime transition-[translate] duration-200 hover:-translate-y-px xs:inline-flex">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="m4 8 8 6 8-6" />
              </svg>
              {t({ id: 'Hubungi saya', en: 'Contact me' })}
            </a>
            <button
              ref={tombolMenu}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={menuBuka}
              onClick={() => setMenuBuka(true)}
              className="inline-flex min-h-[42px] items-center gap-2.5 rounded-full border-[1.5px] border-ink px-4 text-[14.5px] font-semibold xl:hidden"
            >
              Menu
              <span aria-hidden="true" className="grid w-[18px] gap-1">
                <i className="h-0.5 rounded-xs bg-current" />
                <i className="h-0.5 rounded-xs bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>
      {menuBuka && <MenuPenuh umum={umum} onTutup={tutupMenu} />}
    </>
  )
}
