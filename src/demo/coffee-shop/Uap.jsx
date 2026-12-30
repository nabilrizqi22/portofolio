/** Uap tipis di atas minuman panas. */
export default function Uap({ className = '', warna = 'rgba(255,255,255,.85)' }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute block ${className}`} style={{ '--uap': warna }}>
      {[0, 1, 2].map((i) => (
        <span key={i} className="helai-uap animate-uap" style={{ left: `${18 + i * 26}%`, animationDelay: `${i * -1.5}s`, animationDuration: `${4.2 + i * 0.7}s` }} />
      ))}
    </span>
  )
}
