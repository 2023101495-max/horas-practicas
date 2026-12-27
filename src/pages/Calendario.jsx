import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import Aviso from '../components/Aviso'
import EditorDia from '../components/EditorDia'
import EstadoCarga from '../components/EstadoCarga'
import { diaSemana, diasDelMes, formatear, nombreMes, sumarMeses } from '../lib/fechas'
import { resumir, sumarHoras } from '../lib/resumen'
import { TIPOS } from '../lib/tipos'
import { useDatos } from '../lib/useDatos'
import { useHoy } from '../lib/useHoy'

export default function Calendario({ usuarioId }) {
  const hoy = useHoy()
  const { datos, error, recargar } = useDatos(usuarioId)
  const [mes, setMes] = useState(hoy.slice(0, 7))
  const [elegida, setElegida] = useState(hoy)

  if (!datos) return <EstadoCarga error={error} recargar={recargar} />

  const registros = new Map(datos.asistencias.map((a) => [a.fecha, a]))
  const feriados = new Map(datos.feriados.map((f) => [f.fecha, f.nombre]))
  const dias = diasDelMes(mes)
  const { horas, faltan } = resumir(datos.asistencias, datos.perfil.meta_horas)
  const horasMes = sumarHoras(datos.asistencias.filter((a) => a.fecha.startsWith(mes)))
  const feriadosMes = datos.feriados.filter((f) => f.fecha.startsWith(mes))

  function cambiarMes(cantidad) {
    const nuevo = sumarMeses(mes, cantidad)
    setMes(nuevo)
    setElegida(hoy.startsWith(nuevo) ? hoy : null)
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
      {error && <Aviso>{error}</Aviso>}

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div className="min-w-0 space-y-4">
          <section className="rounded-3xl bg-white p-4">
            <div className="mb-2 flex justify-between">
              <button
                aria-label="Mes anterior"
                onClick={() => cambiarMes(-1)}
                className="p-1 text-primario"
              >
                <ChevronLeft />
              </button>
              <button
                aria-label="Mes siguiente"
                onClick={() => cambiarMes(1)}
                className="p-1 text-primario"
              >
                <ChevronRight />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((letra, i) => (
                <span key={i} className="pb-1 text-sm font-extrabold text-tinta-suave">
                  {letra}
                </span>
              ))}
              {Array.from({ length: diaSemana(dias[0]) - 1 }, (_, i) => (
                <span key={`vacio-${i}`} />
              ))}
              {dias.map((fecha) => {
                const tipo = registros.get(fecha)?.tipo ?? (feriados.has(fecha) ? 'feriado' : null)
                const futura = fecha > hoy
                const texto = tipo ? TIPOS[tipo].corto : fecha === hoy ? 'Hoy' : ''
                return (
                  <button
                    key={fecha}
                    disabled={futura}
                    onClick={() => setElegida(fecha)}
                    aria-pressed={fecha === elegida}
                    aria-label={`${formatear(fecha, { day: 'numeric', month: 'long' })} ${tipo ? TIPOS[tipo].nombre : ''}`}
                    className={`flex h-14 flex-col items-center justify-center rounded-2xl border-2 font-extrabold ${
                      fecha === elegida ? 'border-primario' : 'border-transparent'
                    } ${tipo ? TIPOS[tipo].color : fecha === hoy ? 'bg-vacio' : 'text-tinta-suave'} ${
                      futura && !tipo ? 'opacity-50!' : 'opacity-100!'
                    }`}
                  >
                    {Number(fecha.slice(8))}
                    <span className="text-[0.65rem] leading-tight">{texto}</span>
                  </button>
                )
              })}
            </div>
          </section>

          <ul className="flex flex-wrap justify-between gap-2 text-sm font-bold text-tinta-suave">
            {Object.entries(TIPOS).map(([clave, { nombre, color }]) => (
              <li key={clave} className="flex items-center gap-1.5">
                <span className={`size-3.5 rounded ${color}`} />
                {nombre}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          {feriadosMes.length > 0 && (
            <ul className="rounded-2xl lg:order-last bg-amarillo/60 p-3 text-sm font-semibold">
              {feriadosMes.map((f) => (
                <li key={f.fecha}>
                  {formatear(f.fecha, { day: 'numeric', month: 'long' })}: {f.nombre}
                </li>
              ))}
            </ul>
          )}

          {elegida ? (
            <EditorDia
              key={elegida}
              usuarioId={usuarioId}
              fecha={elegida}
              registro={registros.get(elegida)}
              feriado={feriados.get(elegida)}
              recargar={recargar}
            />
          ) : (
            <p className="text-center text-tinta-suave">Toca un día para marcarlo.</p>
          )}
        </div>
      </div>
    </main>
  )
}
