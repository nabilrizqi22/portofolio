/** Gambar kedai: nama, jam mulai muncul, jam tampil penuh */
export const SUASANA = [
  ['pagi', 0, 0],
  ['siang', 7.5, 10.5],
  ['sore', 14.5, 17],
  ['malam', 17.75, 19.25],
]

/** Warna langit: jam, atas, bawah */
const LANGIT = [
  [6, '#FFB59E', '#FFE6BC'],
  [7.5, '#FFDCC8', '#FFF1D2'],
  [9.5, '#BFE6F5', '#FFF6E0'],
  [13, '#83CDF0', '#DDF3FA'],
  [15.5, '#A5D8EE', '#FFEBC6'],
  [16.5, '#FFD3B0', '#FFE09A'],
  [17.5, '#FA9474', '#FFCB7D'],
  [18.5, '#7A4E9E', '#F48F7C'],
  [20, '#241F52', '#4B3F86'],
  [22, '#15132F', '#2D2859'],
]

const jepit = (n) => Math.min(1, Math.max(0, n))

/** Mencampur dua warna. p = 0 memakai warna pertama, p = 1 warna kedua. */
export const campur = (a, b, p) =>
  `rgb(${[1, 3, 5].map((i) => {
    const [x, y] = [a, b].map((c) => parseInt(c.slice(i, i + 2), 16))
    return Math.round(x + (y - x) * p)
  })})`

/** Warna langit, seberapa malam, dan seberapa teduh latar di belakang judul (0 sampai 1) pada jam tertentu. */
export function suasana(jam) {
  const i = Math.max(1, LANGIT.findIndex(([j]) => j >= jam))
  const [[j0, atas0, bawah0], [j1, atas1, bawah1]] = [LANGIT[i - 1], LANGIT[i]]
  const p = (jam - j0) / (j1 - j0)
  return { atas: campur(atas0, atas1, p), bawah: campur(bawah0, bawah1, p), malam: jepit((jam - 17.25) / 1.75), teduh: jepit((jam - 17.4) / 0.6) }
}
