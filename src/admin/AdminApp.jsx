import { useCallback, useEffect, useState } from 'react'
import { ambilKonten, keluar, status } from './api.js'
import Editor from './Editor.jsx'
import HalamanAkun from './HalamanAkun.jsx'

export default function AdminApp() {
  const [mode, setMode] = useState(null) // 'setup' | 'login' | 'masuk'
  const [awal, setAwal] = useState(null) // { versi, konten }
  const [info, setInfo] = useState('')
  const [galat, setGalat] = useState('')

  const periksa = useCallback(async () => {
    try {
      const { mode: kini } = await status()
      if (kini === 'masuk') setAwal(await ambilKonten())
      setMode(kini)
    } catch (x) {
      setGalat(x.message)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- state baru diisi setelah server menjawab
    periksa()
  }, [periksa])

  if (galat)
    return (
      <p role="alert" className="mx-auto max-w-prose p-10">
        {galat}
      </p>
    )
  if (!mode) return null
  if (mode === 'masuk')
    return (
      <Editor
        awal={awal}
        onKeluar={async () => {
          await keluar()
          setInfo('Anda sudah keluar.')
          setMode('login')
        }}
      />
    )
  return (
    <HalamanAkun
      jenis={mode}
      info={info}
      onSelesai={() => {
        setInfo(mode === 'setup' ? 'Akun sudah dibuat. Silakan masuk.' : '')
        return periksa()
      }}
    />
  )
}
