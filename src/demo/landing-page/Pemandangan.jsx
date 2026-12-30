/** Laut, pulau karst, dan perahu. Semuanya digambar dengan kode, tanpa file foto. */

function acak(benih) {
  let s = benih
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

const halus = (titik) =>
  titik.reduce((d, [x, y], i) => {
    if (!i) return `M${x},${y}`
    const [a, b] = titik[i - 1]
    const m = (a + x) / 2
    return `${d}C${m},${b} ${m},${y} ${x},${y}`
  }, '')

/** Satu pulau: tebing kapur yang menggantung di garis air, dengan hutan di atasnya. */
function bentukPulau({ x, lebar, tinggi, benih, air }) {
  const r = acak(benih)
  const n = Math.max(5, Math.round(lebar / 34))
  const atas = Array.from({ length: n + 1 }, (_, i) => {
    const p = i / n
    const kubah = Math.sin(Math.PI * Math.min(1, Math.max(0, p * 0.94 + 0.03))) ** 0.55
    return [Math.round(x + p * lebar), Math.round(air - 14 - tinggi * kubah * (0.8 + r() * 0.28))]
  })
  const [[kiri], [kanan]] = [atas[0], atas[n]]
  const dasar = `C${kanan + 6},${air - 8} ${kanan - 12},${air - 6} ${kanan - 14},${air + 4}L${kiri + 14},${air + 4}C${kiri + 12},${air - 6} ${kiri - 6},${air - 8} ${kiri},${atas[0][1]}Z`
  const tepi = atas.map(([a, b]) => [a, Math.round(b + (air - b) * (0.3 + r() * 0.42))]).reverse()
  const hutan = `${halus(atas)}L${halus(tepi).slice(1)}Z`
  const retak = atas.slice(1, -1).map(([a, b]) => `M${a + 8},${Math.round(b + (air - b) * 0.5)}q${Math.round(r() * 10 - 5)},${Math.round((air - b) * 0.2)} ${Math.round(r() * 8 - 4)},${Math.round((air - b) * 0.4)}`)
  return { tebing: halus(atas) + dasar, hutan, retak: retak.join('') }
}

const AIR = 640
const JAUH = [
  { x: 700, lebar: 200, tinggi: 120, benih: 23 },
  { x: 1240, lebar: 260, tinggi: 150, benih: 37 },
].map((p) => bentukPulau({ ...p, air: AIR }))
const TENGAH = [
  { x: 800, lebar: 230, tinggi: 235, benih: 51 },
  { x: 1180, lebar: 150, tinggi: 190, benih: 78 },
].map((p) => bentukPulau({ ...p, air: AIR + 22 }))
const DEKAT = [
  { x: 965, lebar: 270, tinggi: 350, benih: 97 },
  { x: 1300, lebar: 260, tinggi: 270, benih: 131 },
  { x: -70, lebar: 210, tinggi: 120, benih: 151 },
].map((p) => bentukPulau({ ...p, air: AIR + 52 }))

const Pulau = ({ bentuk, tebing, hutan, retak }) =>
  bentuk.map((p, i) => (
    <g key={i}>
      <path d={p.tebing} fill={tebing} />
      {retak && <path d={p.retak} fill="none" stroke={retak} strokeWidth="5" strokeLinecap="round" />}
      <path d={p.hutan} fill={hutan} />
    </g>
  ))

const Ombak = ({ y, warna, geser }) => (
  <path
    d={`M-60,${y}${Array.from({ length: 13 }, () => 'q30,-13 60,0t60,0').join('')}V960H-60Z`}
    fill={warna}
    className="animate-alun"
    style={{ animationDelay: `${geser}s` }}
  />
)

export default function Pemandangan({ className }) {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" className={className}>
      <circle cx="985" cy="225" r="70" fill="#FFF6D8" />
      <g fill="#fff" opacity=".85">
        <path transform="translate(120 -40)" d="M640 210a26 26 0 0 1 50-10 34 34 0 0 1 62 8 22 22 0 0 1 4 44H650a21 21 0 0 1-10-42Z" />
        <path d="M1270 120a20 20 0 0 1 38-8 26 26 0 0 1 48 6 17 17 0 0 1 3 34h-82a16 16 0 0 1-7-32Z" />
      </g>
      <Pulau bentuk={JAUH} tebing="#A9DCE2" hutan="#7CC3C8" />
      <rect y={AIR - 4} width="1440" height="270" fill="#5FD6D6" />
      <Pulau bentuk={TENGAH} tebing="#DDE3D2" hutan="#3FA372" retak="#C0CBBC" />
      <Ombak y={AIR + 26} warna="#2EC4CC" geser={-3} />
      <Pulau bentuk={DEKAT} tebing="#F3EBD7" hutan="#17754A" retak="#D6CBB2" />
      <Ombak y={AIR + 60} warna="#19B7C4" geser={-6} />
      <g className="animate-ombang" style={{ transformOrigin: '790px 740px' }}>
        <path d="M784 560v156H700c10-62 40-118 84-156Z" fill="#fff" />
        <path d="M796 590c34 30 56 74 62 126h-62Z" fill="#FF5A1F" />
        <path d="M787 548h6v180h-6z" fill="#062B4F" />
        <path d="M672 724h246c-10 34-34 50-66 50H738c-32 0-56-16-66-50Z" fill="#C23A08" />
        <path d="M672 724h246l-4 12H676Z" fill="#FF5A1F" />
        <circle cx="850" cy="700" r="10" fill="#062B4F" />
        <path d="M838 724c0-12 5-16 12-16s12 4 12 16Z" fill="#FFD23F" />
      </g>
      <Ombak y={AIR + 116} warna="#0E93A5" geser={-1} />
      <Ombak y={AIR + 190} warna="#08778C" geser={-4} />
    </svg>
  )
}

