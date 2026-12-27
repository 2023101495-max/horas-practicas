// Datos del usuario guardados en memoria y compartidos por todas las pantallas.
// Se muestran al instante y se actualizan por detrás.
import { borrarDia, guardarDia } from './asistencias'
import { unirFeriados } from './feriados'
import { supabase } from './supabaseClient'
import { TIPOS } from './tipos'

export const ESPERA_MAXIMA = 8000

const inicial = { usuarioId: null, datos: null, error: false, guardando: null }
let estado = inicial
// Solo se aplica la respuesta de la lectura más reciente
let turno = 0
const oyentes = new Set()

function cambiar(cambios) {
  estado = { ...estado, ...cambios }
  oyentes.forEach((avisar) => avisar())
}

export const suscribir = (avisar) => {
  oyentes.add(avisar)
  return () => oyentes.delete(avisar)
}
export const leerEstado = () => estado

// Devuelve { error } si la petición falla o tarda demasiado
function conTiempo(peticion) {
  let reloj
  const limite = new Promise((resolver) => {
    reloj = setTimeout(() => resolver({ error: new Error('tiempo') }), ESPERA_MAXIMA)
  })
  return Promise.race([Promise.resolve(peticion), limite])
    .catch((error) => ({ error }))
    .finally(() => clearTimeout(reloj))
}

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
  const error = perfil.error || asistencias.error || feriados.error
  if (error) return { error }
  return {
    datos: {
      perfil: perfil.data,
      asistencias: asistencias.data,
      feriados: unirFeriados(feriados.data),
    },
  }
}

export async function cargar(usuarioId) {
  if (estado.usuarioId !== usuarioId) cambiar({ ...inicial, usuarioId })
  else if (estado.error && !estado.datos) cambiar({ error: false })

  const miTurno = ++turno
  const { datos, error } = await conTiempo(leer(usuarioId))
  // Se descarta si llegó tarde o si hay un guardado en curso
  if (miTurno !== turno || estado.guardando) return
  cambiar(error ? { error: true } : { datos, error: false })
}

// Al cerrar sesión no queda nada en memoria
export function limpiar() {
  turno++
  cambiar(inicial)
}

const filaDe = (fecha) => estado.datos?.asistencias.find((a) => a.fecha === fecha)

function ponerFila(fecha, fila) {
  if (!estado.datos) return
  const otras = estado.datos.asistencias.filter((a) => a.fecha !== fecha)
  const asistencias = (fila ? [...otras, fila] : otras).sort((a, b) =>
    b.fecha.localeCompare(a.fecha),
  )
  cambiar({ datos: { ...estado.datos, asistencias } })
}

// Muestra el cambio al momento y, si falla, vuelve a como estaba
async function escribir(usuarioId, fecha, fila, peticion) {
  if (estado.guardando) return { ocupado: true }
  const anterior = filaDe(fecha)
  turno++
  cambiar({ guardando: { fecha, tipo: fila?.tipo ?? null } })
  ponerFila(fecha, fila)

  const { error } = await conTiempo(peticion())
  // Si se cerró la sesión mientras tanto, no se toca nada
  if (estado.usuarioId !== usuarioId) return { error, anterior }
  if (error) ponerFila(fecha, anterior)
  cambiar({ guardando: null })
  cargar(usuarioId)
  return { error, anterior }
}

// Sin "nota" se conserva la que ya tenía el día
export function marcarDia(usuarioId, fecha, tipo, nota) {
  const fila = {
    fecha,
    tipo,
    horas: TIPOS[tipo].horas,
    nota: nota ?? filaDe(fecha)?.nota ?? '',
  }
  return escribir(usuarioId, fecha, fila, () => guardarDia(usuarioId, fecha, tipo, nota))
}

export const quitarDia = (usuarioId, fecha) =>
  escribir(usuarioId, fecha, null, () => borrarDia(usuarioId, fecha))
