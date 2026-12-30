import useBahasa from '../../hooks/useBahasa.js'

const BATANG = [74, 112, 92, 146, 124, 172, 158]
const KARTU = [
  [{ id: 'Produksi', en: 'Output' }, '1284', ''],
  [{ id: 'Target', en: 'Target' }, '87', '%'],
  [{ id: 'Kendala', en: 'Issues' }, '3', ''],
]
const X = (i) => 92 + i * 40

/** Angka menghitung naik, batang tumbuh, lalu kursor membaca salah satu data. */
export default function Dashboard() {
  const { t } = useBahasa()
  return (
    <g data-papan>
      <rect x="44" y="74" width="512" height="452" rx="28" fill="#0b2019" opacity=".12" transform="translate(12 14)" />
      <rect x="44" y="74" width="512" height="452" rx="28" fill="#fff" />
      {KARTU.map(([nama, nilai, akhir], i) => (
        <g key={i} data-kartu>
          <rect x={72 + i * 156} y="102" width="144" height="98" rx="18" fill={i === 1 ? '#0b2019' : '#dcf1e9'} />
          <text x={90 + i * 156} y="132" fontSize="16" fill={i === 1 ? '#b9cbc4' : '#35504a'}>
            {t(nama)}
          </text>
          <text data-nilai={nilai} data-akhir={akhir} x={90 + i * 156} y="178" fontSize="37" fontWeight="800" fill={i === 1 ? '#d2f55a' : '#0b2019'} className="font-display">
            {Number(nilai).toLocaleString('id-ID')}
            {akhir}
          </text>
        </g>
      ))}
      {[250, 320, 390].map((y) => (
        <path key={y} d={`M80 ${y}H372`} stroke="#cbd6d1" strokeWidth="2" strokeDasharray="4 7" />
      ))}
      <path d="M80 462H372" stroke="#0b2019" strokeWidth="3" strokeLinecap="round" />
      {BATANG.map((h, i) => (
        <rect key={i} data-batang={i} x={X(i)} y={460 - h} width="26" height={h} rx="7" fill={i === 5 ? '#0f7b66' : '#9fd0ff'} />
      ))}
      <path data-tren pathLength="1" d={`M${BATANG.map((h, i) => `${X(i) + 13} ${436 - h}`).join('L')}`} fill="none" stroke="#0b2019" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <g fill="none" strokeWidth="26" transform="rotate(-90 462 338)">
        <circle cx="462" cy="338" r="54" stroke="#dcf1e9" />
        <circle data-donat pathLength="100" cx="462" cy="338" r="54" stroke="#ffd66b" strokeDasharray="72 100" />
      </g>
      <text x="462" y="346" textAnchor="middle" fontSize="24" fontWeight="800" className="font-display">
        72%
      </text>
      {[
        ['#ffd66b', { id: 'Selesai', en: 'Done' }],
        ['#dcf1e9', { id: 'Berjalan', en: 'Ongoing' }],
      ].map(([warna, nama], i) => (
        <g key={warna}>
          <circle cx="416" cy={438 + i * 28} r="7" fill={warna} />
          <text x="432" y={444 + i * 28} fontSize="16">
            {t(nama)}
          </text>
        </g>
      ))}
      <g data-info>
        <rect x="212" y="206" width="168" height="54" rx="14" fill="#0b2019" />
        <path d="M296 270l-11-12h22z" fill="#0b2019" />
        <text x="296" y="239" textAnchor="middle" fontSize="17" fill="#fff">
          {t({ id: 'Sabtu, 172 unit', en: 'Saturday, 172 units' })}
        </text>
      </g>
      <path data-kursor d="M308 330v34l9-8 7 15 8-4-7-14h12z" fill="#0b2019" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
    </g>
  )
}
