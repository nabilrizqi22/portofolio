import { useEffect, useRef, useState } from 'react'
import useBahasa from '../../hooks/useBahasa.js'
import Aplikasi from './Aplikasi.jsx'
import Dashboard from './Dashboard.jsx'
import Dokumen from './Dokumen.jsx'
import Proyek from './Proyek.jsx'

const ADEGAN = {
  dokumen: [Dokumen, '#FFD66B'],
  dashboard: [Dashboard, '#9FD0FF'],
  proyek: [Proyek, '#FFC6BE'],
  aplikasi: [Aplikasi, '#D2F55A'],
}

/** Gambar bergerak sebuah layanan. Diputar dari awal setiap kali `main` menjadi true. */
export default function Adegan({ nama, main }) {
  const { bahasa } = useBahasa()
  const [Gambar, warna] = ADEGAN[nama]
  const ref = useRef(null)
  // Kosong sampai animasinya mulai, supaya hasil akhirnya tidak terlihat lebih dulu
  const [mulai, setMulai] = useState(false)

  useEffect(() => {
    if (!main || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let batal = false
    let lepas
    // GSAP baru diunduh saat bagian ini dilihat. Kalau gagal, gambarnya tampil diam.
    import('./gerak.js')
      .then(({ mainkan }) => batal || (lepas = mainkan(nama, ref.current)))
      .catch(() => {})
      .finally(() => setMulai(true))
    return () => {
      batal = true
      lepas?.()
    }
  }, [main, nama, bahasa])

  return (
    <div ref={ref} aria-hidden="true" style={{ backgroundColor: warna }} className="grid h-full w-full place-items-center overflow-hidden text-ink">
      <svg viewBox="0 0 600 600" className={`h-full max-h-[660px] w-full font-sans font-semibold select-none ${mulai ? '' : 'motion-safe:opacity-0'}`}>
        <Gambar />
      </svg>
    </div>
  )
}
