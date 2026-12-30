import { useSyncExternalStore } from 'react'

const lebar = window.matchMedia('(min-width: 820px)')
const langgan = (saatBerubah) => {
  lebar.addEventListener('change', saatBerubah)
  return () => lebar.removeEventListener('change', saatBerubah)
}

/** true mulai dari breakpoint md. */
export default function useLayarLebar() {
  return useSyncExternalStore(langgan, () => lebar.matches)
}
