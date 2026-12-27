import { useTrasDemora } from '../lib/useTrasDemora'

const cuadros = ['bg-lila', 'bg-celeste', 'bg-rosa', 'bg-lila', 'bg-celeste', 'bg-rosa']

// Calendario del logo cuyos cuadritos se pintan uno por uno
export default function CargaInicial() {
  const visible = useTrasDemora()

  return (
    <div role="status" className="flex min-h-[70dvh] flex-col items-center justify-center gap-5">
      {visible && (
        <>
          <div aria-hidden="true" className="relative w-24">
            <span className="absolute -top-2 left-5 h-5 w-1.5 rounded-full bg-tinta" />
            <span className="absolute -top-2 right-5 h-5 w-1.5 rounded-full bg-tinta" />
            <div className="overflow-hidden rounded-2xl bg-white">
              <div className="h-6 bg-primario" />
              <div className="grid grid-cols-3 gap-2 p-3">
                {cuadros.map((color, i) => (
                  <span key={i} className="aspect-square rounded-md bg-vacio">
                    <span
                      className={`pinta block size-full rounded-md ${color}`}
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
          <p className="font-extrabold text-tinta-suave">Preparando tus prácticas…</p>
        </>
      )}
    </div>
  )
}
