import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

const PRATINJAU = window.parent !== window && new URLSearchParams(location.search).has('pratinjau')

/** Memuat data/konten.json. Di dalam pratinjau admin, konten dikirim langsung dari formulir. */
export default function useKonten() {
  const [konten, setKonten] = useState(null)
  const [galat, setGalat] = useState(false)

  useEffect(() => {
    if (PRATINJAU) {
      const terima = (e) => {
        if (e.origin !== location.origin || e.source !== window.parent) return
        if (e.data?.jenis === 'konten') flushSync(() => setKonten(e.data.konten))
        if (e.data?.jenis === 'bagian') document.getElementById(e.data.id)?.scrollIntoView({ behavior: 'instant' })
      }
      window.addEventListener('message', terima)
      window.parent.postMessage({ jenis: 'siap' }, location.origin)
      return () => window.removeEventListener('message', terima)
    }

    const batal = new AbortController()
    fetch(`${import.meta.env.BASE_URL}data/konten.json`, { cache: 'no-cache', signal: batal.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then(setKonten)
      .catch((e) => e.name !== 'AbortError' && setGalat(true))
    return () => batal.abort()
  }, [])

  return { konten, galat }
}
