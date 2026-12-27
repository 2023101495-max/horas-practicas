import { useCallback, useState } from 'react'
import AvisoCarga from '../components/AvisoCarga'
import EditarPerfil from '../components/EditarPerfil'
import EstadoCarga from '../components/EstadoCarga'
import Notificacion from '../components/Notificacion'
import { DIAS } from '../lib/dias'
import { formatear } from '../lib/fechas'
import { supabase } from '../lib/supabaseClient'
import { useDatos } from '../lib/useDatos'

export default function Perfil({ usuarioId }) {
  const { datos, error, recargar } = useDatos(usuarioId)
  const [editando, setEditando] = useState(false)
  const [guardado, setGuardado] = useState(false)
  const cerrarAviso = useCallback(() => setGuardado(false), [])
  const perfil = datos?.perfil

  if (!perfil) {
    return <EstadoCarga pantalla="perfil" error={error} recargar={recargar} />
  }

  return (
    <main className="space-y-4 md:mx-auto md:max-w-xl lg:max-w-4xl">
      <h1 className="text-3xl font-extrabold">Perfil</h1>
      {error && <AvisoCarga recargar={recargar} />}

      {perfil && editando && (
        <div className="lg:mx-auto lg:max-w-xl">
          <EditarPerfil
            usuarioId={usuarioId}
            perfil={perfil}
            cerrar={() => setEditando(false)}
            recargar={recargar}
            alGuardar={() => setGuardado(true)}
          />
        </div>
      )}

      {perfil && !editando && (
        <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
          <div className="min-w-0 space-y-4">
            <section className="rounded-3xl bg-celeste-suave p-6 wrap-anywhere">
              <h2 className="text-2xl font-extrabold">{perfil.nombre || 'Sin nombre'}</h2>
              <p className="font-semibold text-tinta-suave">{perfil.empresa || 'Sin empresa'}</p>
            </section>

            <dl className="space-y-5 rounded-3xl bg-white p-5">
              {[
                ['Meta de horas', `${perfil.meta_horas} h`],
                [
                  'Fecha de inicio',
                  perfil.fecha_inicio
                    ? formatear(perfil.fecha_inicio, {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })
                    : 'Sin fecha',
                ],
                ['Día completo', '8 h'],
                ['Medio día', '4 h'],
              ].map(([nombre, valor]) => (
                <div key={nombre} className="flex justify-between gap-3">
                  <dt className="font-semibold">{nombre}</dt>
                  <dd className="text-right font-extrabold">{valor}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="min-w-0 space-y-4">
            <section className="space-y-3 rounded-3xl bg-white p-5">
              <h2 className="font-extrabold">Días que asistes</h2>
              <ul className="grid grid-cols-7 gap-1.5">
                {DIAS.map(({ numero, letra, nombre }) => {
                  const activo = perfil.dias_asistencia.includes(numero)
                  return (
                    <li
                      key={numero}
                      aria-label={`${nombre}: ${activo ? 'sí' : 'no'}`}
                      className={`rounded-2xl py-3 text-center font-extrabold ${
                        activo ? 'bg-lila' : 'bg-vacio text-tinta-suave'
                      }`}
                    >
                      {letra}
                    </li>
                  )
                })}
              </ul>
            </section>

            <button
              onClick={() => setEditando(true)}
              className="w-full rounded-2xl bg-primario py-4 font-extrabold text-white"
            >
              Editar mis datos
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => supabase.auth.signOut({ scope: 'local' })}
        className="w-full py-3 font-extrabold text-primario"
      >
        Cerrar sesión
      </button>
      {guardado && <Notificacion texto="Guardado" cerrar={cerrarAviso} />}
    </main>
  )
}
