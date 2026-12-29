import { useEffect, useRef } from 'react'

export default function Dialog({ judul, ket, onTutup, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const d = ref.current
    d.showModal()
    return () => d.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={judul}
      onCancel={(e) => {
        e.preventDefault()
        onTutup()
      }}
      className="m-auto w-[min(420px,calc(100vw-32px))] rounded-[28px] bg-paper p-9 text-ink backdrop:bg-ink/70"
    >
      <h2 className="judul text-[32px] leading-[1.05]">{judul}</h2>
      {ket && <p className="mt-1.5 mb-5 text-muted">{ket}</p>}
      {children}
      <button type="button" onClick={onTutup} className="mt-5 w-full font-semibold text-teal">
        Batal
      </button>
    </dialog>
  )
}
