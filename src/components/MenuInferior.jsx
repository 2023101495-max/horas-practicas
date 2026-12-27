import { Calendar, House, List, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const opciones = [
  { ruta: '/', texto: 'Inicio', Icono: House },
  { ruta: '/calendario', texto: 'Calendario', Icono: Calendar },
  { ruta: '/historial', texto: 'Historial', Icono: List },
  { ruta: '/perfil', texto: 'Perfil', Icono: User },
]

export default function MenuInferior() {
  return (
    <nav className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] mx-auto flex max-w-md gap-1 rounded-3xl bg-white p-2 shadow-lg shadow-primario/10 md:inset-y-0 md:right-auto md:left-0 md:mx-0 md:w-56 md:max-w-none md:flex-col md:gap-2 md:overflow-y-auto md:rounded-none md:p-4">
      {opciones.map(({ ruta, texto, Icono }) => (
        <NavLink
          key={ruta}
          to={ruta}
          end
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-xs font-bold md:flex-none md:flex-row md:gap-3 md:px-4 md:py-3 md:text-base ${
              isActive ? 'bg-lila-suave text-primario' : 'text-tinta-suave'
            }`
          }
        >
          <Icono size={22} aria-hidden="true" />
          {texto}
        </NavLink>
      ))}
    </nav>
  )
}
