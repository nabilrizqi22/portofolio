const GAYA = {
  gelap: 'bg-ink text-lime',
  garis: 'border-[1.5px] border-ink text-ink',
  lime: 'bg-lime text-ink',
  garisTerang: 'border-[1.5px] border-moss text-snow',
}

export default function Tombol({ gaya = 'gelap', luar = false, className = '', ...props }) {
  return (
    <a
      className={`inline-flex min-h-13 items-center justify-center rounded-full px-5 text-center font-semibold wrap-anywhere transition-[translate,scale,box-shadow] duration-200 active:scale-97 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(11,32,25,.2)] min-[381px]:px-7 ${GAYA[gaya]} ${className}`}
      {...(luar && { target: '_blank', rel: 'noopener' })}
      {...props}
    />
  )
}
