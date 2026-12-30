import { useEffect, useRef, useState } from 'react'

const MENU = ['Ringkasan', 'Pesanan', 'Gudang', 'Produksi', 'Keuangan', 'Laporan']
const ANGKA = [
  ['Pesanan hari ini', '248', '12 menunggu persetujuan'],
  ['Stok siap kirim', '1.906', '3 barang hampir habis'],
  ['Target produksi', '87%', 'Naik dari 81% kemarin'],
]
const SISTEM = ['ERP', 'Gudang', 'Kasir', 'Mesin', 'Absensi']
const BARIS = [
  ['PO-2291', 'Bagian pembelian', 'Disetujui', '#0F7B4F'],
  ['PO-2292', 'Gudang timur', 'Diproses', '#1740D6'],
  ['PO-2293', 'Produksi', 'Menunggu', '#8A5A00'],
  ['PO-2294', 'Kantor pusat', 'Disetujui', '#0F7B4F'],
]
const GARIS = 'M0 150 C50 140 70 96 120 104 S200 150 250 118 S330 52 380 66 S470 98 520 58 S600 22 640 30'

/** Layar aplikasi contoh, digambar pada ukuran 1280x800 lalu dikecilkan mengikuti wadahnya. */
export default function Dasbor({ className = '', ...lain }) {
  const wadah = useRef(null)
  const [skala, setSkala] = useState(1)
  useEffect(() => {
    const pantau = new ResizeObserver(([x]) => setSkala(x.contentRect.width / 1280))
    pantau.observe(wadah.current)
    return () => pantau.disconnect()
  }, [])
  return (
    <div ref={wadah} role="img" aria-label="Contoh dasbor yang menampilkan pesanan, stok, dan produksi dalam satu layar" className={`overflow-hidden ${className}`} {...lain}>
      <div aria-hidden="true" style={{ transform: `scale(${skala})` }} className="flex h-[800px] w-[1280px] origin-top-left bg-kabut text-left text-[17px] leading-snug text-tinta">
        <div className="flex w-[220px] flex-none flex-col gap-1.5 bg-tinta p-6 text-white">
          <div className="mb-6 flex items-center gap-3 text-xl font-bold">
            <span className="size-7 rounded-full border-[7px] border-kabel" />
            Pusat Data
          </div>
          {MENU.map((x, i) => (
            <span key={x} className={`rounded-xl px-4 py-2.5 ${i ? 'text-white/75' : 'bg-biru font-semibold'}`}>
              {x}
            </span>
          ))}
          <span className="mt-auto text-[15px] text-white/70">Data contoh</span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-5 p-7">
          <div className="flex items-end justify-between">
            <span className="text-[34px] leading-none font-bold">Ringkasan hari ini</span>
            <span className="rounded-full bg-white px-5 py-2.5 font-semibold">Semua cabang</span>
          </div>
          <div className="grid grid-cols-3 gap-5">
            {ANGKA.map(([nama, nilai, ket], i) => (
              <div key={nama} className={`rounded-2xl p-5 ${i === 0 ? 'bg-biru text-white' : 'bg-white'}`}>
                <div>{nama}</div>
                <div className="mt-1 text-[46px] leading-tight font-bold tabular-nums">{nilai}</div>
                <div className={`text-[15px] ${i === 0 ? 'text-white/90' : 'text-tinta/75'}`}>{ket}</div>
              </div>
            ))}
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1.55fr_1fr] gap-5">
            <div className="flex flex-col rounded-2xl bg-white p-5">
              <div className="flex justify-between font-semibold">
                <span>Produksi per jam</span>
                <span className="font-normal text-tinta/75">Shift pagi</span>
              </div>
              <svg viewBox="0 0 640 180" className="mt-3 w-full flex-1" preserveAspectRatio="none">
                {[20, 65, 110, 155].map((y) => (
                  <path key={y} d={`M0 ${y}H640`} stroke="#DDE4EE" strokeWidth="1.5" />
                ))}
                <path d={`${GARIS} V180 H0Z`} fill="#1F4BFF" opacity=".12" />
                <path data-garis pathLength="1" d={GARIS} fill="none" stroke="#1F4BFF" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div className="flex flex-col rounded-2xl bg-white p-5">
              <span className="font-semibold">Sistem yang terhubung</span>
              <div className="mt-3 grid flex-1 content-between">
                {SISTEM.map((x) => (
                  <span key={x} className="flex items-center justify-between border-t border-kabut py-1.5">
                    {x}
                    <span className="flex items-center gap-2 text-[15px] text-[#0F7B4F]">
                      <span data-titik className="size-2.5 rounded-full bg-[#17A76B]" />
                      Tersambung
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-white px-5 py-3">
            {BARIS.map(([no, dari, status, warna], i) => (
              <div key={no} className={`grid grid-cols-[130px_1fr_130px] py-2 ${i ? 'border-t border-kabut' : ''}`}>
                <b>{no}</b>
                <span>{dari}</span>
                <span className="text-right font-semibold" style={{ color: warna }}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
