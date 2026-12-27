import { useEffect, useState } from 'react'
import { hoyLima } from './fechas'

// "Hoy" en Perú. Se actualiza solo aunque la app quede abierta pasada la medianoche.
export function useHoy() {
  const [hoy, setHoy] = useState(() => hoyLima())

  useEffect(() => {
    const revisar = () => setHoy(hoyLima())
    const reloj = setInterval(revisar, 60_000)
    document.addEventListener('visibilitychange', revisar)
    return () => {
      clearInterval(reloj)
      document.removeEventListener('visibilitychange', revisar)
    }
  }, [])

  return hoy
}
