import { useCallback, useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

async function leer(usuarioId) {
  const [perfil, asistencias, feriados] = await Promise.all([
    supabase
      .from('perfiles')
      .select('nombre, empresa, meta_horas, fecha_inicio, dias_asistencia')
      .eq('id', usuarioId)
      .single(),
    supabase
      .from('asistencias')
      .select('fecha, tipo, horas, nota')
      .eq('usuario_id', usuarioId)
      .order('fecha', { ascending: false }),
    supabase.from('feriados').select('fecha, nombre').order('fecha'),
  ])

  if (perfil.error || asistencias.error || feriados.error) return null
  return { perfil: perfil.data, asistencias: asistencias.data, feriados: feriados.data }
}

// Única lectura de datos: así todas las pantallas muestran los mismos números
export function useDatos(usuarioId) {
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState('')

  const aplicar = useCallback((nuevos) => {
    setError(nuevos ? '' : 'No se pudieron cargar tus datos. Revisa tu conexión.')
    if (nuevos) setDatos(nuevos)
  }, [])

  const recargar = useCallback(() => leer(usuarioId).then(aplicar), [usuarioId, aplicar])

  useEffect(() => {
    leer(usuarioId).then(aplicar)
  }, [usuarioId, aplicar])

  return { datos, error, recargar }
}
