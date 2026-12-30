import { gambar } from './gambar.js'
import { LANGKAH } from './isi.js'

/** Kabel kuning menyambung langkah demi langkah: mendatar di layar lebar, menurun di HP. */
export default function CaraKerja() {
  return (
    <section id="cara-kerja" className="overflow-hidden bg-kabut">
      <div className="wadah py-[clamp(72px,10vw,130px)]">
        <h2 data-sapu className="judul max-w-[760px] text-[clamp(34px,5vw,66px)] leading-[1.02]">
          Empat langkah, tanpa kejutan di akhir
        </h2>
        <ol data-langkah-daftar className="relative mt-12 grid gap-y-12 lg:mt-16 lg:grid-cols-4 lg:gap-x-8">
          <li aria-hidden="true" className="absolute top-0 bottom-0 left-[17px] w-2 rounded-full bg-langit lg:right-[-50vw] lg:bottom-auto lg:left-0 lg:top-[calc(clamp(150px,17vw,240px)+17px)] lg:h-2 lg:w-auto" />
          <li data-kabel-jalan aria-hidden="true" className="absolute top-0 bottom-0 left-[17px] w-2 rounded-full bg-kabel lg:right-[-50vw] lg:bottom-auto lg:left-0 lg:top-[calc(clamp(150px,17vw,240px)+17px)] lg:h-2 lg:w-auto" />
          {LANGKAH.map((x, i) => (
            <li key={x.judul} className="relative pl-16 lg:pl-0">
              <img data-benda src={gambar(x.gambar)} alt="" width="560" height="560" loading="lazy" className="w-[150px] max-lg:float-right max-sm:w-[104px] lg:h-[clamp(150px,17vw,240px)] lg:w-auto" />
              <span data-simpul aria-hidden="true" className="judul absolute top-0 left-0 grid size-[42px] place-items-center rounded-full bg-tinta text-lg text-white lg:static">
                {i + 1}
              </span>
              <h3 className="judul text-[clamp(26px,2.6vw,34px)] leading-tight lg:mt-6">{x.judul}</h3>
              <p className="mt-2 max-w-[420px]">{x.teks}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
