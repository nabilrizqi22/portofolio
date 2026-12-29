import { useEffect, useRef } from 'react'
import useBahasa from '../hooks/useBahasa.js'
import { ada } from '../utils/teks.js'
import { tautanAman } from '../utils/tautan.js'

/** Berputar tanpa suara saat terlihat, berhenti saat digulir lewat, dan menghormati jeda dari pengunjung. */
export default function VideoProyek({ src, sampul, keterangan, judul }) {
  const { t } = useBahasa()
  const ref = useRef(null)

  useEffect(() => {
    const v = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let terlihat = false
    let dijeda = false
    const saatJeda = () => {
      if (terlihat && !v.ended && !document.hidden) dijeda = true
    }
    const saatPutar = () => {
      dijeda = false
    }
    const pengamat = new IntersectionObserver(
      ([x]) => {
        terlihat = x.isIntersecting && x.intersectionRatio >= 0.5
        if (terlihat && !dijeda) {
          v.muted = true
          v.play().catch(() => {}) // Browser menolak putar otomatis: tombol putar tetap ada
        } else if (!terlihat && !v.paused && !document.fullscreenElement) v.pause()
      },
      { threshold: [0, 0.5] },
    )
    v.addEventListener('pause', saatJeda)
    v.addEventListener('play', saatPutar)
    pengamat.observe(v)
    return () => {
      v.removeEventListener('pause', saatJeda)
      v.removeEventListener('play', saatPutar)
      pengamat.disconnect()
    }
  }, [src])

  return (
    <figure className="gulir-media mt-[22px] break-inside-avoid">
      <video
        ref={ref}
        key={src}
        src={tautanAman(src)}
        poster={sampul ? tautanAman(sampul) : undefined}
        controls
        muted
        loop
        playsInline
        preload="none"
        width="1280"
        height="720"
        aria-label={`Video: ${judul}`}
        className="aspect-video w-full rounded-2xl border border-line bg-paper"
      />
      {ada(keterangan) && <figcaption className="mt-2 text-sm leading-normal text-muted">{t(keterangan)}</figcaption>}
    </figure>
  )
}