const Ikan = ({ warna, sirip }) => (
  <>
    <path d="M4 20C18 2 46 2 62 20 46 38 18 38 4 20Z" fill={warna} />
    <path d="M10 20-8 6c2 10 2 18 0 28Z" fill={sirip} />
    <path d="M30 8c4 8 4 16 0 24" stroke="#fff" strokeWidth="5" fill="none" />
    <circle cx="50" cy="17" r="2.6" fill="#04203C" />
  </>
)

export const Kawanan = ({ jeda }) => (
  <svg viewBox="-12 0 240 120" aria-hidden="true" className="pointer-events-none absolute top-3 left-0 w-28 md:top-6 md:w-40 animate-renang" style={{ animationDelay: `${jeda}s` }}>
    {[[120, 10], [40, 40], [150, 70]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <Ikan warna={i === 1 ? '#FFD23F' : '#FF5A1F'} sirip={i === 1 ? '#FF8A3D' : '#C23A08'} />
      </g>
    ))}
  </svg>
)

const Karang = ({ x, warna, tinggi }) => (
  <g transform={`translate(${x} 160) scale(${tinggi})`} fill="none" stroke={warna} strokeWidth="13" strokeLinecap="round">
    <path d="M0 0V-96M0-30c-30 0-34-22-34-46M0-46c30 0 34-18 34-52M-34-52c-14 0-18-8-18-20M34-70c14 0 16-8 16-18" />
  </g>
)

export const DasarLaut = ({ className }) => (
  <svg viewBox="0 0 1440 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={className}>
    <Karang x={130} warna="#C23A08" tinggi={1.15} />
    <Karang x={250} warna="#0E93A5" tinggi={0.8} />
    <Karang x={1190} warna="#0E93A5" tinggi={1.1} />
    <Karang x={1310} warna="#FF5A1F" tinggi={0.85} />
    <path d="M0 130c180-34 330 10 520 6s260-34 460-20 300 26 460 4v50H0Z" fill="#0B3A63" />
    {/* Kima, kerang raksasa */}
    <g transform="translate(690 76)">
      <path d="M0 40c6-34 20-20 28-34 8 12 20 12 28 0 8 12 20 12 28 0 8 14 22 0 28 34-20 30-92 30-112 0Z" fill="#7CC3C8" />
      <path d="M0 40c14-10 20 6 34-4 10 10 34 10 44 0 14 10 20-6 34 4-20 40-92 40-112 0Z" fill="#E6F8F9" />
    </g>
  </svg>
)
