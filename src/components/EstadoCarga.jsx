import Aviso from './Aviso'

export default function EstadoCarga({ error, recargar }) {
  if (!error) return <p className="text-tinta-suave">Cargando…</p>
  return (
    <div className="space-y-3">
      <Aviso>{error}</Aviso>
      <button onClick={recargar} className="w-full py-2 font-extrabold text-primario">
        Reintentar
      </button>
    </div>
  )
}
