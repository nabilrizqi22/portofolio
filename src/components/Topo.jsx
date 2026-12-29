/** Garis kontur di latar. Warnanya mengikuti class text-*. */
export default function Topo({ className = '' }) {
  return (
    <svg
      className={`pointer-events-none gulir-topo absolute inset-x-0 -top-[12%] h-[124%] w-full print:hidden ${className}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <use href={`${import.meta.env.BASE_URL}topo.svg#topo`} />
    </svg>
  )
}
