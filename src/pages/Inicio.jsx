import { useState } from 'react'
import Aviso from '../components/Aviso'
import Circulo from '../components/Circulo'
import EstadoCarga from '../components/EstadoCarga'
import { guardarDia } from '../lib/asistencias'
import { diaSemana, formatear, hoyLima, mayuscula, sumarDias } from '../lib/fechas'
import { fechaEstimada, resumir } from '../lib/resumen'
import { TIPOS } from '../lib/tipos'
import { useDatos } from '../lib/useDatos'
import { useHoy } from '../lib/useHoy'

const botonesHoy = [
  { tipo: 'completo', texto: 'Completo', horas: 8, color: 'bg-lila-suave' },
  { tipo: 'medio', texto: 'Medio día', horas: 4, color: 'bg-celeste-suave' },
  { tipo: 'falta', texto: 'Falté', horas: 0, color: 'bg-rosa-suave' },
]

export default function Inicio({ usuarioId }) {
  const hoy = useHoy()
  const { datos, error, recargar } = useDatos(usuarioId)
  const [guardando, setGuardando] = useState(false)
  const [errorGuardar, setErrorGuardar] = useState('')

  if (!datos) return <EstadoCarga error={error} recargar={recargar} />

  const { perfil, asistencias } = datos
  const registros = new Map(asistencias.map((a) => [a.fecha, a]))
  const feriados = new Set(datos.feriados.map((f) => f.fecha))
  const { horas, faltan, avance, asistidos, faltas } = resumir(asistencias, perfil.meta_horas)
  const termino = fechaEstimada({
    faltan,
    hoy,
    diasAsistencia: perfil.dias_asistencia,
    feriados,
    registradas: new Set(registros.keys()),
  })
  const registroHoy = registros.get(hoy)

  const lunes = sumarDias(hoy, 1 - diaSemana(hoy))
  const semana = Array.from({ length: 7 }, (_, i) => sumarDias(lunes, i)).filter(
    (f) => perfil.dias_asistencia.includes(diaSemana(f)) || registros.has(f),
  )

  async function marcarHoy(tipo) {
    setGuardando(true)
    setErrorGuardar('')
    // Sin "nota": si hoy ya tenía una, se conserva
    const { error } = await guardarDia(usuarioId, hoyLima(), tipo)
    if (error) setErrorGuardar('No se pudo guardar. Inténtalo otra vez.')
    else await recargar()
    setGuardando(false)
  }

  return (
    <main className="space-y-4 md:mx-auto md:max-w-xl lg:max-w-none">
      <header>
        <p className="font-bold text-tinta-suave">
          {mayuscula(formatear(hoy, { weekday: 'long', day: 'numeric', month: 'long' })).replace(
            ',',
            '',
          )}
        </p>
        <h1 className="text-3xl font-extrabold">Mis prácticas</h1>
      </header>
      {error && <Aviso>{error}</Aviso>}

      <div className="grid gap-4 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:items-start xl:grid-cols-3 xl:grid-rows-none">
        <div className="min-w-0 space-y-4 lg:row-span-2 xl:row-span-1">
          <section className="space-y-4 rounded-3xl bg-lila p-5 text-center">
            <Circulo avance={avance} horas={horas} meta={perfil.meta_horas} />
            <p className="text-lg font-semibold">
              {faltan === 0 ? (
                <b>¡Completaste tus horas!</b>
              ) : termino ? (
                <>
                  Terminarías el{' '}
                  <b>
                    {formatear(termino, {
                      day: 'numeric',
                      month: 'long',
                      // El año solo se muestra si está lejos y podría confundir
                      ...(termino > sumarDias(hoy, 300) && { year: 'numeric' }),
                    })}
                  </b>
                </>
              ) : (
                'Elige en Perfil los días que asistes.'
              )}
            </p>
          </section>

          <div className="grid grid-cols-3 gap-3">
            {[
              [faltan, 'horas faltan', 'bg-white'],
              [asistidos, 'días asistidos', 'bg-celeste-suave'],
              [faltas, faltas === 1 ? 'falta' : 'faltas', 'bg-rosa-suave'],
            ].map(([valor, texto, color]) => (
              <div key={texto} className={`rounded-3xl p-4 ${color}`}>
                <p className="text-2xl font-extrabold">{valor}</p>
                <p className="text-sm font-bold text-tinta-suave">{texto}</p>
              </div>
            ))}
          </div>
        </div>

        <section className="min-w-0 space-y-3 rounded-3xl bg-white p-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-extrabold">¿Viniste hoy?</h2>
            <span className="text-sm font-bold text-tinta-suave">
              {registroHoy
                ? TIPOS[registroHoy.tipo].titulo
                : feriados.has(hoy)
                  ? 'Hoy es feriado'
                  : 'Sin registrar'}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {botonesHoy.map((b) => (
              <button
                key={b.tipo}
                disabled={guardando}
                onClick={() => marcarHoy(b.tipo)}
                aria-pressed={registroHoy?.tipo === b.tipo}
                className={`rounded-2xl border-2 py-4 ${b.color} ${
                  registroHoy?.tipo === b.tipo ? 'border-primario' : 'border-transparent'
                }`}
              >
                <span className="block font-extrabold">{b.texto}</span>
                <span className="text-sm font-bold">{b.horas} horas</span>
              </button>
            ))}
          </div>
          {errorGuardar && <Aviso>{errorGuardar}</Aviso>}
        </section>

        <section className="min-w-0 space-y-3 rounded-3xl bg-white p-4">
          <h2 className="text-lg font-extrabold">Esta semana</h2>
          <ul className="flex gap-1.5 text-center">
            {semana.map((fecha) => {
              const tipo = registros.get(fecha)?.tipo ?? (feriados.has(fecha) ? 'feriado' : null)
              const texto = !tipo
                ? fecha === hoy
                  ? 'Hoy'
                  : '–'
                : tipo === 'feriado'
                  ? 'Feriado'
                  : TIPOS[tipo].corto
              return (
                <li key={fecha} className="min-w-0 flex-1">
                  <span
                    className={`block rounded-2xl py-3 text-xs font-extrabold ${tipo ? TIPOS[tipo].color : 'bg-vacio'}`}
                  >
                    {texto}
                  </span>
                  <span className="text-xs font-bold text-tinta-suave">
                    {mayuscula(formatear(fecha, { weekday: 'short' })).replace('.', '')}{' '}
                    <span className={semana.length > 5 ? 'block' : undefined}>
                      {Number(fecha.slice(8))}
                    </span>
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </main>
  )
}
