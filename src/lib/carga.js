import { diaSemana, sumarDias } from './fechas.js'

export const MAXIMO_DIAS = 731 // dos años

// Decide qué fechas entran en una carga de días y por qué se omiten las demás
export function planearCarga({ desde, hasta, hoy, diasAsistencia, feriados, registradas }) {
  const fechas = []
  const omitidos = { futuras: 0, 'que no asistes': 0, feriados: 0, 'ya registrados': 0 }
  let fecha = desde
  for (let i = 0; i < MAXIMO_DIAS && fecha <= hasta; i++) {
    if (fecha > hoy) omitidos.futuras++
    else if (registradas.has(fecha)) omitidos['ya registrados']++
    else if (!diasAsistencia.includes(diaSemana(fecha))) omitidos['que no asistes']++
    else if (feriados.has(fecha)) omitidos.feriados++
    else fechas.push(fecha)
    fecha = sumarDias(fecha, 1)
  }
  return { fechas, omitidos }
}
