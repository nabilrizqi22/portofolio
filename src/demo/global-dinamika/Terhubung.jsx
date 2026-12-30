import { useEffect, useState } from 'react'
import { gambar } from './gambar.js'
import { SISTEM } from './isi.js'

const SEMPIT = '(max-aspect-ratio: 1/1)'

/** Kabel dari colokan sebuah sistem menuju server di tengah. */
const kabel = ([x, y], [px, py], u) => {
  // Sistem yang tepat di bawah server disambung dari atas
  if (x === px) return `M${x} ${y - u * 0.2} L${px} ${py + u * 0.62}`
  const [y0, y1] = [y + u * 0.41, py + u * 0.62]
  return `M${x} ${y0} C${x} ${y0 + u * 0.55} ${px} ${y1 + u * 0.75} ${px} ${y1}`
}

/** Sistem yang terpisah mendekat, lalu tersambung dengan kabel ke satu pusat data. */
export default function Terhubung() {
  const [sempit, setSempit] = useState(() => matchMedia(SEMPIT).matches)
  useEffect(() => {
    const mm = matchMedia(SEMPIT)
    const ganti = () => setSempit(mm.matches)
    mm.addEventListener('change', ganti)
    return () => mm.removeEventListener('change', ganti)
  }, [])
  const [w, h, u, pusat] = sempit ? [390, 660, 118, [195, 215]] : [1200, 690, 190, [600, 225]]
  const uk = u * 1.24
  const up = u * 1.55
  return (
    <section id="integrasi" data-terhubung className="max-lg:tancap:-scroll-mt-15 relative bg-biru text-white tancap:h-[330svh]">
      <div className="flex flex-col overflow-hidden pt-[clamp(76px,9vh,100px)] pb-6 lg:pt-[clamp(28px,6vh,64px)] tancap:sticky tancap:top-0 tancap:h-svh">
        <div className="wadah grid w-full flex-none text-center">
          <h2 data-sebelum className="judul col-start-1 row-start-1 text-[clamp(28px,min(4.4vw,7vh),58px)] leading-[1.04] motion-reduce:hidden">Lima bagian, lima catatan berbeda</h2>
          <p data-sesudah className="judul col-start-1 row-start-1 text-[clamp(28px,min(4.4vw,7vh),58px)] leading-[1.04] tancap:opacity-0">Tersambung, jawabannya jadi satu</p>
        </div>
        {/* key: susunan lebar dan sempit punya animasi masing-masing */}
        <svg data-panggung viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Gudang, keuangan, mesin, penjualan, dan kepegawaian tersambung ke satu pusat data" className="mx-auto mt-2 min-h-0 w-full max-w-[1400px] flex-1 max-tancap:h-auto">
          {SISTEM.map((x) => {
            const d = kabel(sempit ? x.hp : x.lebar, pusat, u)
            return (
              <g key={x.id}>
                <path data-kabel pathLength="1" d={d} fill="none" stroke="#ffc21a" strokeWidth={u * 0.034} strokeLinecap="round" />
                <circle data-paket r={u * 0.036} fill="#fff" className="motion-reduce:hidden">
                  <animateMotion dur={`${2.2 + (x.id.length % 3) * 0.5}s`} repeatCount="indefinite" path={d} />
                </circle>
              </g>
            )
          })}
          <g data-pusat>
            <image href={gambar('server')} x={pusat[0] - up / 2} y={pusat[1] - up / 2} width={up} height={up} />
          </g>
          {SISTEM.map((x) => {
            const [a, b] = sempit ? x.hp : x.lebar
            return (
              <g key={x.id} data-sistem>
                <image href={gambar(x.id)} x={a - uk / 2} y={b - uk / 2} width={uk} height={uk} />
                <text x={a} y={a === pusat[0] ? b + uk * 0.58 : b - uk * 0.47} textAnchor="middle" fill="#fff" stroke="#1f4bff" strokeWidth="7" strokeLinejoin="round" paintOrder="stroke" fontSize={sempit ? 16 : 23} fontWeight="700">
                  {x.nama}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </section>
  )
}
