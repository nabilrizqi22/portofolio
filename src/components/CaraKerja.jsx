import useBahasa from '../hooks/useBahasa.js'
import { nomor } from '../utils/teks.js'
import DaftarPil from './DaftarPil.jsx'
import JudulBagian from './JudulBagian.jsx'
import Kartu, { JudulKartu } from './Kartu.jsx'
import Muncul from './Muncul.jsx'

export default function CaraKerja({ data }) {
  const { t } = useBahasa()
  return (
    <section id="process" className="bg-mint py-section print:py-8">
      <div className="wadah">
        <JudulBagian>{t(data.judul)}</JudulBagian>
        <Muncul as="p" className="mt-3.5 max-w-[640px] text-[#2A4A42]">
          {t(data.teks)}
        </Muncul>
        <div className="mt-[clamp(28px,5vw,44px)] grid gap-5 sm:grid-cols-2">
          {data.langkah.map((x, i) => (
            <Kartu key={i} jeda={(i % 2) * 120} className="bg-white">
              <div className="origin-left font-display text-[46px] leading-none font-extrabold text-teal transition-[scale] duration-300 ease-halus group-hover:scale-115 motion-reduce:scale-none">{nomor(i)}</div>
              <JudulKartu>{t(x.judul)}</JudulKartu>
              <p className="mt-2.5 rata text-base text-body">{t(x.teks)}</p>
            </Kartu>
          ))}
        </div>
        <Muncul as="h3" className="mt-12 font-display text-[22px] font-bold">
          {t(data.judul_alat)}
        </Muncul>
        <DaftarPil isi={data.alat} className="mt-4 gap-2.5" gayaPil="rounded-full bg-white px-[18px] py-2 text-[15px]" />
      </div>
    </section>
  )
}
