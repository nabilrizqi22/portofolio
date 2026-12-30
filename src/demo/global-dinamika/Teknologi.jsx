import { TEKNOLOGI } from './isi.js'

const WARNA = {
  putih: 'bg-white text-tinta [--sisi:#9fb0cc]',
  biru: 'bg-biru text-white [--sisi:#0f2fb8]',
  kuning: 'bg-kabel text-tinta [--sisi:#b98200]',
}

/** Teknologi yang dipakai, disusun seperti papan ketik. Tombolnya turun saat ditunjuk. */
export default function Teknologi() {
  return (
    <section className="overflow-hidden bg-tinta text-white">
      <div className="wadah grid items-center gap-x-16 gap-y-12 py-[clamp(72px,9vw,120px)] xl:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 data-sapu className="judul text-[clamp(34px,4.4vw,58px)] leading-[1.02]">
            Alat yang kami pakai
          </h2>
          <p data-muncul className="mt-5 max-w-[420px] text-lg">Kami memilih teknologi yang umum dipakai, supaya tim Anda bisa merawatnya sendiri suatu hari nanti.</p>
        </div>
        <ul data-papan className="grid gap-[clamp(10px,1.2vw,16px)] rounded-[clamp(20px,2.4vw,34px)] bg-white/10 p-[clamp(12px,1.8vw,26px)] pb-[clamp(22px,2.6vw,36px)]">
          {TEKNOLOGI.map((baris, r) => (
            <li key={r}>
              <ul className="flex gap-[clamp(10px,1.2vw,16px)] pb-2">
                {baris.map(([nama, warna]) => (
                  <li key={nama} data-tuts className="flex" style={{ flexGrow: nama.length + 5 }}>
                    <span className={`tuts judul flex h-[clamp(70px,8vw,112px)] w-full items-end rounded-[clamp(12px,1.3vw,18px)] p-[clamp(10px,1.2vw,18px)] text-[clamp(14px,1.8vw,25px)] leading-none ${WARNA[warna]}`}>{nama}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
