import { useCallback, useEffect, useRef, useState } from 'react'
import { simpanKonten } from './api.js'
import Dialog from './Dialog.jsx'
import FormAkun from './FormAkun.jsx'
import { TOMBOL_GELAP } from './gaya.js'
import Kolom from './Kolom.jsx'
import Pratinjau from './Pratinjau.jsx'
import { BAGIAN } from './skema.js'
import { terapkan } from './ubah.js'

export default function Editor({ awal, onKeluar }) {
  const [konten, setKonten] = useState(awal.konten)
  const [tersimpan, setTersimpan] = useState(awal.konten)
  const [versi, setVersi] = useState(awal.versi)
  const [pilihan, setPilihan] = useState(0)
  const [dialog, setDialog] = useState(null) // 'login' | 'sandi'
  const [pesan, setPesan] = useState(null)
  const [sibuk, setSibuk] = useState(false)
  const sedangSimpan = useRef(false)

  const berubah = konten !== tersimpan
  const bagian = BAGIAN[pilihan]

  const kabari = useCallback((teks) => setPesan({ teks }), [])
  const gagal = useCallback((x) => {
    if (x.kode === 401) setDialog('login')
    else setPesan({ teks: x.message, galat: true })
  }, [])

  const ubah = (kunci, nilai) =>
    setKonten((lama) => {
      if (!bagian.kunci) return { ...lama, [kunci]: terapkan(nilai, lama[kunci]) }
      const isi = lama[bagian.kunci]
      return { ...lama, [bagian.kunci]: { ...isi, [kunci]: terapkan(nilai, isi[kunci]) } }
    })

  const simpan = useCallback(async () => {
    if (sedangSimpan.current) return
    sedangSimpan.current = true
    setSibuk(true)
    try {
      const { versi: baru } = await simpanKonten(versi, konten)
      setVersi(baru)
      setTersimpan(konten)
      kabari('Tersimpan. Muat ulang portofolio untuk melihat hasilnya.')
    } catch (x) {
      gagal(x)
    } finally {
      sedangSimpan.current = false
      setSibuk(false)
    }
  }, [versi, konten, kabari, gagal])

  useEffect(() => {
    if (!pesan) return
    const t = setTimeout(() => setPesan(null), pesan.galat ? 9000 : 5000)
    return () => clearTimeout(t)
  }, [pesan])

  useEffect(() => {
    const pintasan = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 's') return
      e.preventDefault()
      simpan()
    }
    window.addEventListener('keydown', pintasan)
    return () => window.removeEventListener('keydown', pintasan)
  }, [simpan])

  useEffect(() => {
    if (!berubah) return
    const cegah = (e) => e.preventDefault()
    window.addEventListener('beforeunload', cegah)
    return () => window.removeEventListener('beforeunload', cegah)
  }, [berubah])

  const keluar = () => {
    if (berubah) gagal(new Error('Simpan dulu perubahan Anda sebelum keluar.'))
    else onKeluar().catch(gagal)
  }

  return (
    <div className="text-[15.5px] leading-normal">
      <header className="sticky top-0 z-5 flex flex-wrap items-center gap-x-4 gap-y-2.5 bg-ink px-6 py-3 text-snow">
        <h1 className="judul text-[21px] leading-[1.2] tracking-[-.02em]">Kelola konten</h1>
        <div role="status" className="flex-[1_1_200px] text-[14.5px] text-fog">
          {berubah ? 'Ada perubahan yang belum disimpan.' : 'Semua perubahan tersimpan.'}
        </div>
        <button type="button" onClick={() => setDialog('sandi')} className={TOMBOL_GELAP}>
          Ganti kata sandi
        </button>
        <button type="button" onClick={keluar} className={TOMBOL_GELAP}>
          Keluar
        </button>
        <button type="button" disabled={sibuk} onClick={simpan} className="min-h-[42px] rounded-full bg-lime px-[18px] font-semibold text-ink hover:bg-[#E0FA82] disabled:opacity-60">
          {sibuk ? 'Menyimpan…' : 'Simpan'}
        </button>
      </header>

      <div className="items-start min-[701px]:grid min-[701px]:grid-cols-[170px_minmax(0,1fr)] min-[1101px]:grid-cols-[190px_minmax(0,1fr)_minmax(0,44vw)]">
        <nav aria-label="Bagian" className="flex flex-wrap gap-1 px-3 py-5 min-[701px]:sticky min-[701px]:top-[68px] min-[701px]:grid">
          {BAGIAN.map((x, i) => (
            <button
              key={x.nama}
              type="button"
              aria-current={i === pilihan ? 'true' : undefined}
              onClick={() => {
                setPilihan(i)
                window.scrollTo({ top: 0, behavior: 'instant' })
              }}
              className={`rounded-xl px-3.5 py-2.5 text-left font-medium ${i === pilihan ? 'bg-ink text-lime' : 'hover:bg-[#E3E9E5]'}`}
            >
              {x.nama}
            </button>
          ))}
        </nav>
        <main key={pilihan} className="min-w-0 px-4 pt-3 pb-24 min-[701px]:pt-6 min-[701px]:pr-6 min-[701px]:pl-3">
          <h2 className="judul text-[32px] leading-[1.1]">{bagian.nama}</h2>
          <p className="mt-1 mb-[18px] max-w-[62ch] text-muted">{bagian.ket}</p>
          {bagian.kolom.map((kolom) => (
            <Kolom key={kolom.kunci} kolom={kolom} nilai={(bagian.kunci ? konten[bagian.kunci] : konten)[kolom.kunci]} onUbah={(v) => ubah(kolom.kunci, v)} onPesan={kabari} onGalat={gagal} />
          ))}
        </main>
        <Pratinjau konten={konten} tujuan={bagian.tujuan} />
      </div>

      {dialog === 'login' && (
        <Dialog judul="Masuk lagi" ket="Sesi sudah berakhir. Perubahan Anda masih ada di halaman ini." onTutup={() => setDialog(null)}>
          <FormAkun
            jenis="login"
            onSelesai={() => {
              setDialog(null)
              kabari('Sudah masuk lagi. Silakan ulangi langkah terakhir.')
            }}
          />
        </Dialog>
      )}
      {dialog === 'sandi' && (
        <Dialog judul="Ganti kata sandi" onTutup={() => setDialog(null)}>
          <FormAkun
            jenis="sandi"
            onSelesai={() => {
              setDialog(null)
              kabari('Kata sandi sudah diganti. Perangkat lain otomatis keluar.')
            }}
          />
        </Dialog>
      )}
      {pesan && (
        <div role="alert" className={`fixed bottom-6 left-1/2 z-9 max-w-[min(620px,92vw)] -translate-x-1/2 rounded-2xl px-[22px] py-3.5 text-white shadow-[0_14px_40px_rgba(11,32,25,.3)] ${pesan.galat ? 'bg-[#8E2F24]' : 'bg-ink'}`}>
          {pesan.teks}
        </div>
      )}
    </div>
  )
}
