import { useState } from 'react'
import { PRODUK } from './isi.js'

/** Formulir penawaran. Karena ini demo, pesannya hanya ditampilkan dan tidak dikirim. */
export default function Penawaran() {
  const [pesan, setPesan] = useState('')
  const kirim = (e) => {
    e.preventDefault()
    const { produk, jumlah, kota } = Object.fromEntries(new FormData(e.currentTarget))
    setPesan(`Halo Intirosan, saya butuh ${produk.toLowerCase()} sebanyak ${Number(jumlah).toLocaleString('id-ID')} ton per bulan, dikirim ke ${kota.trim()}. Mohon info harganya.`)
  }
  return (
    <form onSubmit={kirim} onChange={() => setPesan('')} className="rounded-3xl bg-white p-[clamp(24px,4vw,40px)] text-molase">
      <h3 className="font-display text-2xl leading-tight">Minta penawaran</h3>
      <label className="mt-6 block font-semibold">
        Produk
        <select name="produk" className="kolom-isian font-normal">
          {PRODUK.map((x) => (
            <option key={x.nama}>{x.nama}</option>
          ))}
        </select>
      </label>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block font-semibold">
          Ton per bulan
          <input name="jumlah" type="number" inputMode="decimal" min="1" step="any" defaultValue="5" required className="kolom-isian font-normal" />
        </label>
        <label className="block font-semibold">
          Kota tujuan
          <input name="kota" required pattern=".*\S.*" title="Isi nama kota tujuan" autoComplete="address-level2" className="kolom-isian font-normal" />
        </label>
      </div>
      <button type="submit" className="mt-6 min-h-14 w-full rounded-full bg-daun px-6 font-bold text-white transition-colors hover:bg-molase">
        Buat pesan penawaran
      </button>
      <div role="status">
        {pesan && (
          <div className="mt-5">
            <p className="rounded-2xl rounded-br-sm bg-pucuk p-4">{pesan}</p>
            <p className="mt-2 text-base">Pesan ini yang akan masuk ke bagian penjualan. Karena ini demo, tidak ada yang dikirim.</p>
          </div>
        )}
      </div>
    </form>
  )
}
