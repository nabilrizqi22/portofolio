import { useState } from 'react'
import Hias from './Hias.jsx'
import { KEBUTUHAN } from './isi.js'

const ISIAN = 'mt-1.5 min-h-13 w-full rounded-xl border-2 border-tinta/50 bg-white px-4 font-normal'

/** Formulir konsultasi. Karena ini demo, pesannya hanya ditampilkan dan tidak dikirim. */
export default function Kontak() {
  const [pesan, setPesan] = useState('')
  const kirim = (e) => {
    e.preventDefault()
    const { butuh, nama, usaha, cerita } = Object.fromEntries(new FormData(e.currentTarget))
    setPesan(`Halo Global Dinamika, saya ${nama.trim()} dari ${usaha.trim()}. Kebutuhan kami: ${butuh.toLowerCase()}.${cerita.trim() ? ` ${cerita.trim()}` : ''}`)
  }
  return (
    <section id="kontak" className="relative overflow-hidden bg-kabel">
      <div className="wadah grid gap-x-16 gap-y-10 py-[clamp(72px,10vw,130px)] lg:grid-cols-[1fr_1.05fr]">
        <div>
          <h2 data-sapu className="judul text-[clamp(36px,5.4vw,70px)] leading-[1.02]">
            Ceritakan dulu masalahnya
          </h2>
          <p data-muncul className="mt-5 max-w-[440px] text-lg">Tidak perlu tahu nama teknologinya. Cukup jelaskan pekerjaan apa yang paling sering terlambat atau salah.</p>
          <Hias nama="headset" putar={24} className="mt-6 w-[min(80%,380px)] max-lg:hidden" />
        </div>
        <form onSubmit={kirim} onChange={() => setPesan('')} className="self-start rounded-[28px] bg-white p-[clamp(22px,3.4vw,40px)] text-tinta">
          <fieldset>
            <legend className="font-semibold">Apa yang dibutuhkan?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {KEBUTUHAN.map((x, i) => (
                <label key={x} className="cursor-pointer rounded-xl bg-kabut px-4 py-2.5 font-semibold transition-colors hover:bg-langit has-checked:bg-tinta has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-biru">
                  <input type="radio" name="butuh" value={x} defaultChecked={i === 0} className="sr-only" />
                  {x}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="font-semibold">
              Nama
              <input name="nama" required pattern=".*\S.*" title="Isi nama Anda" autoComplete="name" className={ISIAN} />
            </label>
            <label className="font-semibold">
              Perusahaan
              <input name="usaha" required pattern=".*\S.*" title="Isi nama perusahaan" autoComplete="organization" className={ISIAN} />
            </label>
          </div>
          <label className="mt-4 block font-semibold">
            Ceritanya (boleh kosong)
            <textarea name="cerita" rows="3" className={`${ISIAN} py-3`} />
          </label>
          <button type="submit" className="mt-6 min-h-14 w-full rounded-xl bg-biru px-6 text-lg font-bold text-white transition hover:bg-tinta active:scale-[.98]">
            Buat pesan konsultasi
          </button>
          <div role="status">
            {pesan && (
              <div className="mt-5">
                <p className="rounded-2xl rounded-br-sm bg-langit p-4 wrap-anywhere">{pesan}</p>
                <p className="mt-2 text-base">Pesan ini yang akan masuk ke tim perusahaan. Karena ini demo, tidak ada yang dikirim.</p>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
