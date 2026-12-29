import FormAkun from './FormAkun.jsx'

const ISI = {
  setup: { judul: 'Buat akun', ket: 'Hanya pemilik situs yang bisa membuat akun, dengan kode setup.' },
  login: { judul: 'Masuk', ket: 'Halaman kelola konten portofolio.' },
}

export default function HalamanAkun({ jenis, info, onSelesai }) {
  const { judul, ket } = ISI[jenis]
  return (
    <div className="grid min-h-screen place-items-center bg-ink p-6 text-base leading-normal">
      <main className="w-full max-w-[420px] rounded-[28px] bg-paper p-9">
        <h1 className="judul text-[38px] leading-[1.05]">{judul}</h1>
        <p className="mt-1.5 mb-[22px] text-muted">{ket}</p>
        {jenis === 'setup' && (
          <p className="mb-2 text-sm text-muted">
            Di localhost, kodenya muncul di terminal. Di hosting, buka file <code className="wrap-anywhere">api/data/kode-setup.php</code> lewat File Manager.
          </p>
        )}
        {info && (
          <p role="status" className="rounded-[14px] bg-lime px-4 py-3 font-medium">
            {info}
          </p>
        )}
        <FormAkun key={jenis} jenis={jenis} onSelesai={onSelesai} />
      </main>
    </div>
  )
}
