/**
 * Susunan formulir kelola konten.
 * Setiap kolom: { kunci, label, jenis, ket?, ... }. Jenis yang tersedia ada di Kolom.jsx.
 */
const dua = () => ({ id: '', en: '' })
const teks = (kunci, label, ket) => ({ kunci, label, ket, jenis: 'teks' })
const teks2 = (kunci, label, ket) => ({ kunci, label, ket, jenis: 'teks2' })
const paragraf2 = (kunci, label, ket) => ({ kunci, label, ket, jenis: 'paragraf2' })
const baris = (kunci, label, ket) => ({ kunci, label, ket, jenis: 'baris' })
const baris2 = (kunci, label, ket) => ({ kunci, label, ket, jenis: 'baris2' })
const berkas = (kunci, label, untuk, terima, ket) => ({ kunci, label, ket, jenis: 'berkas', untuk, terima })
const pilih = (kunci, label, opsi, ket) => ({ kunci, label, ket, jenis: 'pilih', opsi })
const daftar = (kunci, label, nama, { baru, judul, kolom }) => ({ kunci, label, jenis: 'daftar', nama, baru, judul, kolom })

const GAMBAR = 'image/png,image/jpeg,image/webp'
const ANIMASI = [
  ['dokumen', 'Dokumen'],
  ['dashboard', 'Dashboard'],
  ['proyek', 'Proyek'],
  ['aplikasi', 'Aplikasi'],
]
const judulId = (x) => x.judul.id

