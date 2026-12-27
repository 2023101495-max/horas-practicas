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
    <nav className="flex shrink-0 gap-1 rounded-t-3xl bg-white px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px] shadow-primario/10 md:fixed md:inset-y-0 md:left-0 md:w-56 md:flex-col md:gap-2 md:overflow-y-auto md:rounded-none md:p-4 md:shadow-lg">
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
