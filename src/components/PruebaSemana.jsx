import { useState } from 'react'

// Orden en que cambia cada día al tocarlo
const ESTADOS = [
  { horas: 8, texto: 'Completo', color: 'bg-lila border-transparent' },
  { horas: 4, texto: 'Medio', color: 'bg-celeste border-transparent' },
  { horas: 0, texto: 'Falta', color: 'bg-rosa border-transparent' },
  { horas: null, texto: 'Toca', color: 'bg-white border-dashed border-primario/60' },
]
const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie']

// Demostración: todo queda en la pantalla, no se guarda nada
export default function PruebaSemana() {
  const [semana, setSemana] = useState([0, 0, 1, 0, 3])
  const total = semana.reduce((suma, i) => suma + (ESTADOS[i].horas ?? 0), 0)

  const cambiar = (dia) =>
    setSemana((actual) => actual.map((v, i) => (i === dia ? (v + 1) % ESTADOS.length : v)))

  return (
    <section className="rounded-[1.75rem] bg-white p-3 sm:p-6">
      <h2 className="text-lg font-extrabold">Pruébalo: toca un día</h2>
      <p className="text-sm font-semibold text-tinta-suave">
        Cada toque cambia lo que hiciste ese día.
      </p>

      <div className="mt-4 grid grid-cols-5 gap-1 sm:gap-2">
        {DIAS.map((nombre, dia) => {
          const { horas, texto, color } = ESTADOS[semana[dia]]
          return (
            <button
              key={nombre}
              onClick={() => cambiar(dia)}
              aria-label={`${nombre}: ${horas === null ? 'sin marcar' : `${texto}, ${horas} horas`}`}
              className={`flex min-w-0 flex-col items-center rounded-2xl border-2 py-3 ${color}`}
            >
              <span className="text-sm font-bold">{nombre}</span>
              <span className="text-xl font-extrabold">{horas === null ? '+' : `${horas} h`}</span>
              <span className="text-[0.625rem] font-extrabold sm:text-xs">{texto}</span>
            </button>
          )
        })}
      </div>

      <div aria-live="polite" className="mt-4 flex items-end justify-between gap-3">
        <p>
          <span className="block text-4xl font-extrabold">{total} h</span>
          <span className="text-sm font-bold text-tinta-suave">esta semana</span>
        </p>
        <p className="text-right">
          <span className="block text-xl font-extrabold">{400 - total} h</span>
          <span className="text-sm font-bold whitespace-nowrap text-tinta-suave">
            faltan para 400
          </span>
        </p>
      </div>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-celeste-suave">
        <div className="h-full rounded-full bg-primario" style={{ width: `${total / 4}%` }} />
      </div>
    </section>
  )
}
