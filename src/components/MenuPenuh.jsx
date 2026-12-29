import { useEffect, useRef } from 'react'
import useBahasa from '../hooks/useBahasa.js'
import { MENU } from '../utils/menu.js'
import { nomor } from '../utils/teks.js'
import PilihBahasa from './PilihBahasa.jsx'
import Tombol from './Tombol.jsx'
import Topo from './Topo.jsx'

const GARIS = 'absolute inset-x-0 top-2 h-0.5 rounded-xs bg-current'

export default function MenuPenuh({ umum, onTutup }) {
  const { t } = useBahasa()
  const dialog = useRef(null)

  // <dialog> bawaan browser sudah menjaga fokus di dalam menu dan menangani tombol Esc
  useEffect(() => {
    const d = dialog.current
    const layar = window.matchMedia('(min-width: 1000px)')
    const cek = (e) => e.matches && onTutup(false)
    d.showModal()
    document.documentElement.classList.add('overflow-hidden')
    layar.addEventListener('change', cek)
    return () => {
      d.close()
      document.documentElement.classList.remove('overflow-hidden')
      layar.removeEventListener('change', cek)
    }
  }, [onTutup])

  return (
    <dialog
      ref={dialog}
      aria-label="Menu"
      onCancel={(e) => {
        e.preventDefault()
        onTutup(true)
      }}
      className="fixed inset-0 size-full max-h-none max-w-none animate-pudar overflow-y-auto bg-ink text-snow motion-reduce:animate-none print:hidden"
    >
      <Topo className="fixed! text-lime opacity-16" />
      <div className="relative mx-auto flex min-h-full max-w-[1160px] flex-col justify-between gap-8 px-gutter pt-5 pb-8">
        <div className="flex min-h-[58px] items-center justify-between">
          <span className="font-mono text-lime">{umum.nama}</span>
          <button type="button" onClick={() => onTutup(true)} aria-label={t({ id: 'Tutup menu', en: 'Close menu' })} className="grid size-12 place-items-center rounded-full border-[1.5px] border-moss">
            <span aria-hidden="true" className="relative block size-[18px]">
              <i className={`${GARIS} rotate-45`} />
              <i className={`${GARIS} -rotate-45`} />
            </span>
          </button>
        </div>
        <nav aria-label="Menu" className="grid gap-1">
          {MENU.map(({ tujuan, label }, i) => (
            <a
              key={tujuan}
              href={`#${tujuan}`}
              onClick={() => onTutup(false)}
              className="judul flex items-baseline gap-4 border-b border-[#1F3A33] py-2 text-[clamp(34px,9vw,64px)] leading-[1.1] transition-[color,padding] duration-[250ms] hover:pl-2.5 hover:text-lime"
            >
              <span className="font-mono text-sm font-medium tracking-normal text-lime">{nomor(i)}</span>
              {t(label)}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <PilihBahasa gelap />
          <Tombol gaya="lime" href={`mailto:${umum.email}`} className="flex-[1_1_220px] px-3! text-[15px]">
            {umum.email}
          </Tombol>
        </div>
      </div>
    </dialog>
  )
}
