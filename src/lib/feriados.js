import { sumarDias } from './fechas.js'

// Feriados nacionales del Perú con fecha fija, según la ley vigente en 2026.
// Si la ley cambia, se actualiza esta lista.
const FIJOS = [
  ['01-01', 'Año Nuevo'],
  ['05-01', 'Día del Trabajo'],
  ['06-07', 'Batalla de Arica y Día de la Bandera'],
  ['06-29', 'San Pedro y San Pablo'],
  ['07-23', 'Día de la Fuerza Aérea del Perú'],
  ['07-28', 'Fiestas Patrias'],
  ['07-29', 'Fiestas Patrias'],
  ['08-06', 'Batalla de Junín'],
  ['08-30', 'Santa Rosa de Lima'],
  ['10-08', 'Combate de Angamos'],
  ['11-01', 'Día de Todos los Santos'],
  ['12-08', 'Inmaculada Concepción'],
  ['12-09', 'Batalla de Ayacucho'],
  ['12-25', 'Navidad'],
]

// Domingo de Pascua (algoritmo de Meeus para el calendario gregoriano)
export function pascua(anio) {
  const a = anio % 19
  const b = Math.floor(anio / 100)
  const c = anio % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const mes = Math.floor((h + l - 7 * m + 114) / 31)
  const dia = ((h + l - 7 * m + 114) % 31) + 1
  return `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
}

export function feriadosPeru(anio) {
  const domingo = pascua(anio)
  return [
    ...FIJOS.map(([dia, nombre]) => ({ fecha: `${anio}-${dia}`, nombre })),
    { fecha: sumarDias(domingo, -3), nombre: 'Jueves Santo' },
    { fecha: sumarDias(domingo, -2), nombre: 'Viernes Santo' },
  ]
}

const calculados = Array.from({ length: 101 }, (_, i) => feriadosPeru(2000 + i)).flat()

// Junta los calculados con los de la tabla, sin repetir fechas (manda la tabla)
export function unirFeriados(deLaTabla) {
  const porFecha = new Map([...calculados, ...deLaTabla].map((f) => [f.fecha, f.nombre]))
  return [...porFecha]
    .map(([fecha, nombre]) => ({ fecha, nombre }))
    .sort((a, b) => a.fecha.localeCompare(b.fecha))
}
