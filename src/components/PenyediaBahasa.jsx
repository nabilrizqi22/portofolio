import { useEffect, useMemo, useState } from 'react'
import { KonteksBahasa } from '../hooks/useBahasa.js'

const KUNCI = 'lang'

function bahasaAwal() {
  try {
    return localStorage.getItem(KUNCI) === 'en' ? 'en' : 'id'
  } catch {
    return 'id'
  }
}

export default function PenyediaBahasa({ children }) {
  const [bahasa, setBahasa] = useState(bahasaAwal)

  useEffect(() => {
    document.documentElement.lang = bahasa
    try {
      localStorage.setItem(KUNCI, bahasa)
    } catch {
      // Penyimpanan browser dimatikan: pilihan bahasa berlaku sampai halaman ditutup
    }
  }, [bahasa])

  const nilai = useMemo(() => ({ bahasa, setBahasa }), [bahasa])
  return <KonteksBahasa value={nilai}>{children}</KonteksBahasa>
}
