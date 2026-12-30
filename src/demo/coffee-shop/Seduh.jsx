import { gambar } from './gambar.js'
import { LANGKAH } from './isi.js'

/** Es kopi gula aren dibuat di depan pengunjung, selangkah demi selangkah. */
export default function Seduh() {
  return (
    <section data-seduh className="relative tancap:h-[420svh]">
      <div data-latar style={{ backgroundColor: LANGKAH[0].warna }} className="overflow-hidden tancap:sticky tancap:top-0 tancap:h-svh">
        <div className="wadah grid h-full items-center gap-x-16 gap-y-8 py-10 tancap:pt-20 tancap:max-md:grid-rows-[1fr_auto] md:grid-cols-[1fr_1.1fr]">
          <div className="mx-auto h-[380px] w-full max-w-[560px] tancap:h-full tancap:max-h-[720px] tancap:min-h-0">
            <div className="relative mx-auto aspect-2/3 h-full">
              <div className="absolute inset-x-[14%] -bottom-[1.5%] h-[7%] rounded-[50%] bg-espreso/45 blur-xl" />
              {/* Tanpa animasi, gelas langsung tampil penuh */}
              <img src={gambar('gelas-penuh.webp')} alt="Segelas es kopi gula aren dengan lapisan gula aren, susu, dan espreso" width="560" height="840" loading="lazy" className="absolute inset-0 h-full w-full motion-safe:hidden" />
              <canvas data-gelas width="560" height="840" role="img" aria-label="Segelas es kopi gula aren terisi selapis demi selapis" className="absolute inset-0 h-full w-full motion-reduce:hidden" />
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold">Cara kami membuat es kopi gula aren</h2>
            <ol className="mt-4 grid gap-8 tancap:gap-0">
              {LANGKAH.map((x) => (
                <li key={x.judul} data-langkah data-warna={x.warna} className="tancap:col-start-1 tancap:row-start-1">
                  <img data-bahan src={gambar(`hias-${x.hias}.webp`)} alt="" width="600" height="600" loading="lazy" className="mb-2 -ml-3 size-[clamp(96px,17svh,150px)] md:size-[clamp(110px,24svh,240px)] object-contain" />
                  <h3 className="font-display text-[clamp(40px,7vw,88px)] leading-[1]">{x.judul}</h3>
                  <p className="mt-4 max-w-[420px] text-lg">{x.teks}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
