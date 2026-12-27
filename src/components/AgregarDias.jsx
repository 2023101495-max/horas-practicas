import { useEffect, useRef, useState } from 'react'
import { agregarDias } from '../lib/asistencias'
import { MAXIMO_DIAS, planearCarga } from '../lib/carga'
import { sumarDias } from '../lib/fechas'
import { supabase } from '../lib/supabaseClient'
import { TIPOS } from '../lib/tipos'
import Aviso from './Aviso'
import Campo from './Campo'

const HORAS = { completo: 8, medio: 4, falta: 0 }
const boton = 'rounded-2xl border-2 px-2 py-3 text-sm font-extrabold'

// Ventana para registrar un día o un rango.
// "primeraVez" guarda además la fecha de inicio si el perfil no la tiene.
export default function AgregarDias({ usuarioId, datos, hoy, primeraVez, cerrar, alGuardar }) {
  const ventana = useRef(null)
  const [varios, setVarios] = useState(Boolean(primeraVez))
  const [desde, setDesde] = useState(primeraVez ? (datos.perfil.fecha_inicio ?? '') : hoy)
  const [hasta, setHasta] = useState(primeraVez ? sumarDias(hoy, -1) : hoy)
  const [tipo, setTipo] = useState('completo')
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    ventana.current.showModal()
  }, [])

  const fin = varios ? hasta : desde
  const completo = desde !== '' && fin !== ''
  let problema = ''
  if (completo && fin < desde) problema = '"Hasta" no puede ser anterior a "Desde".'
  else if (completo && fin >= sumarDias(desde, MAXIMO_DIAS))
    problema = 'El rango máximo es de 2 años.'

  const plan =
    completo && !problema
      ? planearCarga({
          desde,
          hasta: fin,
          hoy,
          diasAsistencia: datos.perfil.dias_asistencia,
          feriados: new Set(datos.feriados.map((f) => f.fecha)),
          registradas: new Set(datos.asistencias.map((a) => a.fecha)),
        })
      : null
  const cantidad = plan?.fechas.length ?? 0
  const omitidos = Object.entries(plan?.omitidos ?? {}).filter(([, n]) => n > 0)

  async function guardar(evento) {
    evento.preventDefault()
    setError('')
    setGuardando(true)
    const { data, error } = await agregarDias(usuarioId, plan.fechas, tipo)
    if (error) {
      setError('No se pudo guardar. Inténtalo otra vez.')
      setGuardando(false)
      return
    }
    let mensaje = data.length === 1 ? 'Guardado: 1 día.' : `Guardado: ${data.length} días.`
    if (primeraVez && !datos.perfil.fecha_inicio) {
      const perfil = await supabase
        .from('perfiles')
        .update({ fecha_inicio: desde })
        .eq('id', usuarioId)
      if (perfil.error) mensaje += ' No se guardó la fecha de inicio: ponla en Perfil.'
    }
    await alGuardar(mensaje)
    cerrar()
  }

  return (
    <dialog
      ref={ventana}
      onClose={cerrar}
      aria-labelledby="titulo-agregar"
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl bg-white p-5 text-tinta backdrop:bg-tinta/50"
    >
      <form onSubmit={guardar} className="space-y-4">
        <h2 id="titulo-agregar" className="text-xl font-extrabold">
          Agregar días
        </h2>

        <div className="grid grid-cols-2 gap-2">
          {[
            [false, 'Un día'],
            [true, 'Varios días'],
          ].map(([valor, texto]) => (
            <button
              key={texto}
              type="button"
              aria-pressed={varios === valor}
              onClick={() => setVarios(valor)}
              className={`${boton} border-transparent ${
                varios === valor ? 'bg-primario text-white' : 'bg-lila-suave text-primario'
              }`}
            >
              {texto}
            </button>
          ))}
        </div>

        <Campo
          etiqueta={varios ? 'Desde' : 'Fecha'}
          type="date"
          max={hoy}
          value={desde}
          onChange={(e) => setDesde(e.target.value)}
        />
        {varios && (
          <Campo
            etiqueta="Hasta"
            type="date"
            max={hoy}
            value={hasta}
            onChange={(e) => setHasta(e.target.value)}
          />
        )}

        <div className="grid grid-cols-3 gap-2">
          {Object.keys(HORAS).map((clave) => (
            <button
              key={clave}
              type="button"
              aria-pressed={tipo === clave}
              onClick={() => setTipo(clave)}
              className={`${boton} ${TIPOS[clave].color} ${
                tipo === clave ? 'border-primario' : 'border-transparent'
              }`}
            >
              {TIPOS[clave].nombre}
            </button>
          ))}
        </div>

        {problema && <Aviso>{problema}</Aviso>}
        {plan && (
          <div role="status" className="rounded-2xl bg-vacio p-3 text-sm">
            <p className="font-extrabold">
              Se agregarán {cantidad} {cantidad === 1 ? 'día' : 'días'} ({cantidad * HORAS[tipo]}{' '}
              h).
            </p>
            {omitidos.length > 0 && (
              <p className="text-tinta-suave">
                Se omiten días: {omitidos.map(([motivo, n]) => `${motivo}: ${n}`).join(', ')}.
              </p>
            )}
          </div>
        )}
        {error && <Aviso>{error}</Aviso>}

        <button
          disabled={cantidad === 0 || guardando}
          className="w-full rounded-2xl bg-primario py-3 font-extrabold text-white"
        >
          {guardando ? 'Guardando…' : 'Guardar'}
        </button>
        <button type="button" onClick={cerrar} className="w-full py-2 font-extrabold text-primario">
          Cancelar
        </button>
      </form>
    </dialog>
  )
}
