import { useId, useState } from 'react'
import { buatAkun, gantiSandi, masuk } from './api.js'

const KET_SANDI = 'Minimal 12 karakter. Gabungan beberapa kata acak lebih kuat.'
const NAMA = { nama: 'nama', label: 'Nama pengguna', autoComplete: 'username' }
const SANDI_BARU = [
  { nama: 'sandi', label: 'Kata sandi baru', type: 'password', autoComplete: 'new-password', ket: KET_SANDI },
  { nama: 'ulang', label: 'Ulangi kata sandi baru', type: 'password', autoComplete: 'new-password' },
]

const FORM = {
  setup: { tombol: 'Buat akun', kirim: buatAkun, kolom: [{ nama: 'kode', label: 'Kode setup', autoComplete: 'off' }, NAMA, ...SANDI_BARU] },
  login: { tombol: 'Masuk', kirim: masuk, kolom: [NAMA, { nama: 'sandi', label: 'Kata sandi', type: 'password', autoComplete: 'current-password' }] },
  sandi: { tombol: 'Ganti kata sandi', kirim: gantiSandi, kolom: [{ nama: 'lama', label: 'Kata sandi lama', type: 'password', autoComplete: 'current-password' }, ...SANDI_BARU] },
}

function Isian({ nama, label, ket, ...props }) {
  const id = useId()
  return (
    <div className="mt-4">
      <label htmlFor={id} className="block font-semibold">
        {label}
      </label>
      {ket && (
        <p id={`${id}-ket`} className="mt-0.5 text-sm text-muted">
          {ket}
        </p>
      )}
      <input
        id={id}
        name={nama}
        type="text"
        required
        maxLength={200}
        autoCapitalize="none"
        spellCheck={false}
        aria-describedby={ket ? `${id}-ket` : undefined}
        className="mt-1.5 block h-[50px] w-full rounded-[14px] border-[1.5px] border-[#9DB1AA] bg-white px-3.5"
        {...props}
      />
    </div>
  )
}

/** Satu form untuk buat akun, masuk, dan ganti kata sandi. */
export default function FormAkun({ jenis, onSelesai }) {
  const { tombol, kirim, kolom } = FORM[jenis]
  const [galat, setGalat] = useState('')
  const [sibuk, setSibuk] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setSibuk(true)
    setGalat('')
    try {
      await kirim(Object.fromEntries(new FormData(form)))
      form.reset()
      await onSelesai()
    } catch (x) {
      setGalat(x.message)
    } finally {
      setSibuk(false)
    }
  }

  return (
    <form method="post" onSubmit={submit}>
      {galat && (
        <p role="alert" className="rounded-[14px] bg-[#FFC6BE] px-4 py-3 font-medium text-[#5C1A12]">
          {galat}
        </p>
      )}
      {kolom.map((x) => (
        <Isian key={x.nama} {...x} />
      ))}
      <button type="submit" disabled={sibuk} className="mt-[26px] min-h-[52px] w-full rounded-full bg-ink font-semibold text-lime hover:bg-[#17362C] disabled:opacity-60">
        {sibuk ? 'Memeriksa…' : tombol}
      </button>
    </form>
  )
}
