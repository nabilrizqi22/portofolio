import useTerlihat from '../hooks/useTerlihat.js'

/** Judul yang muncul kata demi kata saat digulir ke layar. */
export default function JudulKata({ className = '', children }) {
  const [ref, terlihat] = useTerlihat()
  return (
    <h2 ref={ref} className={className}>
      {String(children).split(' ').map((kata, i) => (
        <span key={i}>
          {i > 0 && ' '}
          <span
            style={{ animationDelay: `${i * 70}ms` }}
            className={`inline-block motion-reduce:animate-none motion-reduce:opacity-100 print:animate-none print:opacity-100 ${terlihat ? 'animate-kata' : 'opacity-0'}`}
          >
            {kata}
          </span>
        </span>
      ))}
    </h2>
  )
}
