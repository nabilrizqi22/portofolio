/** Teks dua bahasa: { id, en }. Bahasa yang kosong memakai bahasa satunya. */
export const ada = (teks) => Boolean(typeof teks === 'string' ? teks : teks?.id || teks?.en)

export function pilihBahasa(teks, bahasa) {
  if (typeof teks === 'string') return teks
  return teks?.[bahasa] || teks?.id || teks?.en || ''
}

export const nomor = (i) => String(i + 1).padStart(2, '0')

/** "BRD · Mockup · UAT" menjadi daftar */
export const pecah = (teks) => teks.split('·').map((x) => x.trim()).filter(Boolean)
