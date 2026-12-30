import { useState } from 'react'
import { DISKON, HARGA, jadwal, KURSI, rentang, rupiah } from './isi.js'

const JADWAL = jadwal()
const BULAT = 'grid size-12 place-items-center rounded-full border-2 border-laut text-2xl leading-none font-medium hover:bg-buih disabled:opacity-30'

export default function Pemesanan() {
  const [tanggal, setTanggal] = useState(1)
  const [orang, setOrang] = useState(2)
  const [nama, setNama] = useState('')
  const [terkirim, setTerkirim] = useState(false)

  const { sisa } = JADWAL[tanggal]
  const potongan = orang >= DISKON.mulai ? (HARGA * orang * DISKON.persen) / 100 : 0
  const total = HARGA * orang - potongan

  const ubah = (fn) => {
    fn()
    setTerkirim(false)
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setTerkirim(true)
      }}
      className="grid overflow-hidden rounded-[32px] bg-white lg:grid-cols-[1.35fr_1fr]"
    >
      <div className="p-[clamp(22px,4vw,44px)]">
        <fieldset>
          <legend className="font-display text-xl font-bold">Tanggal berangkat</legend>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {JADWAL.map((x, i) => (
              <label key={i} className="cursor-pointer rounded-2xl border-2 border-laut/20 px-4 py-3 has-checked:border-laut has-checked:bg-laut has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-pelampung">
                <input
                  type="radio"
                  name="tanggal"
                  className="sr-only"
                  checked={i === tanggal}
                  onChange={() =>
                    ubah(() => {
                      setTanggal(i)
                      setOrang(Math.min(orang, x.sisa))
                    })
                  }
                />
                <span className="block font-semibold">{rentang(x)}</span>
                <span className="block text-[15px] opacity-80">{x.sisa === KURSI ? 'Semua kursi masih kosong' : `Sisa ${x.sisa} kursi`}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div id="label-orang" className="font-display text-xl font-bold">
              Jumlah peserta
            </div>
            <div className="text-[15px] text-laut/75">
              Diskon {DISKON.persen}% mulai {DISKON.mulai} orang
            </div>
          </div>
          <div role="group" aria-labelledby="label-orang" className="flex items-center gap-4">
            <button type="button" aria-label="Kurangi peserta" disabled={orang <= 1} onClick={() => ubah(() => setOrang(orang - 1))} className={BULAT}>
              −
            </button>
            <output className="w-8 text-center font-display text-3xl font-black tabular-nums">{orang}</output>
            <button type="button" aria-label="Tambah peserta" disabled={orang >= sisa} onClick={() => ubah(() => setOrang(orang + 1))} className={BULAT}>
              +
            </button>
          </div>
        </div>

        <label className="mt-8 block">
          <span className="font-display text-xl font-bold">Nama Anda</span>
          <input
            type="text"
            required
            maxLength={60}
            autoComplete="off"
            value={nama}
            onChange={(e) => ubah(() => setNama(e.target.value))}
            className="mt-2 block h-14 w-full rounded-2xl border-2 border-laut/20 px-4 focus:border-laut"
          />
        </label>
      </div>

      <div className="flex flex-col bg-buih p-[clamp(22px,4vw,44px)]">
        <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2.5">
          <dt>
            {orang} orang x {rupiah(HARGA)}
          </dt>
          <dd className="text-right tabular-nums">{rupiah(HARGA * orang)}</dd>
          {potongan > 0 && (
            <>
              <dt>Diskon rombongan</dt>
              <dd className="text-right tabular-nums">-{rupiah(potongan)}</dd>
            </>
          )}
        </dl>
        <div className="mt-5 border-t-2 border-laut/15 pt-5">
          <div>Total</div>
          <div aria-live="polite" className="font-display text-[clamp(34px,5vw,46px)] leading-none font-black tabular-nums">
            {rupiah(total)}
          </div>
        </div>
        <button type="submit" className="mt-7 min-h-14 rounded-full bg-bara px-7 font-display text-lg font-bold text-white transition-colors hover:bg-laut">
          Pesan lewat WhatsApp
        </button>
        <div role="status" className="mt-5">
          {terkirim && (
            <>
              <p className="rounded-2xl rounded-br-sm bg-[#D5F5C9] p-4 text-[15px]">
                Halo Layar Kecil, saya {nama.trim()}. Saya mau ikut open trip Labengki tanggal {rentang(JADWAL[tanggal])} untuk {orang} orang. Totalnya {rupiah(total)}, benar?
              </p>
              <p className="mt-2.5 text-[15px]">Pesan ini yang akan terbuka di WhatsApp. Karena ini demo, tidak ada yang dikirim atau disimpan.</p>
            </>
          )}
        </div>
      </div>
    </form>
  )
}
