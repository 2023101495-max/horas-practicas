import { useSyncExternalStore } from 'react'

function suscribir(avisar) {
  window.addEventListener('online', avisar)
  window.addEventListener('offline', avisar)
  return () => {
    window.removeEventListener('online', avisar)
    window.removeEventListener('offline', avisar)
  }
}

export const useEnLinea = () => useSyncExternalStore(suscribir, () => navigator.onLine)
