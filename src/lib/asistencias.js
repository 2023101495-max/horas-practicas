import { supabase } from './supabaseClient'

// Crea o corrige el registro de un día. Nunca se envía "horas": la calcula la base.
// Si no se pasa "nota", se conserva la que ya había.
export function guardarDia(usuarioId, fecha, tipo, nota) {
  const fila = { usuario_id: usuarioId, fecha, tipo }
  if (nota !== undefined) fila.nota = nota
  return supabase.from('asistencias').upsert(fila, { onConflict: 'usuario_id,fecha' })
}

export function borrarDia(usuarioId, fecha) {
  return supabase.from('asistencias').delete().eq('usuario_id', usuarioId).eq('fecha', fecha)
}

// Carga varios días de una vez. Los que ya existen se dejan como están.
export function agregarDias(usuarioId, fechas, tipo) {
  const filas = fechas.map((fecha) => ({ usuario_id: usuarioId, fecha, tipo }))
  return supabase
    .from('asistencias')
    .upsert(filas, { onConflict: 'usuario_id,fecha', ignoreDuplicates: true })
    .select('fecha')
}
