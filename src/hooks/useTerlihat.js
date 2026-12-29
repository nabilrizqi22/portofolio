import { useEffect, useRef, useState } from 'react'

/** true setelah elemen pertama kali masuk layar. */
export default function useTerlihat() {
  const ref = useRef(null)
  const [terlihat, setTerlihat] = useState(false)

  useEffect(() => {
    const pengamat = new IntersectionObserver(
      ([x]) => {
        if (!x.isIntersecting) return
        setTerlihat(true)
        pengamat.disconnect()
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    pengamat.observe(ref.current)
    return () => pengamat.disconnect()
  }, [])

  return [ref, terlihat]
}
