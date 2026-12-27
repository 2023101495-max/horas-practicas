// Calendario pequeño de la marca
export default function Logo({ className }) {
  return (
    <svg viewBox="0 0 32 34" className={className} aria-hidden="true">
      <rect x="1" y="5" width="30" height="28" rx="8" className="fill-lila" />
      <path d="M1 15v-2a8 8 0 0 1 8-8h14a8 8 0 0 1 8 8v2z" className="fill-primario" />
      <rect x="8" y="1" width="3" height="8" rx="1.5" className="fill-tinta" />
      <rect x="21" y="1" width="3" height="8" rx="1.5" className="fill-tinta" />
      <rect x="7" y="19" width="7" height="7" rx="3" className="fill-white" />
      <rect x="18" y="19" width="7" height="7" rx="3" className="fill-celeste" />
    </svg>
  )
}
