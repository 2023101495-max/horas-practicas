import { useState } from 'react'
import { borrarDia, guardarDia } from '../lib/asistencias'
import { formatear, hoyLima, mayuscula } from '../lib/fechas'
import { TIPOS } from '../lib/tipos'
import Aviso from './Aviso'

export default function EditorDia({ usuarioId, fecha, registro, feriado, recargar }) {
  const [tipo, setTipo] = useState(registro?.tipo ?? '')
  const [nota, setNota] = useState(registro?.nota ?? '')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [ocupado, setOcupado] = useState(false)

  async function ejecutar(accion, textoExito) {
    setError('')
    setMensaje('')
    setOcupado(true)
    const { error } = await accion()
    if (error) setError('No se pudo completar. Inténtalo otra vez.')
    else {
      await recargar()
      setMensaje(textoExito)
    }
    setOcupado(false)
    return !error
  }

  function guardar(evento) {
    evento.preventDefault()
    if (fecha > hoyLima()) return setError('No puedes marcar fechas futuras.')
    ejecutar(() => guardarDia(usuarioId, fecha, tipo, nota.trim()), 'Guardado.')
  }

  async function borrar() {
    if (!window.confirm('¿Borrar el registro de este día?')) return
    if (await ejecutar(() => borrarDia(usuarioId, fecha), 'Registro borrado.')) {
      setTipo('')
      setNota('')
    }
  }

  return (
    <form onSubmit={guardar} className="space-y-3 rounded-3xl bg-white p-5">
      <h2 className="text-lg font-extrabold">
        {mayuscula(formatear(fecha, { weekday: 'long', day: 'numeric' }))}
      </h2>
      {feriado && <p className="text-sm font-bold text-tinta-suave">Feriado: {feriado}</p>}

      <div className="grid grid-cols-4 gap-2">
        {Object.entries(TIPOS).map(([clave, { nombre, color }]) => (
          <button
            key={clave}
            type="button"
            aria-pressed={tipo === clave}
            onClick={() => setTipo(clave)}
            className={`rounded-2xl border-2 px-1 py-3 text-xs font-extrabold ${color} ${
              tipo === clave ? 'border-primario' : 'border-transparent'
            }`}
          >
            {nombre}
          </button>
        ))}
      </div>

      <label className="block">
        <span className="mb-1 block text-sm font-bold text-tinta-suave">Nota o motivo</span>
        <input
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          maxLength={200}
          placeholder="Qué hiciste o por qué faltaste"
          className="w-full rounded-2xl border-2 border-lila px-4 py-3 outline-none focus:border-primario"
        />
      </label>

      {error && <Aviso>{error}</Aviso>}
      {mensaje && (
        <p role="status" className="text-center text-sm font-bold text-primario">
          {mensaje}
        </p>
      )}

      <button
        disabled={!tipo || ocupado}
        className="w-full rounded-2xl bg-primario py-3 font-extrabold text-white"
      >
        Guardar
      </button>
      {registro && (
        <button
          type="button"
          disabled={ocupado}
          onClick={borrar}
          className="w-full py-2 font-extrabold text-primario"
        >
          Borrar registro
        </button>
      )}
    </form>
  )
}
