import useBahasa from '../hooks/useBahasa.js'
import { ada, nomor } from '../utils/teks.js'
import JudulBagian from './JudulBagian.jsx'
import Kartu, { JudulKartu } from './Kartu.jsx'
import Topo from './Topo.jsx'

export default function Layanan({ data }) {
  const { t } = useBahasa()
  return (
    <section id="services" className="relative overflow-clip bg-ink py-section text-snow print:py-8">
      <Topo className="text-lime opacity-16" />
      <div className="wadah">
        <JudulBagian>{t(data.judul)}</JudulBagian>
        <div className="mt-[clamp(28px,5vw,44px)] grid gap-5 sm:grid-cols-2">
          {data.item.map((x, i) => (
            <Kartu key={i} jeda={(i % 2) * 120} className="border border-pine bg-white/4 [--cahaya:rgba(210,245,90,.16)]">
              <div className="font-mono text-lime">{nomor(i)}</div>
              <JudulKartu>{t(x.judul)}</JudulKartu>
              <p className="rata mt-3.5 text-fog">{t(x.teks)}</p>
              {ada(x.tautan) && (
                <a href="#contact" className="group/tautan mt-[18px] inline-block font-semibold text-lime underline underline-offset-4">
                  {t(x.tautan)} <span aria-hidden="true" className="inline-block transition-[translate] duration-300 group-hover/tautan:translate-x-1.5">→</span>
                </a>
              )}
            </Kartu>
          ))}
        </div>
      </div>
    </section>
  )
}
