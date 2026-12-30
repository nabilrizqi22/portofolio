import { gambar } from './gambar.js'

/**
 * Gambar kecil yang melayang di pinggir bagian. Hanya hiasan.
 * jauh: jarak bergeser saat digulir (px). putar: derajat putaran saat digulir.
 */
export default function Hias({ nama, className = '', jauh = 80, putar = 0, jeda = 0 }) {
  return (
    <span aria-hidden="true" data-hias data-jauh={jauh} data-putar={putar} className={`pointer-events-none absolute block ${className}`}>
      <img src={gambar(`hias-${nama}.webp`)} alt="" width="600" height="600" loading="lazy" className="h-auto w-full animate-ayun" style={{ animationDelay: `${jeda}s` }} />
    </span>
  )
}
