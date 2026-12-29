/** Daftar alat yang berjalan. Diulang dua kali supaya gerakannya menyambung. */
export default function Ticker({ alat }) {
  return (
    <div aria-hidden="true" className="overflow-hidden bg-ink py-4 text-[#E9F2EE] print:hidden">
      <div className="flex w-max animate-jalan hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[...alat, ...alat].map((nama, i) => (
          <span key={i} className="inline-flex items-center gap-6 pr-6 font-mono text-sm whitespace-nowrap">
            {nama}
            <b className="font-medium text-lime">/</b>
          </span>
        ))}
      </div>
    </div>
  )
}
