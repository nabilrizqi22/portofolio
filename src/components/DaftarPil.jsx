import useTerlihat from '../hooks/useTerlihat.js'

/** Label-label kecil yang muncul satu per satu dan terangkat saat disentuh kursor. */
export default function DaftarPil({ isi, className = '', gayaPil }) {
  const [ref, terlihat] = useTerlihat()
  return (
    <ul ref={ref} className={`flex flex-wrap ${className}`}>
      {isi.map((x, i) => (
        <li
          key={i}
          style={{ animationDelay: `${i * 55}ms` }}
          className={`font-medium transition-[translate,rotate,background-color,color,box-shadow] duration-300 ease-halus hover:-translate-y-1 hover:-rotate-2 hover:bg-ink hover:text-lime hover:shadow-[0_10px_22px_rgba(11,32,25,.18)] motion-reduce:translate-none motion-reduce:rotate-none motion-reduce:animate-none motion-reduce:opacity-100 print:animate-none print:opacity-100 ${terlihat ? 'animate-pil' : 'opacity-0'} ${gayaPil}`}
        >
          {x}
        </li>
      ))}
    </ul>
  )
}
