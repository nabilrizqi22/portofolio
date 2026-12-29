import { useEffect, useRef, useState } from 'react'
import { TOMBOL } from './gaya.js'
import Kolom from './Kolom.jsx'
import { terapkan } from './ubah.js'

const IKON = 'h-9 rounded-[10px] hover:bg-[#E3E9E5] disabled:cursor-default disabled:opacity-25'

let urut = 0
const kunciBaru = () => ++urut

function TombolHapus({ onHapus }) {
  const [yakin, setYakin] = useState(false)

  useEffect(() => {
    if (!yakin) return
    const t = setTimeout(() => setYakin(false), 3500)
    return () => clearTimeout(t)
  }, [yakin])

  return (
    <button type="button" onClick={() => (yakin ? onHapus() : setYakin(true))} className={`${IKON} px-2.5 text-sm font-semibold text-[#A33B2E]`}>
      {yakin ? 'Yakin hapus?' : 'Hapus'}
    </button>
  )
}

/** Daftar yang bisa ditambah, dihapus, dan diurutkan. */
export default function Daftar({ skema, data, onUbah, onPesan, onGalat }) {
  // Kunci tetap per isian, supaya yang sedang terbuka ikut pindah saat urutannya diubah.
  // Disimpan juga di ref: unggahan bisa selesai setelah daftar diurutkan ulang.
  const [kunci, setKunci] = useState(() => data.map(kunciBaru))
  const kunciKini = useRef(kunci)
  const [terbuka, setTerbuka] = useState(() => new Set())

  const alih = (k) => {
    const baru = new Set(terbuka)
    if (!baru.delete(k)) baru.add(k)
    setTerbuka(baru)
  }
  const aturKunci = (baru) => {
    kunciKini.current = baru
    setKunci(baru)
  }
  const pindah = (dari, ke) => {
    const geser = (a) => a.toSpliced(dari, 1).toSpliced(ke, 0, a[dari])
    aturKunci(geser(kunci))
    onUbah(geser)
  }
  const hapus = (i) => {
    aturKunci(kunci.toSpliced(i, 1))
    onUbah((lama) => lama.toSpliced(i, 1))
  }
  const tambah = () => {
    const k = kunciBaru()
    aturKunci([...kunci, k])
    setTerbuka(new Set(terbuka).add(k))
    onUbah((lama) => [...(lama ?? []), skema.baru()])
  }
  const ubahIsi = (k, nama, nilai) => {
    const i = kunciKini.current.indexOf(k)
    if (i >= 0) onUbah((lama) => lama.with(i, { ...lama[i], [nama]: terapkan(nilai, lama[i][nama]) }))
  }

  return (
    <div>
      {data.map((x, i) => {
        const k = kunci[i]
        const buka = terbuka.has(k)
        return (
          <div key={k} className="mb-3 rounded-[18px] border-[1.5px] border-line bg-[#FAFBF9]">
            <div className="flex items-center gap-1.5 py-2.5 pr-2.5">
              <button type="button" aria-expanded={buka} onClick={() => alih(k)} className="flex min-h-9 min-w-0 flex-1 items-center gap-3.5 rounded-[10px] pl-[18px] text-left font-semibold">
                <span aria-hidden="true" className={`size-2 flex-none border-r-[2.5px] border-b-[2.5px] border-teal ${buka ? 'rotate-45' : '-rotate-45'}`} />
                <span className="truncate">{skema.judul(x) || '(belum diisi)'}</span>
              </button>
              <button type="button" aria-label="Naikkan" title="Naikkan" disabled={i === 0} onClick={() => pindah(i, i - 1)} className={`${IKON} w-9`}>
                ↑
              </button>
              <button type="button" aria-label="Turunkan" title="Turunkan" disabled={i === data.length - 1} onClick={() => pindah(i, i + 1)} className={`${IKON} w-9`}>
                ↓
              </button>
              <TombolHapus onHapus={() => hapus(i)} />
            </div>
            {buka && (
              <div className="border-t-[1.5px] border-line px-[18px] pt-3 pb-1">
                {skema.kolom.map((kolom) => (
                  <Kolom key={kolom.kunci} kolom={kolom} nilai={x[kolom.kunci]} onUbah={(v) => ubahIsi(k, kolom.kunci, v)} onPesan={onPesan} onGalat={onGalat} />
                ))}
              </div>
            )}
          </div>
        )
      })}
      <button type="button" onClick={tambah} className={TOMBOL}>
        Tambah {skema.nama}
      </button>
    </div>
  )
}
