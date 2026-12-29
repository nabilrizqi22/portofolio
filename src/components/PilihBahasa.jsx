import useBahasa from '../hooks/useBahasa.js'

export default function PilihBahasa({ gelap = false, className = '' }) {
  const { bahasa, setBahasa } = useBahasa()
  const aktif = gelap ? 'bg-lime text-ink' : 'bg-ink text-lime'
  const pasif = gelap ? 'text-snow' : 'text-ink'
  return (
    <div role="group" aria-label="Language" className={`flex gap-[3px] rounded-full border p-[3px] ${gelap ? 'border-pine' : 'border-[#C9D6D0]'} ${className}`}>
      {['id', 'en'].map((kode) => (
        <button
          key={kode}
          type="button"
          aria-pressed={bahasa === kode}
          onClick={() => setBahasa(kode)}
          className={`min-w-10 rounded-full px-[11px] text-sm font-semibold min-[381px]:min-w-11 min-[381px]:px-3.5 ${gelap ? 'min-h-10' : 'min-h-[34px]'} ${bahasa === kode ? aktif : pasif}`}
        >
          {kode.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
