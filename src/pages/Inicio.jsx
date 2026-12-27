import { Plus } from 'lucide-react'
import { useState } from 'react'
import AgregarDias from '../components/AgregarDias'
import AvisoCarga from '../components/AvisoCarga'
import Circulo from '../components/Circulo'
import EstadoCarga from '../components/EstadoCarga'
import Notificacion from '../components/Notificacion'
import { DIAS } from '../lib/dias'
import { diaSemana, formatear, hoyLima, mayuscula, sumarDias } from '../lib/fechas'
import { fechaEstimada, resumir } from '../lib/resumen'
import { TIPOS } from '../lib/tipos'
import { useDatos } from '../lib/useDatos'
import { useHoy } from '../lib/useHoy'
import { useRegistrarDia } from '../lib/useRegistrarDia'

const botonesHoy = [
  { tipo: 'completo', texto: 'Completo', horas: 8, color: 'bg-lila-suave' },
  { tipo: 'medio', texto: 'Medio día', horas: 4, color: 'bg-celeste-suave' },
  { tipo: 'falta', texto: 'Falté', horas: 0, color: 'bg-rosa-suave' },
]

export default function Inicio({ usuarioId }) {
  const hoy = useHoy()
  const { datos, error, guardando, recargar } = useDatos(usuarioId)
  const { aviso, cerrarAviso, mostrar, marcar } = useRegistrarDia(usuarioId)
  // null = cerrada; si no, indica si es la carga de la primera vez
  const [agregando, setAgregando] = useState(null)
  const claveYaEmpezo = `sin-empezar-${usuarioId}`
  const [aunNoEmpieza, setAunNoEmpieza] = useState(
    () => localStorage.getItem(claveYaEmpezo) === '1',
  )

  if (!datos) return <EstadoCarga pantalla="inicio" error={error} recargar={recargar} />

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

  // Semana de domingo a sábado (solo cambia el orden en pantalla)
  const domingo = sumarDias(hoy, -(diaSemana(hoy) % 7))
  const semana = DIAS.map((_, i) => sumarDias(domingo, i)).filter(
    (f) => perfil.dias_asistencia.includes(diaSemana(f)) || registros.has(f),
  )

  // Sin "nota": si hoy ya tenía una, se conserva
  const marcarHoy = (tipo) => marcar(hoyLima(), tipo)

  return (
    <main className="space-y-4 md:mx-auto md:max-w-xl lg:max-w-none">
      <header>
        <h1 className="font-bold text-tinta-suave">Practihoras</h1>
        <p className="text-4xl leading-tight font-extrabold md:text-5xl">
          {mayuscula(formatear(hoy, { weekday: 'long' }))} {Number(hoy.slice(8))}
        </p>
        <p className="text-lg font-bold text-tinta-suave">
          de {formatear(hoy, { month: 'long' }).toLowerCase()} de {hoy.slice(0, 4)}
        </p>
      </header>
      {error && <AvisoCarga recargar={recargar} />}

      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <div className="min-w-0 space-y-4">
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

        {/* En laptop esta es la columna derecha */}
        <div className="min-w-0 space-y-4">
          {asistencias.length === 0 && !aunNoEmpieza && (
            <section className="space-y-3 rounded-3xl bg-amarillo p-4">
              <h2 className="text-lg font-extrabold">¿Ya empezaste tus prácticas?</h2>
              <p className="text-sm font-semibold">Puedes cargar de una vez los días anteriores.</p>
              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  onClick={() => setAgregando({ primeraVez: true })}
                  className="rounded-2xl bg-primario py-3 font-extrabold text-white"
                >
                  Sí, cargar días
                </button>
                <button
                  onClick={() => {
                    localStorage.setItem(claveYaEmpezo, '1')
                    setAunNoEmpieza(true)
                  }}
                  className="rounded-2xl bg-white py-3 font-extrabold text-primario"
                >
                  Todavía no
                </button>
              </div>
            </section>
          )}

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
                  disabled={Boolean(guardando)}
                  onClick={() => marcarHoy(b.tipo)}
                  aria-pressed={registroHoy?.tipo === b.tipo}
                  className={`rounded-2xl border-2 py-4 ${b.color} ${
                    registroHoy?.tipo === b.tipo ? 'border-primario' : 'border-transparent'
                  }`}
                >
                  <span className="block font-extrabold">
                    {guardando?.fecha === hoy && guardando.tipo === b.tipo ? 'Guardando…' : b.texto}
                  </span>
                  <span className="text-sm font-bold">{b.horas} horas</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => setAgregando({ primeraVez: false })}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-lila-suave py-3 font-extrabold text-primario"
            >
              <Plus size={18} aria-hidden="true" />
              Agregar días
            </button>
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
      </div>

      {agregando && (
        <AgregarDias
          usuarioId={usuarioId}
          datos={datos}
          hoy={hoy}
          primeraVez={agregando.primeraVez}
          cerrar={() => setAgregando(null)}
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
