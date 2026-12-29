import { useEffect, useState } from 'react'
import useBahasa from '../hooks/useBahasa.js'
import useTerlihat from '../hooks/useTerlihat.js'
import Muncul from './Muncul.jsx'

const LAMA = 1100

/** "8+" dihitung naik dari 0 saat terlihat. Nilai tanpa angka tampil apa adanya. */
function Hitung({ nilai }) {
  const [ref, terlihat] = useTerlihat()
  const [maju, setMaju] = useState(1)
  const [, depan, angka, belakang] = String(nilai).match(/^(\D*)(\d+)(.*)$/) ?? []

  useEffect(() => {
    if (!terlihat || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let mulai
    let id = requestAnimationFrame(function langkah(kini) {
      mulai ??= kini
      const p = Math.min(1, (kini - mulai) / LAMA)
      setMaju(1 - (1 - p) ** 3)
      if (p < 1) id = requestAnimationFrame(langkah)
    })
    return () => cancelAnimationFrame(id)
  }, [terlihat])

  return (
    <div ref={ref} className="judul text-[clamp(36px,9vw,56px)] leading-none tabular-nums">
      <span className="sr-only">{nilai}</span>
      <span aria-hidden="true">{angka ? `${depan}${Math.round(angka * maju)}${belakang}` : nilai}</span>
    </div>
  )
}

export default function Angka({ data }) {
  const { t } = useBahasa()
  return (
    <div className="wadah grid grid-cols-3 gap-4 pt-12">
      {data.map((x, i) => (
        <Muncul key={i} jeda={i * 110} className="break-inside-avoid">
          <Hitung nilai={x.nilai} />
          <div className="mt-2 text-[clamp(13px,3.4vw,15px)] leading-[1.4] text-muted">{t(x.label)}</div>
        </Muncul>
      ))}
    </div>
  )
}
