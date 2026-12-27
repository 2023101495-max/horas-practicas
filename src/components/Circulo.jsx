// Círculo de avance: "avance" va de 0 a 1
export default function Circulo({ avance, horas, meta }) {
  return (
    <div className="relative mx-auto size-48">
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r="44" className="fill-fondo stroke-celeste" strokeWidth="10" />
        {avance > 0 && (
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            className="stroke-primario"
            strokeWidth="10"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray={`${avance * 100} 100`}
          />
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-extrabold">{horas}</span>
        <span className="text-sm font-bold text-tinta-suave">de {meta} horas</span>
      </div>
    </div>
  )
}
