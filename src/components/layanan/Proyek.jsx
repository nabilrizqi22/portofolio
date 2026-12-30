import useBahasa from '../../hooks/useBahasa.js'

const PIHAK = [
  { nama: { id: 'Pengguna', en: 'Users' }, x: 106, y: 116, warna: '#ffd66b', jalur: 'M106 116C130 220 210 236 300 236' },
  { nama: { id: 'Developer', en: 'Developers' }, x: 300, y: 84, warna: '#9fd0ff', jalur: 'M300 84V236' },
  { nama: { id: 'Vendor', en: 'Vendors' }, x: 494, y: 116, warna: '#4ee0be', jalur: 'M494 116C470 220 390 236 300 236' },
]
const TUGAS = [{ id: 'Change request', en: 'Change request' }, { id: 'Integrasi sistem', en: 'System integration' }, { id: 'UAT', en: 'UAT' }]

/** Tiga pihak terhubung lewat satu orang, lalu tugasnya selesai satu per satu. */
export default function Proyek() {
  const { t } = useBahasa()
  return (
    <>
      {PIHAK.map((x) => (
        <g key={x.x}>
          <path data-jalur pathLength="1" d={x.jalur} fill="none" stroke="#0b2019" strokeWidth="5" strokeLinecap="round" />
          <circle data-pesan r="9" fill="#fff" stroke="#0b2019" strokeWidth="4" className="motion-reduce:hidden">
            <animateMotion dur="2.6s" begin={`${x.x / 200}s`} repeatCount="indefinite" path={x.jalur} keyPoints="0;1;1;0" keyTimes="0;.45;.55;1" calcMode="linear" />
          </circle>
        </g>
      ))}
      {PIHAK.map((x) => (
        <g key={x.x} data-pihak>
          <circle cx={x.x} cy={x.y} r="50" fill={x.warna} stroke="#fff" strokeWidth="7" />
          <circle cx={x.x} cy={x.y - 13} r="14" fill="#0b2019" />
          <path d={`M${x.x - 26} ${x.y + 29}a26 26 0 0 1 52 0z`} fill="#0b2019" />
          <rect x={x.x - 58} y={x.y + 40} width="116" height="34" rx="17" fill="#fff" />
          <text x={x.x} y={x.y + 63} textAnchor="middle" fontSize="17">
            {t(x.nama)}
          </text>
        </g>
      ))}
      <g data-tengah>
        <circle cx="300" cy="256" r="46" fill="#0b2019" />
        <text x="300" y="271" textAnchor="middle" fontSize="42" fontWeight="800" fill="#d2f55a" className="font-display">
          N
        </text>
      </g>
      {TUGAS.map((x, i) => (
        <g key={i} data-tugas>
          <rect x="84" y={334 + i * 74} width="432" height="62" rx="18" fill="#fff" />
          <text x="108" y={371 + i * 74} fontSize="18.5">
            {t(x)}
          </text>
          <rect x="290" y={360 + i * 74} width="156" height="10" rx="5" fill="#dcf1e9" />
          <rect data-maju x="290" y={360 + i * 74} width="156" height="10" rx="5" fill="#0f7b66" />
          <g data-beres>
            <circle cx="482" cy={365 + i * 74} r="17" fill="#d2f55a" />
            <path d={`M474 ${365 + i * 74}l6 6 11-12`} fill="none" stroke="#0b2019" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      ))}
    </>
  )
}
