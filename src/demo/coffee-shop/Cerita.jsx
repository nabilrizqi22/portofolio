import { Fragment } from 'react'
import { gambar } from './gambar.js'
import Gelas from './Gelas.jsx'
import Hias from './Hias.jsx'
import { ALASAN, MENU } from './isi.js'

const KALIMAT = ['Pagi dimulai dengan', '#tubruk', 'yang pahit. Siang lewat begitu saja. Sore datang bersama', '#aren', 'yang manis, dan malam kami tutup dengan', '#jahe', 'sambil bercerita.']

/** Kalimat yang menyala per kata saat halaman digulir, dikelilingi bahan-bahannya. */
export default function Cerita({ warna }) {
  return (
    <section id="cerita" style={{ backgroundColor: warna }} className="relative overflow-hidden">
      <div className="relative">
        <Hias nama="ceri" jauh={90} putar={-8} className="-top-2 -left-16 w-56 md:top-[4%] md:-left-8 md:w-[clamp(150px,19vw,400px)]" />
        <Hias nama="moka" jauh={-70} putar={10} jeda={-3} className="top-[3%] right-[-4%] w-32 md:top-[7%] md:right-[1%] md:w-[clamp(120px,16vw,310px)]" />
        <Hias nama="aren" jauh={-60} putar={-6} jeda={-1} className="-bottom-2 -left-8 w-44 md:bottom-[7%] md:left-[1%] md:w-[clamp(140px,17vw,340px)]" />
        <Hias nama="rempah" jauh={80} putar={14} jeda={-5} className="right-[-6%] bottom-0 w-44 md:right-[1%] md:bottom-[5%] md:w-[clamp(140px,17vw,330px)]" />
        <Hias nama="biji1" jauh={210} putar={160} jeda={-2} className="top-[46%] left-[7%] w-[clamp(52px,5vw,92px)] max-lg:hidden" />
        <Hias nama="biji2" jauh={-190} putar={-140} jeda={-4} className="top-[52%] right-[8%] w-[clamp(60px,6vw,110px)] max-lg:hidden" />
        <Hias nama="biji3" jauh={260} putar={200} className="top-[3%] left-[38%] w-14 blur-[2px]" />
        <Hias nama="biji1" jauh={-240} putar={150} jeda={-1} className="bottom-[2%] left-[56%] w-16 blur-[2px]" />
        <div className="wadah relative pt-[230px] pb-[210px] md:py-[clamp(120px,14vw,210px)]">
          <p data-cerita className="mx-auto max-w-[860px] text-center font-display text-[clamp(32px,5vw,68px)] leading-[1.22] 2xl:max-w-[1000px]">
            {KALIMAT.flatMap((bagian) =>
              bagian.startsWith('#') ? (
                <span key={bagian} data-sisipan className="mx-1 inline-flex h-[1.05em] w-[2em] items-center justify-center overflow-hidden rounded-full bg-tomat align-[-.16em]">
                  <Gelas menu={MENU.find((x) => x.id === bagian.slice(1))} className="size-[1em]" />
                </span>
              ) : (
                bagian.split(' ').map((kata, i) => (
                  <Fragment key={bagian + i}>
                    {' '}
                    <span data-kata>{kata}</span>{' '}
                  </Fragment>
                ))
              ),
            )}
          </p>
        </div>
      </div>

      {/* Foto meja yang membuka sampai selebar layar */}
      <div data-bentang className="relative h-[clamp(300px,56vw,88svh)] overflow-hidden">
        <img src={gambar('meja-kopi.webp')} alt="Tiga kemasan kopi Raos Kopi, moka pot, dan secangkir kopi di atas meja kayu" width="1920" height="1080" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="wadah grid gap-x-16 gap-y-10 py-[clamp(64px,8vw,112px)] lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 data-baris-judul className="font-display text-[clamp(36px,5.4vw,64px)] leading-[1.02]">
            Raos artinya enak
          </h2>
          <p data-muncul className="mt-5 max-w-[460px] text-lg">
            Kata itu kami pinjam dari bahasa Sunda, dan jadi ukuran untuk semua yang keluar dari dapur. Kalau belum raos, kami ulang dari awal.
          </p>
        </div>
        <dl className="grid content-start">
          {ALASAN.map(([judul, teks]) => (
            <div key={judul} data-muncul className="grid gap-x-8 gap-y-1 border-t-2 border-espreso/15 py-6 sm:grid-cols-[1fr_1.4fr]">
              <dt className="font-display text-2xl leading-tight">{judul}</dt>
              <dd>{teks}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
