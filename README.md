# Portofolio Nabil

React 19, Tailwind CSS 4, dan Vite. Isi halaman ada di `public/data/konten.json`, jadi mengubah teks tidak perlu menyentuh kode.

## Menjalankan di komputer

1. Pasang [Node.js](https://nodejs.org) versi LTS (minimal 20.19 atau 22.12).
2. Buka terminal di folder ini, lalu jalankan:

```
npm install
npm run dev
```

`npm install` cukup sekali. Browser terbuka otomatis:

- Portofolio: http://localhost:5173/
- Kelola konten: http://localhost:5173/admin/

Untuk berhenti, tekan `Ctrl+C` di terminal.

Kalau PowerShell menolak `npm` karena kebijakan skrip, pakai Command Prompt atau ketik `npm.cmd run dev`.

## Akun kelola konten

Saat pertama kali membuka `/admin/`, terminal menampilkan kode setup. Masukkan kode itu, lalu buat nama pengguna dan kata sandi. Akun di komputer dan akun di hosting terpisah.

Lupa kata sandi di komputer: hapus `.data/akun.json`, lalu buka `/admin/` lagi. Kalau kode setup tidak muncul lagi di terminal, lihat `.data/kode-setup.txt`.

## Perintah

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan di localhost, langsung berubah saat kode disimpan |
| `npm run build` | Membuat versi siap unggah di folder `dist` |
| `npm run preview` | Melihat hasil build. Login hanya ada di `npm run dev` |
| `npm run lint` | Memeriksa kode |

## Susunan folder

```
index.html            halaman portofolio
admin/index.html      halaman kelola konten
demo/                 contoh untuk calon pelanggan, satu folder per contoh: landing-page, coffee-shop, global-dinamika, pabrik-gula
src/
  main.jsx, App.jsx   titik awal portofolio
  components/         bagian halaman: Navbar, Hero, Proyek, Footer, dan lainnya
  hooks/              bahasa, konten, posisi gulir
  utils/              fungsi kecil
  demo/               kode contoh, dengan tema sendiri dan terpisah dari portofolio. Animasi coffee-shop dan global-dinamika memakai GSAP dan Lenis. Teks contoh company profile ada di isi.js, gambarnya di folder gambar masing-masing
  admin/              login dan formulir kelola konten (susunan formulir di skema.js)
  styles/index.css    Tailwind dan tema: warna, font, ukuran layar
public/
  data/konten.json    isi portofolio
  video/ gambar/ dokumen/   file yang diunggah
  api/index.php       login dan simpan konten di hosting (PHP)
server/dev-api.js     pengganti API PHP saat npm run dev
```

`server/dev-api.js` dan `public/api/index.php` punya tugas yang sama. Kalau salah satu diubah, ubah juga yang lain.

## Memasang di hosting cPanel

Butuh PHP 7.4 atau lebih baru dan HTTPS.

1. Jalankan `npm run build`.
2. Unggah **isi** folder `dist` ke `public_html`. Di File Manager, aktifkan "Show Hidden Files" supaya file `.htaccess` ikut terlihat.
3. Buka `https://domain-anda/admin/`, lalu ambil kode setup dari `api/data/kode-setup.php` lewat File Manager dan buat akun.
4. Di `index.html`, ganti alamat `og-image.png` dengan alamat lengkap supaya gambar muncul saat tautan dibagikan.

**Saat mengunggah versi baru:** jangan timpa `data/konten.json` di hosting kalau isinya sudah pernah diubah secara online, dan jangan hapus folder `api/data`, `gambar`, `video`, dan `dokumen` di sana.

Lupa kata sandi di hosting: hapus `api/data/akun.php`, lalu buka `/admin/` lagi.
