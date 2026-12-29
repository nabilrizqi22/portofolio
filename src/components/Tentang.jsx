import useBahasa from '../hooks/useBahasa.js'
import { ada } from '../utils/teks.js'
import JudulBagian from './JudulBagian.jsx'
import Kartu, { JudulKartu } from './Kartu.jsx'
import Muncul from './Muncul.jsx'

function Pekerjaan({ data, jeda }) {
  const { t, bahasa } = useBahasa()
  const poin = data.poin[bahasa]?.length ? data.poin[bahasa] : data.poin.id
  return (
    <Kartu jeda={jeda} className="bg-white shadow-[0_1px_2px_rgba(11,32,25,.06)]">
      <div className="font-mono text-teal">{t(data.periode)}</div>
      <JudulKartu>{t(data.jabatan)}</JudulKartu>
      <div className="mt-0.5 text-muted">{t(data.perusahaan)}</div>
      <ul className="mt-4 text-base text-body">
        {poin.map((x, i) => (
          <li key={i} className="rata relative mt-2 pl-[18px] before:absolute before:top-[.7em] before:left-0 before:size-1.5 before:rounded-full before:bg-teal">
            {x}
          </li>
        ))}
      </ul>
    </Kartu>
  )
}

function Pendidikan({ data, utama }) {
  const { t } = useBahasa()
  return (
    <Kartu jeda={utama ? 0 : 120} className={utama ? 'bg-ink text-snow [--cahaya:rgba(210,245,90,.16)]' : 'bg-mint [--cahaya:rgba(255,255,255,.75)]'}>
      <div className={`font-mono ${utama ? 'text-lime' : 'text-teal'}`}>{t(data.tahun)}</div>
      <div className={`mt-3.5 font-display leading-[1.08] font-extrabold tracking-[-.025em] ${utama ? 'text-[clamp(32px,6vw,50px)]' : 'text-[clamp(24px,4vw,30px)]'}`}>{t(data.judul)}</div>
      {data.sekolah && <div className={`mt-2 text-[clamp(18px,2.4vw,22px)] font-semibold ${utama ? 'text-lime' : 'text-teal'}`}>{data.sekolah}</div>}
      {ada(data.teks) && <p className={`rata mt-4 ${utama ? 'text-fog' : 'text-body'}`}>{t(data.teks)}</p>}
    </Kartu>
  )
}

export default function Tentang({ data }) {
  const { t } = useBahasa()
  return (
    <section id="about" className="py-section print:py-8">
      <div className="wadah">
        <JudulBagian>{t(data.judul)}</JudulBagian>
        <div className="mt-[clamp(28px,5vw,44px)] grid gap-5 md:grid-cols-2">
          {data.pekerjaan.map((x, i) => (
            <Pekerjaan key={i} data={x} jeda={(i % 2) * 120} />
          ))}
        </div>
        <Muncul as="h3" className="mt-[clamp(44px,6vw,64px)] font-display text-[clamp(26px,5vw,36px)] leading-[1.1] font-extrabold tracking-[-.02em]">
          {t(data.judul_pendidikan)}
        </Muncul>
        <div className="mt-[22px] grid gap-5 md:grid-cols-[1.7fr_1fr]">
          {data.pendidikan.map((x, i) => (
            <Pendidikan key={i} data={x} utama={i === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}
