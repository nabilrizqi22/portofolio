import { useEffect, useState } from 'react'
import { MENU } from '../utils/menu.js'

/** Mengikuti posisi gulir: bagian mana yang sedang dibaca. */
export default function useBagianAktif() {
  const [aktif, setAktif] = useState(0)
  const [tergulir, setTergulir] = useState(false)

  useEffect(() => {
    const cek = () => {
      const { scrollHeight } = document.documentElement
      let kini = 0
      MENU.forEach(({ tujuan }, i) => {
        const el = document.getElementById(tujuan)
        if (el && el.getBoundingClientRect().top <= 140) kini = i
      })
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 4) kini = MENU.length - 1
      setAktif(kini)
      setTergulir(window.scrollY > 8)
    }
    cek()
    window.addEventListener('scroll', cek, { passive: true })
    return () => window.removeEventListener('scroll', cek)
  }, [])

  return { aktif, tergulir }
}
