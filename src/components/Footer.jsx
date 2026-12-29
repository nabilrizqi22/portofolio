import useBahasa from '../hooks/useBahasa.js'
import { MENU } from '../utils/menu.js'
import { tautanSosial } from '../utils/tautan.js'
import { ada } from '../utils/teks.js'

const TAUTAN = 'block py-[5px] text-[#DCE7E2] wrap-anywhere transition-[color,translate] duration-200 hover:translate-x-1 hover:text-lime motion-reduce:translate-none'

function Kolom({ judul, className = '', children }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <div className="mb-2 text-[13px] font-semibold text-lime">{judul}</div>
      {children}
    </div>
  )
}

export default function Footer({ data, umum, layanan }) {
  const { t } = useBahasa()
  return (
    <footer className="mt-18 border-t border-pine pt-10 text-[15px] text-[#A9BEB6]">
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 min-[900px]:grid-cols-[1.6fr_.8fr_1.2fr_1.3fr] min-[900px]:gap-10">
        <div className="col-span-2 min-w-0 min-[900px]:col-span-1">
          <div className="font-display text-[26px] leading-[1.1] font-extrabold text-snow">{umum.nama}</div>
          <p className="mt-3 max-w-[340px]">{t(data.teks)}</p>
        </div>
        <Kolom judul={t({ id: 'Jelajahi', en: 'Explore' })}>
          <nav aria-label="Footer">
            {MENU.slice(1, -1).map(({ tujuan, label }) => (
              <a key={tujuan} href={`#${tujuan}`} className={TAUTAN}>
                {t(label)}
              </a>
            ))}
          </nav>
        </Kolom>
        <Kolom judul={t({ id: 'Layanan', en: 'Services' })}>
          {layanan.map((x, i) => (
            <a key={i} href="#services" className={TAUTAN}>
              {t(ada(x.nama_footer) ? x.nama_footer : x.judul)}
            </a>
          ))}
        </Kolom>
        <Kolom judul={t({ id: 'Kontak', en: 'Contact' })} className="col-span-2 min-[900px]:col-span-1">
          <a href={`mailto:${umum.email}`} className={TAUTAN}>
            {umum.email}
          </a>
          {tautanSosial(umum).map(([nama, url]) => (
            <a key={nama} href={url} target="_blank" rel="noopener" className={TAUTAN}>
              {nama}
            </a>
          ))}
          <span className="block py-[5px]">{t(umum.lokasi)}</span>
        </Kolom>
      </div>
      <div className="mt-10 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-pine pt-5 text-sm">
        <span>{data.hak_cipta}</span>
        <a href="#top" className="text-[#DCE7E2] hover:text-lime">
          {t({ id: 'Kembali ke atas', en: 'Back to top' })} <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
