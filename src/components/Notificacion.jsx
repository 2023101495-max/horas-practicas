import { useEffect } from 'react'

// Aviso flotante sobre el menú. Se cierra solo a los 8 segundos, salvo "fijo".
export default function Notificacion({ texto, deshacer, fijo, cerrar }) {
  useEffect(() => {
    if (fijo) return
    const reloj = setTimeout(cerrar, 8000)
    return () => clearTimeout(reloj)
  }, [texto, fijo, cerrar])

  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-10 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl bg-tinta px-4 py-3 text-sm font-bold text-white shadow-lg md:bottom-6 md:left-60"
    >
      <span>{texto}</span>
      {deshacer && (
        <button onClick={deshacer} className="shrink-0 font-extrabold text-amarillo">
          Deshacer
        </button>
      )}
    </div>
  )
}
