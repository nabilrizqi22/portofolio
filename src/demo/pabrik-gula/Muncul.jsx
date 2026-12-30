import { useEffect, useRef, useState } from 'react'

/** Satu-satunya animasi di versi simple: isi naik sedikit saat pertama kali terlihat. */
export default function Muncul({ as: Tag = 'div', className = '', jeda = 0, children, ...lain }) {
  const el = useRef(null)
  const [tampak, setTampak] = useState(false)
  useEffect(() => {
    const mata = new IntersectionObserver(
      ([x]) => {
        if (!x.isIntersecting) return
        setTampak(true)
        mata.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    mata.observe(el.current)
    return () => mata.disconnect()
  }, [])
  return (
    <Tag ref={el} style={{ transitionDelay: `${jeda}ms` }} className={`transition-[opacity,translate] duration-700 ease-out ${tampak ? '' : 'motion-safe:translate-y-6 motion-safe:opacity-0'} ${className}`} {...lain}>
      {children}
    </Tag>
  )
}