export const BAGIAN = [
  {
    nama: 'Kontak dan profil',
    kunci: 'umum',
    tujuan: 'contact',
    ket: 'Dipakai di menu, bagian kontak, dan footer. Tombol WhatsApp dan Unduh CV muncul otomatis setelah diisi.',
    kolom: [
      teks('nama', 'Nama'),
      teks('email', 'Email'),
      teks('whatsapp', 'Nomor WhatsApp', 'Contoh: 081234567890. Kosongkan kalau tidak ingin ditampilkan.'),
      teks('linkedin', 'Tautan LinkedIn'),
      berkas('cv', 'File CV', 'dokumen', '.pdf', 'File PDF yang bisa diunduh pengunjung.'),
      teks2('lokasi', 'Lokasi'),
    ],
  },
  {
    nama: 'Pembuka',
    kunci: 'pembuka',
    tujuan: 'top',
    ket: 'Bagian paling atas halaman.',
    kolom: [
      teks('label', 'Label kecil di atas judul'),
      paragraf2('judul', 'Judul'),
      teks2('sorot', 'Bagian judul yang disorot'),
      paragraf2('teks', 'Paragraf pembuka'),
      teks2('tombol_kontak', 'Tombol pertama'),
      teks2('tombol_proyek', 'Tombol kedua'),
      baris('label_melayang', 'Label berwarna di kanan', 'Satu label per baris, maksimal 5.'),
    ],
  },
  {
    nama: 'Angka',
    kunci: null, // angka langsung berupa daftar di tingkat teratas konten
    tujuan: 'top',
    ket: 'Tiga angka di bawah pembuka.',
    kolom: [
      daftar('angka', '', 'angka', {
        baru: () => ({ nilai: '', label: dua() }),
        judul: (x) => `${x.nilai} ${x.label.id}`,
        kolom: [teks('nilai', 'Angka'), teks2('label', 'Keterangan')],
      }),
    ],
  },
  {
    nama: 'Pekerjaan',
    kunci: 'tentang',
    tujuan: 'about',
    ket: 'Pengalaman kerja, dari yang terbaru.',
    kolom: [
      teks2('judul', 'Judul bagian'),
      daftar('pekerjaan', 'Daftar pekerjaan', 'pekerjaan', {
        baru: () => ({ periode: dua(), jabatan: dua(), perusahaan: dua(), poin: { id: [], en: [] } }),
        judul: (x) => x.jabatan.id,
        kolom: [teks2('periode', 'Periode'), teks2('jabatan', 'Jabatan'), teks2('perusahaan', 'Perusahaan dan lokasi'), baris2('poin', 'Tugas utama', 'Satu tugas per baris.')],
      }),
    ],
  },
  {
    nama: 'Pendidikan',
    kunci: 'tentang',
    tujuan: 'about',
    ket: 'Pendidikan pertama tampil di kartu besar.',
    kolom: [
      teks2('judul_pendidikan', 'Judul bagian'),
      daftar('pendidikan', 'Daftar pendidikan', 'pendidikan', {
        baru: () => ({ tahun: dua(), judul: dua(), sekolah: '', teks: dua() }),
        judul: judulId,
        kolom: [teks2('tahun', 'Tahun'), teks2('judul', 'Jurusan atau nama sekolah'), teks('sekolah', 'Nama kampus', 'Boleh dikosongkan.'), paragraf2('teks', 'Penjelasan singkat')],
      }),
    ],
  },
  {
    nama: 'Proyek',
    kunci: 'proyek',
    tujuan: 'projects',
    ket: 'Nomor proyek mengikuti urutan di sini.',
    kolom: [
      teks2('judul', 'Judul bagian'),
      daftar('item', 'Daftar proyek', 'proyek', {
        baru: () => ({
          tampil: true,
          judul: dua(),
          peran: '',
          warna: '#9FD0FF',
          ringkas: dua(),
          masalah: dua(),
          tugas: dua(),
          dihasilkan: dua(),
          hasil: dua(),
          status: dua(),
          tautan: '',
          video: '',
          sampul: '',
          keterangan_video: dua(),
          gambar: [],
        }),
        judul: (x) => x.judul.id + (x.tampil === false ? ' (disembunyikan)' : ''),
        kolom: [
          { kunci: 'tampil', label: 'Tampilkan proyek ini', jenis: 'centang' },
          paragraf2('judul', 'Nama proyek'),
          teks('peran', 'Peran (label)'),
          { kunci: 'warna', label: 'Warna label', jenis: 'warna' },
          paragraf2('ringkas', 'Ringkasan'),
          paragraf2('masalah', 'Masalah', 'Belum tampil selama kosong. Contoh: "Laporan operasional tambang masih bergantung pada file Excel yang digabungkan secara manual, sehingga lambat dan rawan salah."'),
          paragraf2('tugas', 'Peran saya'),
          paragraf2('dihasilkan', 'Yang saya hasilkan'),
          paragraf2('hasil', 'Hasil', 'Belum tampil selama kosong. Contoh: jumlah pengguna, waktu yang dihemat, atau proses manual yang hilang.'),
          teks2('status', 'Status', 'Contoh: Sedang dalam implementasi. Kosongkan kalau tidak perlu.'),
          teks('tautan', 'Tautan halaman aplikasi', 'Tombol muncul kalau tautan diisi.'),
          berkas('video', 'Video', 'video', '.mp4,.webm', 'Sebaiknya di bawah 2 MB supaya halaman tetap ringan.'),
          berkas('sampul', 'Gambar sampul video', 'video', GAMBAR),
          paragraf2('keterangan_video', 'Keterangan video'),
          daftar('gambar', 'Gambar', 'gambar', {
            baru: () => ({ file: '', keterangan: dua() }),
            judul: (x) => x.file.split('/').pop(),
            kolom: [berkas('file', 'File gambar', 'gambar', GAMBAR, 'Ukuran yang pas: 1600 x 1000 px.'), teks2('keterangan', 'Keterangan')],
          }),
        ],
      }),
    ],
  },
  {
    nama: 'Layanan',
    kunci: 'layanan',
    tujuan: 'services',
    ket: 'Daftar layanan dengan gambar bergerak. Namanya juga muncul di footer.',
    kolom: [
      teks2('judul', 'Judul bagian'),
      daftar('item', 'Daftar layanan', 'layanan', {
        baru: () => ({ judul: dua(), teks: dua(), animasi: 'dokumen', tautan: dua(), nama_footer: dua() }),
        judul: judulId,
        kolom: [
          teks2('judul', 'Nama layanan'),
          paragraf2('teks', 'Penjelasan'),
          pilih('animasi', 'Gambar bergerak', ANIMASI),
          teks2('tautan', 'Teks tautan ke kontak', 'Boleh dikosongkan.'),
          teks2('nama_footer', 'Nama singkat di footer', 'Kosongkan kalau sama dengan nama layanan.'),
        ],
      }),
    ],
  },
  {
    nama: 'Pilihan aplikasi',
    kunci: 'pilihan',
    tujuan: 'pilihan',
    ket: 'Jenis aplikasi yang bisa dipilih calon pelanggan. Nama yang dipilih otomatis masuk ke pesan mereka.',
    kolom: [
      teks2('judul', 'Judul bagian'),
      paragraf2('teks', 'Kalimat pengantar'),
      daftar('item', 'Daftar pilihan', 'pilihan', {
        baru: () => ({ nama: dua(), cocok: dua(), fitur: dua(), siapkan: dua(), demo: [] }),
        judul: (x) => x.nama.id,
        kolom: [
          teks2('nama', 'Nama pilihan'),
          paragraf2('cocok', 'Cocok kalau'),
          paragraf2('fitur', 'Biasanya berisi', 'Pisahkan dengan tanda titik tengah ( · ).'),
          paragraf2('siapkan', 'Yang perlu disiapkan'),
          daftar('demo', 'Contoh yang bisa dibuka', 'contoh', {
            baru: () => ({ nama: dua(), gambar: '', tautan: '' }),
            judul: (x) => x.nama.id,
            kolom: [teks2('nama', 'Nama contoh'), berkas('gambar', 'Gambar cuplikan', 'gambar', GAMBAR, 'Ukuran yang pas: 1200 x 750 px.'), teks('tautan', 'Tautan demo', 'Contoh baru tampil setelah tautan diisi.')],
          }),
        ],
      }),
    ],
  },
  {
    nama: 'Cara kerja dan alat',
    kunci: 'cara_kerja',
    tujuan: 'process',
    ket: 'Langkah kerja sama dan daftar alat. Daftar alat juga berjalan di bawah pembuka.',
    kolom: [
      teks2('judul', 'Judul bagian'),
      paragraf2('teks', 'Kalimat pengantar'),
      daftar('langkah', 'Langkah', 'langkah', {
        baru: () => ({ judul: dua(), teks: dua() }),
        judul: judulId,
        kolom: [teks2('judul', 'Nama langkah'), paragraf2('teks', 'Penjelasan')],
      }),
      teks2('judul_alat', 'Judul daftar alat'),
      baris('alat', 'Alat', 'Satu alat per baris.'),
    ],
  },
  {
    nama: 'Ajakan kontak',
    kunci: 'kontak',
    tujuan: 'contact',
    ket: 'Kalimat di bagian kontak.',
    kolom: [paragraf2('judul', 'Judul'), paragraf2('teks', 'Paragraf')],
  },
  {
    nama: 'Footer',
    kunci: 'footer',
    tujuan: 'contact',
    ket: 'Bagian paling bawah halaman.',
    kolom: [paragraf2('teks', 'Perkenalan singkat'), teks('hak_cipta', 'Hak cipta')],
  },
]
