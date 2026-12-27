import { useState } from 'react'
import AvisoCarga from '../components/AvisoCarga'
import EstadoCarga from '../components/EstadoCarga'
import { formatear, nombreMes } from '../lib/fechas'
import { TIPOS } from '../lib/tipos'
import { useDatos } from '../lib/useDatos'

const filtros = [
  ['', 'Todos'],
  ['completo', 'Completos'],
  ['medio', 'Medios'],
  ['falta', 'Faltas'],
  ['feriado', 'Feriados'],
]

export default function Historial({ usuarioId }) {
  const { datos, error, recargar } = useDatos(usuarioId)
  const [tipo, setTipo] = useState('')
  const [mes, setMes] = useState('')

  if (!datos) return <EstadoCarga pantalla="historial" error={error} recargar={recargar} />

  // Ya vienen ordenadas de la más reciente a la más antigua
  const meses = [...new Set(datos.asistencias.map((a) => a.fecha.slice(0, 7)))]
  const lista = datos.asistencias.filter(
    (a) => (!tipo || a.tipo === tipo) && a.fecha.startsWith(mes),
  )

  return (
    <main className="space-y-4 md:mx-auto md:max-w-2xl lg:max-w-5xl">
      <h1 className="text-3xl font-extrabold">Historial</h1>
      {error && <AvisoCarga recargar={recargar} />}

      <label className="block md:max-w-xs">
        <span className="sr-only">Mes</span>
        <select
          value={mes}
          onChange={(e) => setMes(e.target.value)}
          className="w-full rounded-2xl border-2 border-lila bg-white px-4 py-3 font-bold"
        >
          <option value="">Todos los meses</option>
          {meses.map((m) => (
            <option key={m} value={m}>
              {nombreMes(m)}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-wrap gap-2">
        {filtros.map(([valor, texto]) => (
          <button
            key={texto}
            onClick={() => setTipo(valor)}
            aria-pressed={tipo === valor}
            className={`rounded-full px-4 py-2 text-sm font-extrabold ${
              tipo === valor ? 'bg-primario text-white' : 'bg-lila-suave text-primario'
            }`}
          >
            {texto}
          </button>
        ))}
      </div>

      {lista.length === 0 && <p className="text-tinta-suave">No hay registros con este filtro.</p>}

      <ul className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {lista.map((a) => (
          <li key={a.fecha} className="flex items-center gap-4 rounded-3xl bg-white p-4">
            <span
              className={`flex size-14 shrink-0 flex-col items-center justify-center rounded-2xl ${TIPOS[a.tipo].color}`}
            >
              <span className="text-lg leading-tight font-extrabold">
                {Number(a.fecha.slice(8))}
              </span>
              <span className="text-xs font-bold">
                {formatear(a.fecha, { weekday: 'short' }).replace('.', '')}
              </span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-extrabold">{TIPOS[a.tipo].titulo}</span>
              <span className="block text-sm font-semibold wrap-anywhere text-tinta-suave">
                {/* Si se ven todos los meses, se indica cuál es */}
                {!mes && `${nombreMes(a.fecha.slice(0, 7))} · `}
                {a.nota || 'Sin nota'}
              </span>
            </span>
            <span className="font-extrabold">{a.horas} h</span>
          </li>
        ))}
      </ul>
    </main>
  )
}
