import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const UKURAN = [
  ['Desktop', 1280],
  ['HP', 390],
]

/** Portofolio asli di dalam iframe. Konten dari formulir dikirim langsung, jadi belum perlu disimpan. */
export default function Pratinjau({ konten, tujuan }) {
  const [lebar, setLebar] = useState(1280)
  const [kotak, setKotak] = useState({ w: 0, h: 0 })
  const [siap, setSiap] = useState(0)
  const wadah = useRef(null)
  const bingkai = useRef(null)

  useLayoutEffect(() => {
    const pengamat = new ResizeObserver(([x]) => setKotak({ w: x.contentRect.width, h: x.contentRect.height }))
    pengamat.observe(wadah.current)
    return () => pengamat.disconnect()
  }, [])

  useEffect(() => {
    const terima = (e) => {
      if (e.origin === location.origin && e.source === bingkai.current?.contentWindow && e.data?.jenis === 'siap') setSiap((n) => n + 1)
    }
    window.addEventListener('message', terima)
    return () => window.removeEventListener('message', terima)
  }, [])

  useEffect(() => {
    if (siap) bingkai.current.contentWindow.postMessage({ jenis: 'konten', konten }, location.origin)
  }, [siap, konten])
  useEffect(() => {
    if (siap) bingkai.current.contentWindow.postMessage({ jenis: 'bagian', id: tujuan }, location.origin)
  }, [siap, tujuan, lebar])

  const skala = Math.min(1, kotak.w / lebar) || 1
  return (
    <aside className="sticky top-[68px] hidden h-[calc(100vh-68px)] flex-col gap-3 py-[18px] pr-6 pl-2 min-[1101px]:flex">
      <div className="flex items-center gap-2">
        <b className="flex-1">Pratinjau</b>
        {UKURAN.map(([nama, w]) => (
          <button key={w} type="button" aria-pressed={lebar === w} onClick={() => setLebar(w)} className={`min-h-9 rounded-full border-[1.5px] border-ink px-3.5 text-[14.5px] font-semibold ${lebar === w ? 'bg-ink text-lime' : ''}`}>
            {nama}
          </button>
        ))}
      </div>
      <div ref={wadah} className="relative flex-1 overflow-hidden rounded-[18px] border-[1.5px] border-line bg-white">
        <iframe
          ref={bingkai}
          src="../index.html?pratinjau"
          title="Pratinjau portofolio"
          loading="lazy"
          className="absolute top-0 max-w-none origin-top-left border-0"
          style={{ width: lebar, height: kotak.h / skala, left: Math.max(0, (kotak.w - lebar * skala) / 2), transform: `scale(${skala})` }}
        />
      </div>
    </aside>
  )
}
