import { useTrasDemora } from '../lib/useTrasDemora'

const Hueso = ({ className }) => <div className={`hueso rounded-2xl ${className}`} />
const Tarjeta = ({ className = '', children }) => (
  <div className={`space-y-3 rounded-3xl bg-white p-4 ${className}`}>{children}</div>
)
const repetir = (n, pintar) => Array.from({ length: n }, (_, i) => pintar(i))

// Siluetas con la forma y el tamaño aproximado de cada pantalla
const PANTALLAS = {
  inicio: {
    texto: 'Sumando tus horas…',
    caja: 'md:max-w-xl lg:max-w-none',
    titulo: 'h-24',
    silueta: (
      <>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-4">
            <Hueso className="h-70 rounded-3xl" />
            <Hueso className="h-24 rounded-3xl" />
          </div>
          <div className="space-y-4">
            <Tarjeta>
              <Hueso className="h-6 w-40" />
              <Hueso className="h-21" />
              <Hueso className="h-12" />
            </Tarjeta>
            <Tarjeta>
              <Hueso className="h-6 w-32" />
              <Hueso className="h-18" />
            </Tarjeta>
          </div>
        </div>
      </>
    ),
  },
  calendario: {
    texto: 'Buscando tus días…',
    caja: 'md:max-w-xl',
    titulo: 'h-10',
    silueta: (
      <>
        <Hueso className="h-6 w-72 max-w-full" />
        <Hueso className="h-12" />
        <Tarjeta>
          <Hueso className="mx-auto h-8 w-52" />
          <div className="grid grid-cols-7 gap-1">
            {repetir(35, (i) => (
              <Hueso key={i} className="h-14" />
            ))}
          </div>
        </Tarjeta>
      </>
    ),
  },
  historial: {
    texto: 'Ordenando tus registros…',
    caja: 'md:max-w-2xl lg:max-w-5xl',
    titulo: 'h-9',
    silueta: (
      <>
        <Hueso className="h-12 md:max-w-xs" />
        <Hueso className="h-9" />
        <div className="grid gap-3 lg:grid-cols-2">
          {repetir(6, (i) => (
            <Tarjeta key={i}>
              <Hueso className="h-14" />
            </Tarjeta>
          ))}
        </div>
      </>
    ),
  },
  perfil: {
    texto: 'Cargando tus datos…',
    caja: 'md:max-w-xl lg:max-w-4xl',
    titulo: 'h-9',
    silueta: (
      <>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-4">
            <Hueso className="h-28 rounded-3xl" />
            <Tarjeta>
              {repetir(4, (i) => (
                <Hueso key={i} className="h-8" />
              ))}
            </Tarjeta>
          </div>
          <Tarjeta>
            <Hueso className="h-6 w-36" />
            <Hueso className="h-12" />
          </Tarjeta>
        </div>
      </>
    ),
  },
}

export default function Esqueleto({ pantalla }) {
  const visible = useTrasDemora()
  const { texto, titulo, caja, silueta } = PANTALLAS[pantalla]

  return (
    <main className={`space-y-4 md:mx-auto ${caja}`}>
      <p role="status" className={`flex items-center font-extrabold text-tinta-suave ${titulo}`}>
        {visible ? texto : ''}
      </p>
      {/* Ocupa su sitio desde el inicio para que nada salte */}
      <div aria-hidden="true" className={`space-y-4 ${visible ? '' : 'invisible'}`}>
        {silueta}
      </div>
    </main>
  )
}
