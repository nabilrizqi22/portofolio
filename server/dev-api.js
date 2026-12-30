/**
 * Pengganti public/api/index.php saat `npm run dev`, supaya login dan simpan konten
 * bisa dipakai di localhost tanpa memasang PHP. Tidak ikut ke hasil build.
 */
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { promisify } from 'node:util'

const BATAS_COBA = 5
const JEDA_KUNCI = 15 * 60_000
const DIAM_MAKS = 30 * 60_000
const SESI_MAKS = 8 * 3_600_000
const COOKIE = 'kelola_dev'
const BAGIAN = ['umum', 'pembuka', 'angka', 'tentang', 'layanan', 'pilihan', 'proyek', 'cara_kerja', 'kontak', 'footer']

class Tolak extends Error {
  constructor(kode, pesan) {
    super(pesan)
    this.kode = kode
  }
}

const acak = (n) => randomBytes(n).toString('hex')
const sidik = (isi) => createHash('sha256').update(isi).digest()
const versiDari = (isi) => sidik(isi).toString('hex')
const sama = (a, b) => timingSafeEqual(sidik(String(a)), sidik(String(b)))
const campur = (sandi, garam) => promisify(scrypt)(sandi, garam, 64, { N: 65536, r: 8, p: 1, maxmem: 128 * 1024 * 1024 })

function periksaSandiBaru({ sandi, ulang }, nama) {
  if (sandi !== ulang) throw new Tolak(400, 'Kedua kata sandi tidak sama.')
  if (sandi.length < 12) throw new Tolak(400, 'Kata sandi minimal 12 karakter.')
  if (sandi.length > 200) throw new Tolak(400, 'Kata sandi maksimal 200 karakter.')
  if (new Set(sandi).size < 6 || sandi.toLowerCase().includes(nama.toLowerCase())) throw new Tolak(400, 'Kata sandi terlalu mudah ditebak. Pakai gabungan beberapa kata yang tidak berhubungan.')
}

/** Jenis file dilihat dari isinya, bukan dari namanya. */
function jenisFile(b) {
  const teks = (dari, sampai) => b.toString('latin1', dari, sampai)
  if (teks(0, 8) === '\x89PNG\r\n\x1a\n') return { ext: 'png', mb: 5, folder: 'gambar' }
  if (teks(0, 3) === '\xff\xd8\xff') return { ext: 'jpg', mb: 5, folder: 'gambar' }
  if (teks(0, 4) === 'RIFF' && teks(8, 12) === 'WEBP') return { ext: 'webp', mb: 5, folder: 'gambar' }
  if (teks(4, 8) === 'ftyp') return { ext: 'mp4', mb: 20, folder: 'video' }
  if (teks(0, 4) === '\x1a\x45\xdf\xa3') return { ext: 'webm', mb: 20, folder: 'video' }
  if (teks(0, 5) === '%PDF-') return { ext: 'pdf', mb: 10, folder: 'dokumen' }
  throw new Tolak(415, 'Jenis file tidak diizinkan. Pakai PNG, JPG, WebP, MP4, WebM, atau PDF.')
}

async function bacaBody(req, maks) {
  const potongan = []
  let ukuran = 0
  for await (const p of req) {
    ukuran += p.length
    if (ukuran > maks) throw new Tolak(413, 'Ukuran kiriman terlalu besar.')
    potongan.push(p)
  }
  return Buffer.concat(potongan)
}

async function bacaJson(req, maks) {
  try {
    const d = JSON.parse(await bacaBody(req, maks))
    if (d && typeof d === 'object') return d
  } catch (x) {
    if (x instanceof Tolak) throw x
  }
  throw new Tolak(400, 'Isi tidak valid.')
}

async function tulisAman(file, isi) {
  await mkdir(path.dirname(file), { recursive: true })
  const sementara = `${file}.${acak(6)}.tmp`
  try {
    await writeFile(sementara, isi)
    await gantiFile(sementara, file, isi)
  } finally {
    await rm(sementara, { force: true })
  }
}

/** Windows menolak rename selama file tujuan masih dibuka program lain (server dev, antivirus, editor). */
async function gantiFile(sementara, file, isi) {
  for (let i = 0; i < 5; i++) {
    try {
      return await rename(sementara, file)
    } catch (x) {
      if (!['EPERM', 'EACCES', 'EBUSY'].includes(x.code)) throw x
      await new Promise((lanjut) => setTimeout(lanjut, 60))
    }
  }
  await writeFile(file, isi)
}

