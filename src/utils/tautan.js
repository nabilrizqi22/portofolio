/** Hanya meloloskan tautan web, email, telepon, dan alamat relatif. */
export function tautanAman(url) {
  const u = String(url ?? '').trim()
  if (/^(https?:|mailto:|tel:)/i.test(u)) return u
  return /^[^/?#]*:/.test(u) || u.startsWith('//') ? '#' : u
}

export function tautanWhatsapp(nomor) {
  const angka = String(nomor ?? '').replace(/\D/g, '').replace(/^0/, '62')
  return angka ? `https://wa.me/${angka}` : ''
}

/** Tautan kontak yang sudah diisi, dipakai di bagian kontak dan footer. */
export const tautanSosial = (umum) =>
  [
    ['LinkedIn', tautanAman(umum.linkedin)],
    ['WhatsApp', tautanWhatsapp(umum.whatsapp)],
  ].filter(([, url]) => url)
