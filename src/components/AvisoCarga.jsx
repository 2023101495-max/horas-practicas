// Fallo al leer los datos (o más de 8 segundos de espera)
export default function AvisoCarga({ recargar }) {
  return (
    <div role="alert" className="space-y-2 rounded-2xl bg-rosa-suave p-4 text-center">
      <p className="text-sm font-bold">No pudimos cargar tu información</p>
      <button
        onClick={recargar}
        className="rounded-xl bg-white px-5 py-2 font-extrabold text-primario"
      >
        Reintentar
      </button>
    </div>
  )
}
