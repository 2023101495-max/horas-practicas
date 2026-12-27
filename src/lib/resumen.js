import { diaSemana, sumarDias } from './fechas.js'

export const sumarHoras = (asistencias) => asistencias.reduce((suma, a) => suma + a.horas, 0)

export function resumir(asistencias, metaHoras) {
  const horas = sumarHoras(asistencias)
  return {
    horas,
    faltan: Math.max(metaHoras - horas, 0),
    avance: Math.min(horas / metaHoras, 1),
    asistidos: asistencias.filter((a) => a.tipo === 'completo' || a.tipo === 'medio').length,
    faltas: asistencias.filter((a) => a.tipo === 'falta').length,
  }
}

// Supone que los días que faltan serán completos (8 h).
// feriados y registradas son conjuntos (Set) de fechas.
export function fechaEstimada({ faltan, hoy, diasAsistencia, feriados, registradas }) {
  if (faltan <= 0 || diasAsistencia.length === 0) return null

  let pendientes = Math.ceil(faltan / 8)
  let fecha = hoy
  // Tope de 10 años para no quedarse dando vueltas con una meta enorme
  for (let i = 0; i < 3650; i++) {
    const cuenta =
      diasAsistencia.includes(diaSemana(fecha)) && !feriados.has(fecha) && !registradas.has(fecha)
    if (cuenta && --pendientes === 0) return fecha
    fecha = sumarDias(fecha, 1)
  }
  return null
}
