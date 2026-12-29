import useBahasa from '../hooks/useBahasa.js'
import { ada, nomor } from '../utils/teks.js'
import { tautanAman } from '../utils/tautan.js'
import DaftarPil from './DaftarPil.jsx'
import Galeri from './Galeri.jsx'
import JudulBagian from './JudulBagian.jsx'
import Muncul from './Muncul.jsx'
import Tombol from './Tombol.jsx'
import VideoProyek from './VideoProyek.jsx'

/** "BRD · Mockup · UAT" menjadi daftar */
const pecah = (teks) => teks.split('·').map((x) => x.trim()).filter(Boolean)

function Rincian({ label, isi, daftar }) {
  const { t } = useBahasa()
  if (!ada(isi)) return null
  return (
    <>
      <h4 className="mt-6 text-[12.5px] leading-normal font-semibold tracking-[.06em] text-muted uppercase">{t(label)}</h4>
      {daftar ? (
        <DaftarPil isi={pecah(t(isi))} className="mt-2.5 gap-2" gayaPil="rounded-2xl bg-mint px-3 py-1 text-sm leading-normal text-body" />
      ) : (
        <p className="rata mt-1.5 text-body">{t(isi)}</p>
      )}
    </>
  )
}

function KartuProyek({ data, urutan }) {
  const { t } = useBahasa()
  const judul = t(data.judul)
  const gambar = data.gambar.filter((g) => g.file)
  return (
    <Muncul
      as="article"
      className="group grid break-inside-avoid gap-5 border-t border-line py-9 md:-mx-7 md:grid-cols-[minmax(260px,360px)_1fr] md:gap-x-16 md:rounded-3xl md:px-7 md:py-11 md:hover:bg-white"
    >
      {/* Judul ikut menemani saat rincian di kanan digulir */}
      <div className="md:sticky md:top-28 md:self-start md:transition-[translate] md:duration-500 md:ease-halus md:group-hover:translate-x-1.5 motion-reduce:translate-none print:static">
        <div className="font-mono text-teal">{nomor(urutan)}</div>
        {data.peran && (
          <span style={{ backgroundColor: data.warna }} className="mt-2.5 inline-block rounded-full px-3.5 py-1 text-[13px] font-semibold">
            {data.peran}
          </span>
        )}
        <h3 className="mt-3.5 font-display text-[clamp(25px,5.4vw,29px)] leading-[1.12] font-bold tracking-[-.015em]">{judul}</h3>
      </div>
      <div className="min-w-0">
        <p className="rata text-[clamp(17px,1.6vw+11px,19px)] leading-normal font-medium">{t(data.ringkas)}</p>
        <Rincian label={{ id: 'Masalah', en: 'Problem' }} isi={data.masalah} />
        <Rincian label={{ id: 'Peran saya', en: 'My role' }} isi={data.tugas} />
        <Rincian label={{ id: 'Yang saya hasilkan', en: 'What I delivered' }} isi={data.dihasilkan} daftar />
        <Rincian label={{ id: 'Hasil', en: 'Results' }} isi={data.hasil} />
        {data.video && <VideoProyek src={data.video} sampul={data.sampul} keterangan={data.keterangan_video} judul={judul} />}
        {gambar.length > 0 && <Galeri gambar={gambar} judul={judul} />}
        {ada(data.status) && <span className="mt-[22px] inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-dashed border-[#6B8680] px-[18px] py-[7px] text-sm font-semibold text-body"><i aria-hidden="true" className="size-2 animate-pulse rounded-full bg-teal motion-reduce:animate-none" />{t(data.status)}</span>}
        {data.tautan && (
          <Tombol href={tautanAman(data.tautan)} luar className="mt-[22px]">
            {t({ id: 'Kunjungi halaman aplikasi', en: 'Visit the application page' })}
          </Tombol>
        )}
      </div>
    </Muncul>
  )
}

export default function Proyek({ data }) {
  const { t } = useBahasa()
  return (
    <section id="projects" className="py-section print:py-8">
      <div className="wadah">
        <JudulBagian>{t(data.judul)}</JudulBagian>
        <div className="mt-[clamp(28px,5vw,44px)]">
          {data.item
            .filter((x) => x.tampil !== false)
            .map((x, i) => (
              <KartuProyek key={i} data={x} urutan={i} />
            ))}
        </div>
      </div>
    </section>
  )
}
