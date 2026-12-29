import useBahasa from '../hooks/useBahasa.js'
import { tautanAman, tautanSosial } from '../utils/tautan.js'
import Footer from './Footer.jsx'
import JudulKata from './JudulKata.jsx'
import Muncul from './Muncul.jsx'
import Tombol from './Tombol.jsx'
import Topo from './Topo.jsx'

const LEBAR = 'flex-[1_1_200px] lg:flex-none'

export default function Kontak({ data, umum, layanan, footer }) {
  const { t } = useBahasa()
  return (
    <section id="contact" className="relative overflow-clip bg-ink pt-section pb-10 text-snow print:py-8">
      <Topo className="text-lime opacity-16" />
      <div className="wadah">
        <JudulKata className="max-w-[840px] font-display text-[clamp(38px,9vw,74px)] leading-[1.03] font-extrabold tracking-[-.035em]">
          {t(data.judul)}
        </JudulKata>
        <Muncul as="p" className="mt-[22px] max-w-[560px] text-[clamp(17px,1.4vw+11px,19px)] text-fog">
          {t(data.teks)}
        </Muncul>
        <Muncul className="mt-8 flex flex-wrap gap-3">
          <Tombol gaya="lime" href={`mailto:${umum.email}`} className={LEBAR}>
            {umum.email}
          </Tombol>
          {tautanSosial(umum).map(([nama, url]) => (
            <Tombol key={nama} gaya="garisTerang" href={url} luar className={LEBAR}>
              {nama}
            </Tombol>
          ))}
          {umum.cv && (
            <Tombol gaya="garisTerang" href={tautanAman(umum.cv)} download className={LEBAR}>
              {t({ id: 'Unduh CV', en: 'Download CV' })}
            </Tombol>
          )}
        </Muncul>
        <Footer data={footer} umum={umum} layanan={layanan} />
      </div>
    </section>
  )
}
