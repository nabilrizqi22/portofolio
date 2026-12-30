import useBahasa from '../../hooks/useBahasa.js'

const ISIAN = [
  { id: 'Rina, bagian gudang', en: 'Rina, warehouse' },
  { id: 'Senin, 09.00', en: 'Monday, 09:00' },
  { id: 'Permintaan barang', en: 'Item request' },
]

/** Bagian-bagian aplikasi terpasang satu per satu, lalu formulirnya dipakai. */
export default function Aplikasi() {
  const { t } = useBahasa()
  return (
    <>
      <path data-kabel pathLength="1" d="M136 490V440" fill="none" stroke="#0b2019" strokeWidth="6" />
      <g data-basis>
        <path d="M84 486v52c0 12 23 21 52 21s52-9 52-21v-52z" fill="#0f7b66" />
        <path d="M84 512c0 12 23 21 52 21s52-9 52-21" fill="none" stroke="#fff" strokeWidth="4" opacity=".55" />
        <ellipse cx="136" cy="486" rx="52" ry="20" fill="#4ee0be" />
      </g>
      <text data-basis x="206" y="528" fontSize="18">
        {t({ id: 'Data tersimpan', en: 'Data saved' })}
      </text>
      <g data-jendela>
        <rect x="42" y="72" width="500" height="370" rx="24" fill="#0b2019" opacity=".14" transform="translate(10 12)" />
        <rect x="42" y="72" width="500" height="370" rx="24" fill="#fff" />
        <path d="M42 122V96a24 24 0 0 1 24-24h452a24 24 0 0 1 24 24v26z" fill="#0b2019" />
        {['#ffc6be', '#ffd66b', '#4ee0be'].map((x, i) => (
          <circle key={x} cx={72 + i * 24} cy="97" r="7.5" fill={x} />
        ))}
      </g>
      <g data-potong="kiri">
        <path d="M42 122h112v320H66a24 24 0 0 1-24-24z" fill="#dcf1e9" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="62" y={148 + i * 42} width={i === 1 ? 74 : 62 - i * 5} height="24" rx="8" fill={i === 1 ? '#0f7b66' : '#fff'} />
        ))}
      </g>
      <text data-potong="atas" x="184" y="168" fontSize="25" fontWeight="800" className="font-display">
        {t({ id: 'Pengajuan baru', en: 'New request' })}
      </text>
      {ISIAN.map((x, i) => (
        <g key={i} data-potong="kanan">
          <rect x="184" y={190 + i * 58} width="326" height="46" rx="13" fill="#fff" stroke="#cbd6d1" strokeWidth="2.5" />
          <text data-ketik x="202" y={219 + i * 58} fontSize="17.5">
            {t(x)}
          </text>
        </g>
      ))}
      <g data-tombol>
        <rect x="184" y="372" width="150" height="50" rx="25" fill="#0b2019" />
        <text x="259" y="403" textAnchor="middle" fontSize="18" fill="#d2f55a">
          {t({ id: 'Kirim', en: 'Send' })}
        </text>
      </g>
      <g data-ponsel>
        <rect x="396" y="286" width="160" height="276" rx="28" fill="#0b2019" />
        <rect x="406" y="296" width="140" height="256" rx="19" fill="#f2f2ef" />
        <text x="422" y="334" fontSize="16.5">
          {t({ id: 'Persetujuan', en: 'Approvals' })}
        </text>
        <rect x="418" y="350" width="116" height="66" rx="13" fill="#fff" />
        <rect x="430" y="364" width="76" height="9" rx="4.5" fill="#0b2019" />
        <rect x="430" y="382" width="54" height="8" rx="4" fill="#cbd6d1" />
        <rect x="418" y="428" width="116" height="50" rx="13" fill="#fff" opacity=".7" />
        <g data-status>
          <rect x="418" y="492" width="116" height="42" rx="21" fill="#4ee0be" />
          <text x="476" y="519" textAnchor="middle" fontSize="16.5">
            {t({ id: 'Disetujui', en: 'Approved' })}
          </text>
        </g>
      </g>
      <path data-kursor d="M296 398v36l10-9 7 16 8-4-7-15h13z" fill="#fff" stroke="#0b2019" strokeWidth="4" strokeLinejoin="round" />
    </>
  )
}
