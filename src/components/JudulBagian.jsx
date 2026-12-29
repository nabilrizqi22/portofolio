import JudulKata from './JudulKata.jsx'

export default function JudulBagian({ children }) {
  return <JudulKata className="judul text-[clamp(32px,6vw,52px)] leading-[1.05]">{children}</JudulKata>
}
