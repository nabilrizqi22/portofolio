import useBahasa from '../hooks/useBahasa.js'
import { ada } from '../utils/teks.js'
import { tautanAman } from '../utils/tautan.js'

/** Gambar pertama tampil besar, sisanya dua kolom. */
export default function Galeri({ gambar, judul }) {
  const { t } = useBahasa()
  return (
    <div className="mt-[22px] grid grid-cols-2 gap-3">
      {gambar.map((g, i) => (
        <figure key={i} className={`min-w-0 break-inside-avoid ${i === 0 || gambar.length === 2 ? 'col-span-2' : ''}`}>
          <a href={tautanAman(g.file)} target="_blank" rel="noopener" className="group block overflow-hidden rounded-2xl border border-line bg-white">
            <img src={tautanAman(g.file)} loading="lazy" alt={t(g.keterangan) || judul} className="aspect-16/10 w-full object-cover object-top transition-transform duration-[400ms] group-hover:scale-[1.02]" />
          </a>
          {ada(g.keterangan) && <figcaption className="mt-2 text-sm leading-normal text-muted">{t(g.keterangan)}</figcaption>}
        </figure>
      ))}
    </div>
  )
}
