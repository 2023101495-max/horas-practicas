const casillas = ['bg-lila', 'bg-lila', 'bg-celeste', 'bg-rosa', 'bg-lila', 'bg-amarillo']

// Cabecera lila con el dibujo del calendario
export default function Portada() {
  return (
    <div
      aria-hidden="true"
      className="flex justify-center rounded-b-[2.75rem] bg-lila pt-12 pb-14 md:rounded-t-[2.75rem]"
    >
      <div className="relative w-36">
        <span className="absolute -top-4 left-8 h-8 w-2 rounded-full bg-tinta" />
        <span className="absolute -top-4 right-8 h-8 w-2 rounded-full bg-tinta" />
        <div className="overflow-hidden rounded-3xl bg-white">
          <div className="h-9 bg-primario" />
          <div className="grid grid-cols-3 gap-3 p-4">
            {casillas.map((color, i) => (
              <span key={i} className={`aspect-square rounded-lg ${color}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
