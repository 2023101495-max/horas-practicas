import { useLocation } from 'react-router-dom'
import AvisoCarga from './AvisoCarga'
import CargaInicial from './CargaInicial'
import Esqueleto from './Esqueleto'

// Lo que se ve mientras todavía no hay datos
export default function EstadoCarga({ pantalla, error, recargar }) {
  // "default" es la primera pantalla al abrir la app
  const alAbrir = useLocation().key === 'default'

  if (error) return <AvisoCarga recargar={recargar} />
  return alAbrir ? <CargaInicial /> : <Esqueleto pantalla={pantalla} />
}
