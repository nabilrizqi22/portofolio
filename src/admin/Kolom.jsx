import { useId, useRef, useState } from 'react'
import { unggah } from './api.js'
import Daftar from './Daftar.jsx'
import { INPUT, TOMBOL } from './gaya.js'

const BAHASA = [
  ['id', 'Indonesia'],
  ['en', 'Inggris'],
]
const WARNA = [
  ['#FFD66B', 'Kuning'],
  ['#9FD0FF', 'Biru'],
  ['#4EE0BE', 'Hijau'],
  ['#FFC6BE', 'Merah muda'],
  ['#D2F55A', 'Lime'],
]
const PETUNJUK_EN = 'Kosong = memakai teks Indonesia'

const Teks = ({ nilai, onUbah, ...props }) => <input type="text" className={INPUT} value={nilai ?? ''} onChange={(e) => onUbah(e.target.value)} {...props} />

const Paragraf = ({ nilai, onUbah, ...props }) => (
  <textarea rows={2} className={`${INPUT} min-h-[46px] resize-y leading-normal field-sizing-content`} value={nilai ?? ''} onChange={(e) => onUbah(e.target.value)} {...props} />
)

/** Satu isian per baris. Teks mentah disimpan di sini supaya baris kosong saat mengetik tidak hilang. */
function Baris({ nilai, onUbah, ...props }) {
  const [mentah, setMentah] = useState(() => (nilai ?? []).join('\n'))
  const ubah = (teks) => {
    setMentah(teks)
    onUbah(teks.split('\n').map((x) => x.trim()).filter(Boolean))
  }
  return <Paragraf rows={4} nilai={mentah} onUbah={ubah} {...props} />
}

function DuaBahasa({ isian: Isian, nilai, onUbah, idLabel, idKet }) {
  return (
    <div role="group" aria-labelledby={idLabel} aria-describedby={idKet} className="grid gap-2.5 sm:grid-cols-2">
      {BAHASA.map(([kode, nama]) => (
        <label key={kode} className="min-w-0 text-[13px] text-muted">
          {nama}
          <Isian nilai={nilai?.[kode]} onUbah={(x) => onUbah((lama) => ({ ...lama, [kode]: x }))} placeholder={kode === 'en' ? PETUNJUK_EN : undefined} />
        </label>
      ))}
    </div>
  )
}

function Berkas({ kolom, nilai, onUbah, onPesan, onGalat, ...props }) {
  const pemilih = useRef(null)
  const [sibuk, setSibuk] = useState(false)

  const pilih = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    setSibuk(true)
    try {
      const { jalur } = await unggah(file, kolom.untuk)
      onUbah(jalur)
      const mb = file.size / 1048576
      const berat = kolom.untuk !== 'dokumen' && mb > (kolom.untuk === 'video' ? 3 : 1)
      onPesan(`File sudah diunggah. Klik Simpan supaya tampil di portofolio.${berat ? ` Ukurannya ${mb.toFixed(1).replace('.', ',')} MB, cukup berat untuk halaman web.` : ''}`)
    } catch (galat) {
      onGalat(galat)
    } finally {
      setSibuk(false)
    }
  }

  return (
    <div className="flex gap-2">
      <Teks nilai={nilai} onUbah={(x) => onUbah(x.trim())} {...props} />
      <input ref={pemilih} type="file" accept={kolom.terima} onChange={pilih} hidden />
      <button type="button" disabled={sibuk} onClick={() => pemilih.current.click()} className={`${TOMBOL} flex-none`}>
        {sibuk ? 'Mengunggah…' : 'Pilih file'}
      </button>
    </div>
  )
}

const Warna = ({ nilai, onUbah, idLabel }) => (
  <div role="group" aria-labelledby={idLabel} className="flex gap-2">
    {WARNA.map(([kode, nama]) => (
      <button
        key={kode}
        type="button"
        title={nama}
        aria-label={nama}
        aria-pressed={nilai === kode}
        onClick={() => onUbah(kode)}
        style={{ backgroundColor: kode }}
        className={`size-10 rounded-full border-2 ${nilai === kode ? 'border-ink inset-ring-3 inset-ring-white' : 'border-transparent inset-ring inset-ring-ink/20'}`}
      />
    ))}
  </div>
)

const Pilih = ({ opsi, nilai, onUbah, idLabel }) => (
  <div role="group" aria-labelledby={idLabel} className="flex flex-wrap gap-2">
    {opsi.map(([kode, nama]) => (
      <button key={kode} type="button" aria-pressed={nilai === kode} onClick={() => onUbah(kode)} className={`min-h-10 rounded-full border px-4 font-medium ${nilai === kode ? 'border-ink bg-ink text-lime' : 'border-ink/30 bg-white'}`}>
        {nama}
      </button>
    ))}
  </div>
)

const ISIAN_DUA_BAHASA = { teks2: Teks, paragraf2: Paragraf, baris2: Baris }
const ISIAN_BIASA = { teks: Teks, baris: Baris, berkas: Berkas }

/** Satu kolom formulir. Bentuknya mengikuti `jenis` di skema.js. */
export default function Kolom({ kolom, nilai, onUbah, onPesan, onGalat }) {
  const id = useId()
  const { jenis, label, ket } = kolom

  if (jenis === 'centang')
    return (
      <label className="mb-[18px] flex items-center gap-2.5 font-semibold">
        <input type="checkbox" checked={nilai !== false} onChange={(e) => onUbah(e.target.checked)} className="size-5 accent-teal" />
        {label}
      </label>
    )

  const Isian = ISIAN_BIASA[jenis]
  const Judul = Isian ? 'label' : 'span'
  const idKet = ket ? `${id}-ket` : undefined
  return (
    <div className="mb-[18px]">
      {label && (
        <Judul id={`${id}-label`} htmlFor={Isian ? id : undefined} className="mb-1.5 block font-semibold">
          {label}
        </Judul>
      )}
      {ket && (
        <p id={idKet} className="-mt-0.5 mb-1.5 text-sm text-muted">
          {ket}
        </p>
      )}
      {jenis === 'daftar' && <Daftar skema={kolom} data={nilai ?? []} onUbah={onUbah} onPesan={onPesan} onGalat={onGalat} />}
      {jenis === 'warna' && <Warna nilai={nilai} onUbah={onUbah} idLabel={`${id}-label`} />}
      {jenis === 'pilih' && <Pilih opsi={kolom.opsi} nilai={nilai} onUbah={onUbah} idLabel={`${id}-label`} />}
      {ISIAN_DUA_BAHASA[jenis] && <DuaBahasa isian={ISIAN_DUA_BAHASA[jenis]} nilai={nilai} onUbah={onUbah} idLabel={`${id}-label`} idKet={idKet} />}
      {Isian && <Isian id={id} aria-describedby={idKet} nilai={nilai} onUbah={onUbah} {...(jenis === 'berkas' && { kolom, onPesan, onGalat })} />}
    </div>
  )
}
