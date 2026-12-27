// Las fechas se manejan como texto 'AAAA-MM-DD', igual que en la base de datos.
// Los cálculos se hacen en UTC para que la zona del celular no mueva los días.

export function hoyLima(ahora = new Date()) {
  // 'en-CA' da el formato AAAA-MM-DD
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Lima',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(ahora)
}

const aDate = (fecha) => new Date(`${fecha}T00:00:00Z`)
const aTexto = (date) => date.toISOString().slice(0, 10)

export function sumarDias(fecha, dias) {
  const date = aDate(fecha)
  date.setUTCDate(date.getUTCDate() + dias)
  return aTexto(date)
}

// 1 = lunes ... 7 = domingo
export const diaSemana = (fecha) => aDate(fecha).getUTCDay() || 7

// mes es 'AAAA-MM'
export function sumarMeses(mes, cantidad) {
  const date = aDate(`${mes}-01`)
  date.setUTCMonth(date.getUTCMonth() + cantidad)
  return aTexto(date).slice(0, 7)
}

export function diasDelMes(mes) {
  const total = Number(sumarDias(`${sumarMeses(mes, 1)}-01`, -1).slice(8))
  return Array.from({ length: total }, (_, i) => `${mes}-${String(i + 1).padStart(2, '0')}`)
}

export const formatear = (fecha, opciones) =>
  new Intl.DateTimeFormat('es-PE', { ...opciones, timeZone: 'UTC' }).format(aDate(fecha))

export const mayuscula = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1)

export const nombreMes = (mes) =>
  `${mayuscula(formatear(`${mes}-01`, { month: 'long' }))} ${mes.slice(0, 4)}`