function buatApi({ root, publicDir, logger }) {
  const FILE_KONTEN = path.join(publicDir, 'data/konten.json')
  const DATA = path.join(root, '.data')
  const FILE_AKUN = path.join(DATA, 'akun.json')
  const FILE_KODE = path.join(DATA, 'kode-setup.txt')
  const sesi = new Map()
  let kodeTercetak = false
  let gagal = { jumlah: 0, sampai: 0 }

  const bacaAkun = async () => (existsSync(FILE_AKUN) ? JSON.parse(await readFile(FILE_AKUN, 'utf8')) : null)

  function ambilSesi(req, res, akun) {
    const id = /(?:^|;\s*)kelola_dev=([a-f0-9]{64})/.exec(req.headers.cookie ?? '')?.[1]
    let s = sesi.get(id)
    if (!s) s = sesiBaru(res)
    const kini = Date.now()
    s.masuk = Boolean(akun && s.v === akun.v && kini - s.akhir < DIAM_MAKS && kini - s.mulai < SESI_MAKS)
    if (s.masuk) s.akhir = kini
    return s
  }
  function sesiBaru(res, v, lama) {
    if (lama) sesi.delete(lama.id)
    const kini = Date.now()
    for (const [id, x] of sesi) if (kini - x.mulai > SESI_MAKS) sesi.delete(id)
    const s = { id: acak(32), token: acak(32), v, mulai: kini, akhir: kini }
    sesi.set(s.id, s)
    res.setHeader('Set-Cookie', `${COOKIE}=${s.id}; Path=/api/; HttpOnly; SameSite=Strict`)
    return s
  }

  // Dihitung sebelum sandi diperiksa, supaya percobaan serentak tetap terhitung
  function hitungCoba() {
    const kini = Date.now()
    if (gagal.sampai < kini) gagal = { jumlah: 0, sampai: 0 }
    if (gagal.jumlah >= BATAS_COBA) throw new Tolak(429, `Terlalu banyak percobaan. Coba lagi dalam ${Math.ceil((gagal.sampai - kini) / 60_000)} menit.`)
    gagal = { jumlah: gagal.jumlah + 1, sampai: kini + JEDA_KUNCI }
  }
  const lupakanCoba = () => {
    gagal = { jumlah: 0, sampai: 0 }
  }

  async function kodeSetup() {
    if (!existsSync(FILE_KODE)) await tulisAman(FILE_KODE, acak(8).match(/.{4}/g).join('-'))
    return (await readFile(FILE_KODE, 'utf8')).trim()
  }

  async function simpanAkun(nama, sandi) {
    const garam = acak(16)
    const akun = { nama, garam, hash: (await campur(sandi, garam)).toString('hex'), v: acak(16) }
    await tulisAman(FILE_AKUN, JSON.stringify(akun))
    return akun
  }
  const sandiCocok = async (akun, sandi) => sama((await campur(sandi, akun.garam)).toString('hex'), akun.hash)

  const aksiGet = {
    async status({ akun, s }) {
      if (!akun && !kodeTercetak) {
        kodeTercetak = true
        logger.info(`\n  Kode setup untuk membuat akun admin: ${await kodeSetup()}\n`)
      }
      return { mode: !akun ? 'setup' : s.masuk ? 'masuk' : 'login', token: s.token }
    },
    async konten() {
      const isi = await readFile(FILE_KONTEN)
      return { versi: versiDari(isi), konten: JSON.parse(isi) }
    },
  }

  const isian = (d, kunci) => (typeof d[kunci] === 'string' ? d[kunci] : '')
  const aksiPost = {
    async setup({ req, akun }) {
      if (akun) throw new Tolak(409, 'Akun sudah ada. Silakan masuk.')
      const d = await bacaJson(req, 10_000)
      const nama = isian(d, 'nama').trim()
      hitungCoba()
      if (!sama(isian(d, 'kode').trim().toLowerCase(), await kodeSetup())) throw new Tolak(403, 'Kode setup salah. Lihat kodenya di terminal.')
      if (!/^[A-Za-z0-9._-]{3,40}$/.test(nama)) throw new Tolak(400, 'Nama pengguna 3 sampai 40 karakter: huruf, angka, titik, garis bawah, atau tanda hubung.')
      periksaSandiBaru({ sandi: isian(d, 'sandi'), ulang: isian(d, 'ulang') }, nama)
      await simpanAkun(nama, isian(d, 'sandi'))
      await rm(FILE_KODE, { force: true })
      lupakanCoba()
      return {}
    },
    async masuk({ req, res, akun, s }) {
      if (!akun) throw new Tolak(409, 'Akun belum dibuat. Muat ulang halaman.')
      const d = await bacaJson(req, 10_000)
      hitungCoba()
      const cocok = await sandiCocok(akun, isian(d, 'sandi'))
      if (!sama(isian(d, 'nama').trim().toLowerCase(), akun.nama.toLowerCase()) || !cocok) throw new Tolak(403, 'Nama pengguna atau kata sandi salah.')
      lupakanCoba()
      sesiBaru(res, akun.v, s)
      return {}
    },
    async keluar({ res, s }) {
      sesiBaru(res, undefined, s)
      return {}
    },
    async sandi({ req, res, akun, s }) {
      const d = await bacaJson(req, 10_000)
      hitungCoba()
      if (!(await sandiCocok(akun, isian(d, 'lama')))) throw new Tolak(403, 'Kata sandi lama salah.')
      periksaSandiBaru({ sandi: isian(d, 'sandi'), ulang: isian(d, 'ulang') }, akun.nama)
      const baru = await simpanAkun(akun.nama, isian(d, 'sandi'))
      lupakanCoba()
      sesiBaru(res, baru.v, s)
      return {}
    },
    async simpan({ req }) {
      const { versi, konten } = await bacaJson(req, 600_000)
      const kunci = Object.keys(konten ?? {})
      if (kunci.length !== BAGIAN.length || BAGIAN.some((x) => !kunci.includes(x))) throw new Tolak(400, 'Bagian konten tidak lengkap.')
      const lama = await readFile(FILE_KONTEN)
      if (versiDari(lama) !== versi) throw new Tolak(409, 'Konten sudah diubah dari tempat lain. Salin perubahan Anda, lalu muat ulang halaman.')

      const cadangan = path.join(DATA, 'cadangan')
      const waktu = new Date().toISOString().replace(/[:T]/g, '-').slice(0, 19)
      await tulisAman(path.join(cadangan, `konten-${waktu}.json`), lama)
      const semua = (await readdir(cadangan)).sort()
      await Promise.all(semua.slice(0, -30).map((x) => rm(path.join(cadangan, x))))

      const isi = `${JSON.stringify(konten, null, 2)}\n`
      await tulisAman(FILE_KONTEN, isi)
      return { versi: versiDari(isi) }
    },
    async unggah({ req }) {
      const body = await bacaBody(req, 21 * 1024 * 1024)
      const form = await new Request('http://localhost', { method: 'POST', headers: { 'content-type': req.headers['content-type'] ?? '' }, body }).formData().catch(() => null)
      const file = form?.get('file')
      if (!file?.name) throw new Tolak(400, 'File tidak terkirim. Coba lagi.')
      const isi = Buffer.from(await file.arrayBuffer())
      const jenis = jenisFile(isi)
      if (isi.length > jenis.mb * 1024 * 1024) throw new Tolak(413, `Ukuran file maksimal ${jenis.mb} MB.`)

      const folder = jenis.folder === 'gambar' && form.get('untuk') === 'video' ? 'video' : jenis.folder
      const dasar = path.parse(file.name).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 60).replace(/^-+|-+$/g, '') || 'file'
      let nama = `${dasar}.${jenis.ext}`
      for (let i = 2; existsSync(path.join(publicDir, folder, nama)); i++) nama = `${dasar}-${i}.${jenis.ext}`
      await tulisAman(path.join(publicDir, folder, nama), isi)
      return { jalur: `${folder}/${nama}` }
    },
  }
  const TANPA_MASUK = ['setup', 'masuk']

  return async (req, res) => {
    const kirim = (kode, data) => {
      res.writeHead(kode, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' })
      res.end(JSON.stringify(data))
    }
    try {
      const nama = new URL(req.url, 'http://localhost').searchParams.get('a')
      const post = req.method === 'POST'
      const daftar = post ? aksiPost : aksiGet
      if (!Object.hasOwn(daftar, nama)) throw new Tolak(404, 'Permintaan tidak dikenal.')
      const akun = await bacaAkun()
      const s = ambilSesi(req, res, akun)
      if (!s.masuk && nama !== 'status' && !TANPA_MASUK.includes(nama)) throw new Tolak(401, 'Sesi sudah berakhir. Silakan masuk lagi.')
      if (post && !sama(req.headers['x-token'] ?? '', s.token)) throw new Tolak(403, 'Token tidak cocok. Muat ulang halaman.')
      kirim(200, await daftar[nama]({ req, res, akun, s }))
    } catch (x) {
      if (!(x instanceof Tolak)) logger.error(x.stack)
      kirim(x.kode && x instanceof Tolak ? x.kode : 500, { pesan: x instanceof Tolak ? x.message : 'Terjadi kesalahan di server. Lihat pesan di terminal.' })
    }
  }
}

