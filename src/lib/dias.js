// Igual que en la base de datos: 1 = lunes ... 7 = domingo
export const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map(
  (nombre, i) => ({ numero: i + 1, nombre, letra: nombre[0] }),
)
