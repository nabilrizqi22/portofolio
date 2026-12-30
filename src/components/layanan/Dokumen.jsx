import useBahasa from '../../hooks/useBahasa.js'

const BARIS = [
  { keluhan: { id: 'Stoknya beda terus', en: 'Stock never matches' }, butuh: { id: 'Stok tercatat otomatis', en: 'Automatic stock records' }, dari: [28, 66, -7] },
  { keluhan: { id: 'Approval-nya lama', en: 'Approval takes ages' }, butuh: { id: 'Persetujuan dua tingkat', en: 'Two-step approval' }, dari: [330, 128, 6] },
  { keluhan: { id: 'Laporan masih manual', en: 'Reports are manual' }, butuh: { id: 'Laporan harian', en: 'Daily report' }, dari: [52, 330, 5] },
  { keluhan: { id: 'Siapa yang ubah?', en: 'Who changed this?' }, butuh: { id: 'Riwayat perubahan', en: 'Change history' }, dari: [318, 420, -6] },
]

/** Keluhan pengguna berubah menjadi daftar kebutuhan yang disetujui. */
export default function Dokumen() {
  const { t } = useBahasa()
  return (
    <>
      <g data-kertas>
        <rect x="128" y="66" width="344" height="476" rx="26" fill="#0b2019" opacity=".12" transform="translate(12 14)" />
        <rect x="128" y="66" width="344" height="476" rx="26" fill="#fff" />
        <text x="164" y="122" fontSize="26" fontWeight="800" className="font-display">
          {t({ id: 'Dokumen kebutuhan', en: 'Requirements' })}
        </text>
        <rect data-garis-judul x="164" y="142" width="272" height="5" rx="2.5" fill="#0f7b66" />
        {BARIS.map((x, i) => (
          <g key={i} transform={`translate(164 ${178 + i * 66})`}>
            <rect width="34" height="34" rx="10" fill="#dcf1e9" />
            <path data-centang pathLength="1" d="M9 18l6 6 11-13" fill="none" stroke="#0f7b66" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <g data-butuh>
              <text x="48" y="23" fontSize="17.5">
                {t(x.butuh)}
              </text>
            </g>
          </g>
        ))}
        <g data-cap transform="rotate(-9 372 484)">
          <rect x="270" y="456" width="196" height="58" rx="14" fill="#fff" stroke="#0f7b66" strokeWidth="5" />
          <text x="368" y="494" textAnchor="middle" fontSize="25" fontWeight="800" fill="#0f7b66" className="font-display">
            {t({ id: 'Disetujui', en: 'Approved' })}
          </text>
        </g>
      </g>
      {[
        ['BRD', 66, 200, -8],
        ['SRS', 528, 118, 7],
        ['User story', 82, 452, 6],
        ['UAT', 536, 356, -6],
      ].map(([nama, x, y, r]) => (
        <g key={nama} data-label transform={`translate(${x} ${y}) rotate(${r})`}>
          <rect x={-nama.length * 6.2 - 16} y="-21" width={nama.length * 12.4 + 32} height="42" rx="21" fill="#0b2019" />
          <text textAnchor="middle" y="6" fontSize="17" fill="#d2f55a">
            {nama}
          </text>
        </g>
      ))}
      {BARIS.map((x, i) => (
        <g key={i} data-keluhan data-x={164 - x.dari[0]} data-y={178 + i * 66 - x.dari[1]} opacity="0">
          <g transform={`translate(${x.dari[0]} ${x.dari[1]}) rotate(${x.dari[2]})`}>
            <path d="M24 0H222a24 24 0 0 1 24 24v26a24 24 0 0 1-24 24H64L34 98V74H24A24 24 0 0 1 0 50V24A24 24 0 0 1 24 0Z" fill="#0b2019" />
            <text x="123" y="44" textAnchor="middle" fontSize="19" fill="#fff">
              {t(x.keluhan)}
            </text>
          </g>
        </g>
      ))}
    </>
  )
}
