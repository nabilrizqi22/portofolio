import useBahasa from '../hooks/useBahasa.js'
import Tombol from './Tombol.jsx'
import Topo from './Topo.jsx'

const LABEL = [
  'top-[4%] left-[2%] bg-[#9FD0FF] [--r:-5deg]',
  'top-[18%] right-[2%] bg-[#4EE0BE] [--r:4deg] [animation-delay:-1.4s]',
  'top-[44%] left-[22%] bg-[#FFD66B] [--r:-3deg] [animation-delay:-2.6s]',
  'top-[62%] right-[4%] bg-[#FFC6BE] [--r:6deg] [animation-delay:-3.8s]',
  'top-[82%] left-[6%] bg-ink text-lime [--r:-4deg] [animation-delay:-5s]',
]
const NAIK = 'animate-naik motion-reduce:animate-none print:animate-none'

/** Label melayang bergeser sedikit mengikuti kursor */
function ikutiKursor(e) {
  if (e.pointerType !== 'mouse') return
  const kotak = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', ((e.clientX - kotak.left) / kotak.width - 0.5).toFixed(3))
  e.currentTarget.style.setProperty('--my', ((e.clientY - kotak.top) / kotak.height - 0.5).toFixed(3))
}

export default function Hero({ data }) {
  const { t } = useBahasa()
  return (
    <div onPointerMove={ikutiKursor} className="relative overflow-clip bg-paper">
      <Topo className="text-[#6FCDB9] opacity-55" />
      <div className="wadah grid items-center gap-8 pt-28 pb-[clamp(64px,9vw,96px)] lg:grid-cols-[1.15fr_.85fr] lg:gap-14 print:block print:py-6">
        <div>
          <div className={`inline-block rounded-full bg-ink px-4 py-1.5 font-mono text-[12.5px] text-lime ${NAIK}`}>{data.label}</div>
          <h1 className={`mt-[22px] font-display text-[clamp(34px,8.6vw,60px)] leading-[1.1] font-extrabold text-balance tracking-[-.035em] [animation-delay:.12s] ${NAIK}`}>
            {t(data.judul)} <br />
            <mark className="rounded-[.2em] animate-sapu bg-linear-to-r from-lime to-lime bg-no-repeat box-decoration-clone motion-reduce:animate-none print:animate-none px-[.18em] leading-[1.34] text-ink">{t(data.sorot)}</mark>
          </h1>
          <p className={`mt-6 max-w-[560px] text-[clamp(17px,1.4vw+11px,19px)] text-soft [animation-delay:.24s] ${NAIK}`}>{t(data.teks)}</p>
          <div className={`mt-8 flex flex-wrap gap-3 [animation-delay:.36s] print:hidden ${NAIK}`}>
            <Tombol href="#contact" className="flex-[1_1_200px] lg:flex-none">
              {t(data.tombol_kontak)}
            </Tombol>
            <Tombol href="#projects" gaya="garis" className="flex-[1_1_200px] lg:flex-none">
              {t(data.tombol_proyek)}
            </Tombol>
          </div>
        </div>
        <div aria-hidden="true" className="relative h-[300px] sm:h-[380px] lg:h-[440px] print:hidden">
          {data.label_melayang.slice(0, LABEL.length).map((teks, i) => (
            <span
              key={i}
              style={{ '--d': `${(i % 2 ? -1 : 1) * (16 + i * 7)}px` }}
              className={`absolute inline-flex animate-apung items-center gap-2 rounded-full px-4 py-[9px] text-sm font-semibold whitespace-nowrap shadow-[0_10px_28px_rgba(11,32,25,.14)] transition-[translate] duration-500 ease-out translate-x-[calc(var(--mx,0)*var(--d))] translate-y-[calc(var(--my,0)*var(--d))] motion-reduce:translate-none motion-reduce:animate-none sm:px-5 sm:py-[11px] sm:text-[15px] ${LABEL[i]}`}
            >
              <i className={`size-[9px] rounded-full ${i === 4 ? 'bg-lime' : 'bg-ink opacity-55'}`} />
              {teks}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
