/** Semua gambar dirender 3D dan disimpan di folder gambar/. Ganti filenya untuk memakai foto asli. */
const berkas = import.meta.glob('./gambar/*.{webp,mp4}', { eager: true, query: '?url', import: 'default' })

export const gambar = (nama) => berkas[`./gambar/${nama}`]
export const muat = (url) =>
  new Promise((selesai) => {
    const img = new Image()
    img.onload = () => selesai(img)
    img.onerror = () => selesai(null)
    img.src = url
  })
