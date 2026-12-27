import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { useCallback, useState } from 'react'
import AgregarDias from '../components/AgregarDias'
import AvisoCarga from '../components/AvisoCarga'
import EstadoCarga from '../components/EstadoCarga'
import IconoTipo from '../components/IconoTipo'
import Notificacion from '../components/Notificacion'
import VentanaDia from '../components/VentanaDia'
import { DIAS } from '../lib/dias'
import { diaSemana, diasDelMes, formatear, nombreMes, sumarMeses } from '../lib/fechas'
import { resumir, sumarHoras } from '../lib/resumen'
import { TIPOS } from '../lib/tipos'
import { useDatos } from '../lib/useDatos'
import { useHoy } from '../lib/useHoy'
import { useRegistrarDia } from '../lib/useRegistrarDia'

export default function Calendario({ usuarioId }) {
  const hoy = useHoy()
  const { datos, error, guardando, recargar } = useDatos(usuarioId)
  const { aviso, cerrarAviso, mostrar, marcar, quitar } = useRegistrarDia(usuarioId)
  const [mes, setMes] = useState(hoy.slice(0, 7))
  // Día tocado y su botón, para poner la ventana al lado
  const [abierto, setAbierto] = useState(null)
  const cerrarVentana = useCallback(() => setAbierto(null), [])
  const [agregando, setAgregando] = useState(false)

  if (!datos) return <EstadoCarga pantalla="calendario" error={error} recargar={recargar} />

  const registros = new Map(datos.asistencias.map((a) => [a.fecha, a]))
  const feriados = new Map(datos.feriados.map((f) => [f.fecha, f.nombre]))
  const dias = diasDelMes(mes)
  const { horas, faltan } = resumir(datos.asistencias, datos.perfil.meta_horas)
  const horasMes = sumarHoras(datos.asistencias.filter((a) => a.fecha.startsWith(mes)))
  const feriadosMes = datos.feriados.filter((f) => f.fecha.startsWith(mes))

  const anio = Number(mes.slice(0, 4))
  const primerAnio = Math.min(2020, anio)
  const ultimoAnio = Math.max(Number(hoy.slice(0, 4)) + 3, anio)
  const anios = Array.from({ length: ultimoAnio - primerAnio + 1 }, (_, i) => primerAnio + i)
  const selector = 'rounded-xl border-2 border-lila bg-white px-1 py-1 text-sm font-extrabold'

  const cambiarMes = (cantidad) => irAlMes(sumarMeses(mes, cantidad))

  function irAlMes(nuevo) {
    setMes(nuevo)
    setAbierto(null)
  }

  return (
    <main className="space-y-4 md:mx-auto md:max-w-xl lg:max-w-none">
      <header className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-extrabold">{nombreMes(mes)}</h1>
        <span className="rounded-2xl bg-lila px-4 py-2 font-extrabold whitespace-nowrap">
          {horasMes} h
        </span>
      </header>
      <p className="font-semibold text-tinta-suave">
        Llevas {horas} horas en total y te faltan {faltan}.
      </p>
      {error && <AvisoCarga recargar={recargar} />}
      <button
        onClick={() => setAgregando(true)}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-lila-suave py-3 font-extrabold text-primario"
      >
        <Plus size={18} aria-hidden="true" />
        Agregar días
      </button>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div className="min-w-0 space-y-4">
          <section className="rounded-3xl bg-white p-4">
            <div className="mb-2 flex items-center justify-between gap-1">
              <button
                aria-label="Mes anterior"
                onClick={() => cambiarMes(-1)}
                className="p-1 text-primario"
              >
                <ChevronLeft />
              </button>
              <div className="flex min-w-0 gap-1">
                <select
                  aria-label="Mes"
                  value={mes.slice(5)}
                  onChange={(e) => irAlMes(`${anio}-${e.target.value}`)}
                  className={selector}
                >
                  {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')).map((m) => (
                    <option key={m} value={m}>
                      {nombreMes(`${anio}-${m}`).split(' ')[0]}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Año"
                  value={anio}
                  onChange={(e) => irAlMes(`${e.target.value}-${mes.slice(5)}`)}
                  className={selector}
                >
                  {anios.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
              <button
                aria-label="Mes siguiente"
                onClick={() => cambiarMes(1)}
                className="p-1 text-primario"
              >
                <ChevronRight />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {DIAS.map(({ numero, corto }) => (
                <span key={numero} className="pb-1 text-xs font-extrabold text-tinta-suave">
                  {corto}
                </span>
              ))}
              {/* La semana empieza en domingo */}
              {Array.from({ length: diaSemana(dias[0]) % 7 }, (_, i) => (
                <span key={`vacio-${i}`} />
              ))}
              {dias.map((fecha) => {
                const tipo = registros.get(fecha)?.tipo ?? (feriados.has(fecha) ? 'feriado' : null)
                const futura = fecha > hoy
                return (
                  <button
                    key={fecha}
                    disabled={futura}
                    onClick={(e) => setAbierto({ fecha, ancla: e.currentTarget })}
                    aria-haspopup="dialog"
                    aria-expanded={fecha === abierto?.fecha}
                    aria-label={`${formatear(fecha, { day: 'numeric', month: 'long' })} ${tipo ? TIPOS[tipo].nombre : ''}`}
                    className={`flex h-14 flex-col items-center justify-center rounded-2xl border-2 font-extrabold ${
                      fecha === abierto?.fecha || fecha === hoy
                        ? 'border-primario'
                        : 'border-transparent'
                    } ${tipo ? TIPOS[tipo].color : fecha === hoy ? 'bg-vacio' : 'text-tinta-suave'} ${
                      futura && !tipo ? 'opacity-50!' : 'opacity-100!'
                    }`}
                  >
                    {Number(fecha.slice(8))}
                    <span className="flex h-4 items-center text-[0.65rem] leading-tight">
                      {tipo ? <IconoTipo tipo={tipo} size={14} /> : fecha === hoy ? 'Hoy' : ''}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          <ul className="flex flex-wrap justify-between gap-2 text-sm font-bold text-tinta-suave">
            {Object.entries(TIPOS).map(([clave, { nombre, color }]) => (
              <li key={clave} className="flex items-center gap-1.5">
                <span className={`flex size-5 items-center justify-center rounded ${color}`}>
                  <IconoTipo tipo={clave} size={12} />
                </span>
                {nombre}
              </li>
            ))}
          </ul>
        </div>

        {feriadosMes.length > 0 && (
          <ul className="rounded-2xl bg-amarillo/60 p-3 text-sm font-semibold">
            {feriadosMes.map((f) => (
              <li key={f.fecha}>
                {formatear(f.fecha, { day: 'numeric', month: 'long' })}: {f.nombre}
              </li>
            ))}
          </ul>
        )}
      </div>

      {abierto && (
        <VentanaDia
          key={abierto.fecha}
          ancla={abierto.ancla}
          fecha={abierto.fecha}
          registro={registros.get(abierto.fecha)}
          feriado={feriados.get(abierto.fecha)}
          ocupado={Boolean(guardando)}
          marcar={marcar}
          quitar={quitar}
          cerrar={cerrarVentana}
        />
      )}

      {agregando && (
        <AgregarDias
          usuarioId={usuarioId}
          datos={datos}
          hoy={hoy}
          cerrar={() => setAgregando(false)}
          alGuardar={async (texto) => {
            await recargar()
            mostrar({ texto })
          }}
        />
      )}
      {aviso && <Notificacion {...aviso} cerrar={cerrarAviso} />}
    </main>
  )
}
