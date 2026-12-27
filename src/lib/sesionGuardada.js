// Lee la sesión que Supabase dejó en el dispositivo, sin usar internet.
// Sirve para no sacar al usuario cuando no se puede renovar por falta de conexión:
// si la sesión ya no vale, Supabase la borra y avisa con SIGNED_OUT.
export function leerSesionGuardada(clave, almacen = globalThis.localStorage) {
  try {
    const sesion = JSON.parse(almacen.getItem(clave))
    return sesion?.refresh_token && sesion.user?.id ? sesion : null
  } catch {
    return null
  }
}