/** Dibaca utuh lalu langsung ditutup, supaya konten.json tidak ditahan server dan bisa diganti saat disimpan. */
const kirimKonten = (publicDir) => async (req, res, next) => {
  try {
    const isi = await readFile(path.join(publicDir, 'data/konten.json'))
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
    res.end(isi)
  } catch (x) {
    next(x)
  }
}

/** Semua alamat relatif, jadi /admin harus berakhir dengan garis miring. */
function garisMiring(req, res, next) {
  if (req.url.split('?')[0] !== '/admin') return next()
  res.writeHead(302, { Location: '/admin/' })
  res.end()
}

export default function devApi() {
  return {
    name: 'dev-api',
    configureServer(server) {
      const api = buatApi(server.config)
      server.middlewares.use(garisMiring)
      server.middlewares.use('/api', api)
      server.middlewares.use('/data/konten.json', kirimKonten(server.config.publicDir))
    },
    configurePreviewServer(server) {
      server.middlewares.use(garisMiring)
      server.middlewares.use('/api', (req, res) => {
        res.writeHead(503, { 'Content-Type': 'application/json; charset=utf-8' })
        res.end(JSON.stringify({ pesan: 'Untuk mengelola konten di komputer ini, jalankan npm run dev.' }))
      })
    },
  }
}
