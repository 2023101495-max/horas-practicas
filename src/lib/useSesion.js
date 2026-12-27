import { useEffect, useState } from 'react'
import { limpiar } from './almacen'
import { leerSesionGuardada } from './sesionGuardada'
import { supabase } from './supabaseClient'

const guardada = () => leerSesionGuardada(supabase.auth.storageKey)

// undefined = todavía revisando, null = sin sesión
export function useSesion() {
  // Si ya hay una sesión guardada, se entra de inmediato
  const [sesion, setSesion] = useState(() => guardada() ?? undefined)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((evento, nueva) => {
      // Sin internet Supabase responde "sin sesión" aunque la conserve guardada
      const actual = evento === 'SIGNED_OUT' ? null : (nueva ?? guardada())
      // Sin sesión no quedan datos en memoria
      if (!actual) limpiar()
      setSesion(actual)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  return sesion
}
