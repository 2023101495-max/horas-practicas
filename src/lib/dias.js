// Los números son los de la base de datos (1 = lunes ... 7 = domingo).
// El orden de esta lista es solo visual: la semana se muestra desde el domingo.
export const DIAS = [
  [7, 'Domingo'],
  [1, 'Lunes'],
  [2, 'Martes'],
  [3, 'Miércoles'],
  [4, 'Jueves'],
  [5, 'Viernes'],
  [6, 'Sábado'],
].map(([numero, nombre]) => ({ numero, nombre, letra: nombre[0], corto: nombre.slice(0, 3) }))
