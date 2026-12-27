import { useCallback, useEffect, useSyncExternalStore } from 'react'
import { cargar, leerEstado, suscribir } from './almacen'

// Única lectura de datos: así todas las pantallas muestran los mismos números
export function useDatos(usuarioId) {
  const estado = useSyncExternalStore(suscribir, leerEstado)
  const esMio = estado.usuarioId === usuarioId
  const recargar = useCallback(() => cargar(usuarioId), [usuarioId])

  // Al entrar a una pantalla y al volver el internet se actualiza por detrás
  useEffect(() => {
    recargar()
    window.addEventListener('online', recargar)
    return () => window.removeEventListener('online', recargar)
  }, [recargar])

  return {
    datos: esMio ? estado.datos : null,
    error: esMio && estado.error,
    guardando: esMio ? estado.guardando : null,
    recargar,
  }
}
