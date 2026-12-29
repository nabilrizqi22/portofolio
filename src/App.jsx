import CaraKerja from './components/CaraKerja.jsx'
import Hero from './components/Hero.jsx'
import Kontak from './components/Kontak.jsx'
import Layanan from './components/Layanan.jsx'
import Navbar from './components/Navbar.jsx'
import PenyediaBahasa from './components/PenyediaBahasa.jsx'
import Proyek from './components/Proyek.jsx'
import Tentang from './components/Tentang.jsx'
import Ticker from './components/Ticker.jsx'
import Angka from './components/Angka.jsx'
import useKonten from './hooks/useKonten.js'

export default function App() {
  const { konten, galat } = useKonten()

  if (galat) return <p className="p-10 text-center">Konten belum bisa dimuat. Silakan muat ulang halaman.</p>
  if (!konten) return null

  return (
    <PenyediaBahasa>
      <Navbar umum={konten.umum} />
      <main id="top">
        <Hero data={konten.pembuka} />
        <Ticker alat={konten.cara_kerja.alat} />
        <Angka data={konten.angka} />
        <Tentang data={konten.tentang} />
        <Layanan data={konten.layanan} />
        <Proyek data={konten.proyek} />
        <CaraKerja data={konten.cara_kerja} />
        <Kontak data={konten.kontak} umum={konten.umum} layanan={konten.layanan.item} footer={konten.footer} />
      </main>
    </PenyediaBahasa>
  )
}
