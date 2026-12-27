import { Check, Star, X } from 'lucide-react'

// Ícono de cada tipo: check, medio círculo, X y estrella
export default function IconoTipo({ tipo, size = 16 }) {
  if (tipo === 'medio') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" />
      </svg>
    )
  }
  const Icono = { completo: Check, falta: X, feriado: Star }[tipo]
  return <Icono size={size} strokeWidth={3} aria-hidden="true" />
}
