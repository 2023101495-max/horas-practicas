import { useState } from 'react'
import { DIAS } from '../lib/dias'
import { supabase } from '../lib/supabaseClient'
import Aviso from './Aviso'
import Campo from './Campo'

export default function EditarPerfil({ usuarioId, perfil, cerrar, recargar, alGuardar }) {
  const [nombre, setNombre] = useState(perfil.nombre)
  const [empresa, setEmpresa] = useState(perfil.empresa)
  const [meta, setMeta] = useState(String(perfil.meta_horas))
  const [inicio, setInicio] = useState(perfil.fecha_inicio ?? '')
  const [dias, setDias] = useState(perfil.dias_asistencia)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  const alternarDia = (numero) =>
    setDias((actuales) =>
      actuales.includes(numero)
        ? actuales.filter((d) => d !== numero)
        : [...actuales, numero].sort(),
    )

  async function guardar(evento) {
    evento.preventDefault()
    if (dias.length === 0) return setError('Elige al menos un día.')
    setError('')
    setGuardando(true)
    // .select().single() confirma que de verdad se actualizó una fila
    const { error } = await supabase
      .from('perfiles')
      .update({
        nombre: nombre.trim(),
        empresa: empresa.trim(),
        meta_horas: Number(meta),
        fecha_inicio: inicio || null,
        dias_asistencia: dias,
      })
      .eq('id', usuarioId)
      .select('id')
      .single()
    if (error) {
      setError('No se pudo guardar. Revisa los datos e inténtalo otra vez.')
      setGuardando(false)
      return
    }
    await recargar()
    alGuardar()
    cerrar()
  }

  return (
    <form onSubmit={guardar} className="space-y-4 rounded-3xl bg-white p-5">
      <Campo
        etiqueta="Nombre"
        pattern=".*\S.*"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <Campo
        etiqueta="Empresa"
        required={false}
        value={empresa}
        onChange={(e) => setEmpresa(e.target.value)}
      />
      <Campo
        etiqueta="Meta de horas"
        type="number"
        min="1"
        max="10000"
        step="1"
        value={meta}
        onChange={(e) => setMeta(e.target.value)}
      />
      <Campo
        etiqueta="Fecha de inicio"
        type="date"
        required={false}
        value={inicio}
        onChange={(e) => setInicio(e.target.value)}
      />

      <fieldset>
        <legend className="mb-2 text-sm font-extrabold">Días que asistes</legend>
        <div className="grid grid-cols-7 gap-1.5">
          {DIAS.map(({ numero, letra, nombre }) => (
            <button
              key={numero}
              type="button"
              aria-label={nombre}
              aria-pressed={dias.includes(numero)}
              onClick={() => alternarDia(numero)}
              className={`rounded-2xl py-3 font-extrabold ${
                dias.includes(numero) ? 'bg-lila' : 'bg-vacio text-tinta-suave'
              }`}
            >
              {letra}
            </button>
          ))}
        </div>
      </fieldset>

      {error && <Aviso>{error}</Aviso>}

      <button
        disabled={guardando}
        className="w-full rounded-2xl bg-primario py-3 font-extrabold text-white"
      >
        {guardando ? 'Guardando…' : 'Guardar cambios'}
      </button>
      <button type="button" onClick={cerrar} className="w-full py-2 font-extrabold text-primario">
        Cancelar
      </button>
    </form>
  )
}
