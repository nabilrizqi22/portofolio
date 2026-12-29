import { useState } from 'react'
import useTerlihat from '../hooks/useTerlihat.js'

/** Isi muncul halus saat digulir ke layar. `jeda` (ms) membuat beberapa kartu muncul bergantian. */
export default function Muncul({ as: Tag = 'div', jeda = 0, className = '', ...props }) {
  const [ref, terlihat] = useTerlihat()
  const [selesai, setSelesai] = useState(false)
  return (
    <Tag
      ref={ref}
      // Jeda dilepas setelah muncul, supaya efek hover tidak ikut terlambat
      style={jeda && !selesai ? { transitionDelay: `${jeda}ms` } : undefined}
      onTransitionEnd={jeda && !selesai ? (e) => e.target === e.currentTarget && setSelesai(true) : undefined}
      className={`transition-[opacity,translate,box-shadow,background-color] ease-halus motion-reduce:transition-none print:transition-none print:translate-none! print:opacity-100! ${selesai ? 'duration-[400ms]' : 'duration-700'} ${
        terlihat ? '' : 'translate-y-7 opacity-0 motion-reduce:translate-none motion-reduce:opacity-100'
      } ${className}`}
      {...props}
    />
  )
}
