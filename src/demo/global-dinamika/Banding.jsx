import { useState } from 'react'
import Dasbor from './Dasbor.jsx'

const BARANG = ['Baut M8', 'Oli mesin', 'Filter udara', 'Karet pintu', 'Kabel 2 mm', 'Bearing', 'Lampu LED', 'Rantai']
const KOLOM = ['Kode', 'Barang', 'Masuk', 'Keluar', 'Sisa', 'Cek Budi', 'Cek Rina', 'Catatan']
const CATATAN = { 2: 'beda 14, tanya gudang', 5: 'sudah dikoreksi?', 8: 'lihat file rev2', 12: 'JANGAN DIHAPUS' }
const warna = (r, c) => ((r * 7 + c * 3) % 13 === 0 ? 'bg-[#ffe08a]' : (r * 5 + c) % 17 === 0 ? 'bg-[#ffb9ab]' : '')

/** Lembar kerja yang berantakan, dibuat sengaja untuk pembanding. */
function LembarKerja() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-white text-[clamp(9px,1.25vw,15px)] leading-tight">
      <div className="bg-[#1d6b45] px-[1.6%] py-[1.1%] font-semibold text-white">Stok_FINAL_rev3 (2) - punya Budi.xlsx</div>
      <table className="w-full table-fixed border-collapse">
        <tbody>
          <tr className="bg-[#e4e8ee] font-bold">
            {KOLOM.map((x) => (
              <td key={x} className="overflow-hidden border border-[#b9c2cf] px-[.6em] py-[.5em] whitespace-nowrap">
                {x}
              </td>
            ))}
          </tr>
          {Array.from({ length: 24 }, (_, r) => (
            <tr key={r}>
              {KOLOM.map((x, c) => (
                <td key={x} className={`overflow-hidden border border-[#b9c2cf] px-[.6em] py-[.5em] whitespace-nowrap ${warna(r, c)}`}>
                  {c === 0 ? `BRG-${100 + r}` : c === 1 ? BARANG[r % 8] : c === 7 ? CATATAN[r] : (r * 37 + c * 91) % 23 === 0 ? '#REF!' : (r * 37 + c * 91) % 480}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Banding() {
  const [batas, setBatas] = useState(50)
  return (
    <section id="hasil" className="bg-langit">
      <div className="wadah py-[clamp(72px,10vw,130px)]">
        <h2 data-sapu className="judul max-w-[820px] text-[clamp(34px,5.4vw,70px)] leading-[1.02]">
          Dari file berantakan ke satu dasbor
        </h2>
        <p data-muncul className="mt-5 max-w-[560px] text-lg">Geser garis kuning untuk membandingkan. Data stoknya sama, cara membacanya yang berbeda.</p>
        <div data-banding className="relative mt-10 aspect-16/10 overflow-hidden rounded-[clamp(14px,2vw,28px)] bg-white shadow-[0_30px_70px_rgba(11,21,48,.22)] has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-biru">
          <Dasbor className="absolute inset-0" />
          <div style={{ clipPath: `inset(0 ${100 - batas}% 0 0)` }} className="absolute inset-0">
            <LembarKerja />
          </div>
          <div aria-hidden="true" style={{ left: `${batas}%` }} className="pointer-events-none absolute inset-y-0 w-1.5 -translate-x-1/2 bg-kabel">
            <span className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-kabel">
              <svg viewBox="0 0 28 16" className="w-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2 2 8l6 6M20 2l6 6-6 6" />
              </svg>
            </span>
          </div>
          <input type="range" min="0" max="100" value={batas} onChange={(e) => setBatas(Number(e.target.value))} aria-label="Bandingkan lembar kerja lama dengan dasbor" aria-valuetext={`${batas} persen lembar kerja lama`} className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
        </div>
      </div>
    </section>
  )
}
