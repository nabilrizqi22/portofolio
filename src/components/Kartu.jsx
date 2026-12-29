import Muncul from './Muncul.jsx'

const NAMA = 'mt-3 font-display text-[clamp(22px,4.4vw,27px)] leading-[1.15] font-bold'

function ikutiKursor(e) {
  const kotak = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - kotak.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - kotak.top}px`)
}

/** Terangkat saat hover, dengan cahaya lembut (--cahaya) yang mengikuti kursor. */
export default function Kartu({ className = '', ...props }) {
  return (
    <Muncul
      onPointerMove={ikutiKursor}
      className={`group relative isolate break-inside-avoid rounded-3xl p-[clamp(24px,4vw,34px)] [--cahaya:rgba(78,224,190,.26)] before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:rounded-[inherit] before:bg-[radial-gradient(320px_circle_at_var(--x,50%)_var(--y,50%),var(--cahaya),transparent)] before:opacity-0 before:transition-opacity before:duration-300 hover:-translate-y-[5px] hover:shadow-[0_18px_40px_rgba(11,32,25,.12)] hover:before:opacity-100 motion-reduce:hover:translate-none print:before:hidden ${className}`}
      {...props}
    />
  )
}

export function JudulKartu({ children }) {
  return <h3 className={NAMA}>{children}</h3>
}
