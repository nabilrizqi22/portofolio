import { gambar } from './gambar.js'
import { SUASANA } from './suasana.js'
import Uap from './Uap.jsx'

/** Ukuran gambar kedai dalam meter: lebar 26, tinggi 7,66, dan tepi bawahnya 0,35 di bawah lantai. */
const LEBAR = 26
const TINGGI = (26 * 884) / 3000
const di = (x, z) => ({ left: `${((x + LEBAR / 2) / LEBAR) * 100}%`, bottom: `${((z + 0.35) / TINGGI) * 100}%` })

const jepit = (n) => Math.min(1, Math.max(0, n))

/** Posisi bintang diacak tetap, supaya tidak berpindah setiap kali digambar ulang. */
const BINTANG = Array.from({ length: 60 }, (_, i) => [(i * 39.7) % 100, (i * 26.3) % 78, 1 + (i % 3) * 0.6])
const CAHAYA = [
  [-2.4, 2.56, 1.5],
  [-1.15, 2.56, 1.5],
  [0.1, 2.56, 1.5],
  [-3.32, 2.45, 1.1],
  [1.32, 2.45, 1.1],
  [3.2, 2.45, 1.1],
  [-7.2, 4.75, 0.8],
  [-5.5, 4.85, 0.8],
  [-1.8, 4.95, 0.8],
  [0.6, 4.88, 0.8],
  [2.4, 5.0, 0.8],
  [5.7, 4.85, 0.8],
  [8.4, 4.6, 0.8],
]

function BendaLangit({ jam }) {
  const p = (jam - 5.5) / 13
  const naik = 1 - (1 - jepit((jam - 18) / 2.2)) ** 2
  return (
    <>
      {jam < 19.2 && <div className="matahari absolute size-[min(150px,26vw)]" style={{ left: `${4 + p * 88}%`, top: `${82 - Math.sin(Math.PI * p) * 72}%`, '--inti': jam > 16 || jam < 8 ? '#fff0c4' : '#ffffff', '--sinar': jam > 16 || jam < 8 ? '#ffb765' : '#fff3cf' }} />}
      {naik > 0 && <img src={gambar('bulan.webp')} alt="" className="absolute left-[9%] size-[min(84px,15vw)]" style={{ top: `${92 - naik * 62}%`, opacity: naik }} />}
    </>
  )
}

export function Langit({ jam, malam }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0" style={{ opacity: malam }}>
        {BINTANG.map(([x, y, r], i) => (
          <span key={i} className="absolute animate-kelip rounded-full bg-white" style={{ left: `${x}%`, top: `${y}%`, width: r * 1.6, height: r * 1.6, animationDelay: `${(i % 7) * -0.6}s` }} />
        ))}
      </div>
      <BendaLangit jam={jam} />
      <div data-awan className="absolute inset-0" style={{ opacity: 0.95 - malam * 0.8 }}>
        <div className="flex h-full w-max animate-awan">
          {[0, 1].map((i) => (
            <img key={i} src={gambar('awan.webp')} alt="" className="h-full w-[max(150vw,1500px)] max-w-none flex-none object-cover object-bottom" />
          ))}
        </div>
      </div>
    </div>
  )
}

/** Bagian depan kedai. Pencahayaannya mengikuti jam. */
export default function Kedai({ jam, malam, className = '', ...lain }) {
  return (
    <div aria-hidden="true" className={`[container-type:size] ${className}`}>
      <div {...lain} className="ukuran-kedai absolute -bottom-0.5 md:[@media(max-height:700px)]:-bottom-5 will-change-transform">
        <div data-paralaks className="absolute inset-0 md:[@media(max-height:700px)]:[clip-path:inset(0_0_20px)]">
            {SUASANA.map(([nama, dari, sampai], i) => {
              const tampak = sampai ? jepit((jam - dari) / (sampai - dari)) : 1
              const berikut = SUASANA[i + 1]
              const tertutup = berikut && jam >= berikut[2]
              return <img key={nama} data-suasana src={gambar(`kedai-${nama}.webp`)} alt="" width="3000" height="884" className="absolute inset-0 h-full w-full" style={{ opacity: tertutup ? 0 : tampak }} />
            })}
            <div className="absolute inset-0" style={{ opacity: 0.25 + malam * 0.75 }}>
              {CAHAYA.map(([x, z, r], i) => (
                <span key={i} className="cahaya absolute animate-kerlap" style={{ ...di(x, z), width: `${(r / LEBAR) * 100}%`, animationDelay: `${i * -0.83}s`, animationDuration: `${3 + (i % 4) * 0.8}s` }} />
              ))}
            </div>
            <span className="absolute h-[9%] w-[1.4%]" style={di(-1.18, 0.56)}>
              <Uap className="inset-0" />
            </span>
        </div>
      </div>
    </div>
  )
}
