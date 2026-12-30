import { gambar } from './gambar.js'

/** Gambar benda yang berputar sedikit saat digulir. putar: derajat dari awal sampai akhir. */
export default function Hias({ nama, className = '', putar = 20 }) {
  return (
    <span aria-hidden="true" data-hias data-putar={putar} className={`pointer-events-none block ${className}`}>
      <img src={gambar(nama)} alt="" width="560" height="560" loading="lazy" className="h-auto w-full" />
    </span>
  )
}
