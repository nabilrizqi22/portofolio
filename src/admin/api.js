/**
 * Penghubung ke server. Di localhost dilayani server/dev-api.js,
 * di hosting oleh public/api/index.php. Keduanya punya jawaban yang sama.
 */
const ALAMAT = '../api/index.php?a='

export class GalatApi extends Error {
  constructor(pesan, kode) {
    super(pesan)
    this.kode = kode
  }
}

async function minta(aksi, opsi = {}) {
  let jawaban
  try {
    jawaban = await fetch(ALAMAT + aksi, { credentials: 'same-origin', cache: 'no-store', ...opsi })
  } catch {
    throw new GalatApi('Server tidak bisa dihubungi. Periksa koneksi, lalu coba lagi.', 0)
  }
  const data = await jawaban.json().catch(() => null)
  if (!data) throw new GalatApi('Server tidak menjawab dengan benar. Pastikan PHP aktif di hosting.', jawaban.status)
  if (!jawaban.ok) throw new GalatApi(data.pesan, jawaban.status)
  return data
}

export const status = () => minta('status')
export const ambilKonten = () => minta('konten')

// Token diambil tepat sebelum setiap perubahan, jadi tidak pernah kedaluwarsa
async function kirim(aksi, body, header = {}) {
  const { token } = await status()
  return minta(aksi, { method: 'POST', headers: { 'X-Token': token, ...header }, body })
}

const kirimJson = (aksi, data = {}) => kirim(aksi, JSON.stringify(data), { 'Content-Type': 'application/json' })

export const buatAkun = (isian) => kirimJson('setup', isian)
export const masuk = (isian) => kirimJson('masuk', isian)
export const keluar = () => kirimJson('keluar')
export const gantiSandi = (isian) => kirimJson('sandi', isian)
export const simpanKonten = (versi, konten) => kirimJson('simpan', { versi, konten })

export function unggah(file, untuk) {
  const data = new FormData()
  data.append('untuk', untuk)
  data.append('file', file)
  return kirim('unggah', data)
}
