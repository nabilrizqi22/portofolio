import { createContext, useContext } from 'react'
import { pilihBahasa } from '../utils/teks.js'

export const KonteksBahasa = createContext({ bahasa: 'id', setBahasa: () => {} })

export default function useBahasa() {
  const { bahasa, setBahasa } = useContext(KonteksBahasa)
  return { bahasa, setBahasa, t: (teks) => pilihBahasa(teks, bahasa) }
}
