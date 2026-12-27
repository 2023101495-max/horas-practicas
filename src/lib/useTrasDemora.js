import { useEffect, useState } from 'react'

// true solo si ya pasaron "ms": así una carga rápida no parpadea
export function useTrasDemora(ms = 300) {
  const [paso, setPaso] = useState(false)
  useEffect(() => {
    const reloj = setTimeout(() => setPaso(true), ms)
    return () => clearTimeout(reloj)
  }, [ms])
  return paso
}
