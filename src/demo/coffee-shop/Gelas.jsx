import { gambar } from './gambar.js'
import Uap from './Uap.jsx'

/** Gambar satu menu. Minuman panas beruap. */
export default function Gelas({ menu, className = '', uap = false }) {
  return (
    <span className={`relative block ${className}`}>
      <img src={gambar(`menu-${menu.id}.webp`)} alt="" width="480" height="480" loading="lazy" className="h-full w-full object-contain" />
      {uap && menu.panas && <Uap warna="rgba(120,95,85,.34)" className="bottom-[78%] left-[18%] h-[48%] w-[56%]" />}
    </span>
  )
}
