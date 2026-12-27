import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import CargaInicial from './components/CargaInicial'
import MenuInferior from './components/MenuInferior'
import { useEnLinea } from './lib/useEnLinea'
import { useSesion } from './lib/useSesion'
import Bienvenida from './pages/Bienvenida'
import Calendario from './pages/Calendario'
import CrearCuenta from './pages/CrearCuenta'
import Historial from './pages/Historial'
import Ingreso from './pages/Ingreso'
import Inicio from './pages/Inicio'
import Perfil from './pages/Perfil'

const cajaFormulario = 'mx-auto min-h-dvh max-w-md md:flex md:flex-col md:justify-center md:py-8'

export default function App() {
  const sesion = useSesion()
  const enLinea = useEnLinea()
  const { pathname } = useLocation()

  // Cada pantalla empieza desde arriba
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  if (sesion === undefined) {
    return <CargaInicial />
  }

  const sinConexion = !enLinea && (
    <p role="alert" className="mb-4 rounded-2xl bg-amarillo p-3 text-sm font-bold">
      Sin conexión. {sesion ? 'Tu sesión sigue abierta; tus datos necesitan internet.' : ''}
    </p>
  )

  if (!sesion) {
    return (
      <Routes>
        <Route path="/" element={<Bienvenida />} />
        <Route
          path="/ingreso"
          element={
            <div className={cajaFormulario}>
              <Ingreso />
            </div>
          }
        />
        <Route
          path="/crear-cuenta"
          element={
            <div className={cajaFormulario}>
              <CrearCuenta />
            </div>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    )
  }

  return (
    <>
      {/* En el celular se desplaza este contenedor y no la página: así la barra del
          navegador no cambia de tamaño y el menú no se mueve. Desde 768 px se deja
          a la izquierda el espacio del menú lateral (w-56). */}
      <div
        key={pathname}
        className="h-dvh overflow-y-auto overscroll-contain md:h-auto md:min-h-dvh md:overflow-visible md:pl-56"
      >
        <div className="mx-auto max-w-md px-5 pt-8 pb-[calc(8rem+env(safe-area-inset-bottom))] md:max-w-6xl md:px-8 md:pb-10">
          {sinConexion}
          <Routes>
            <Route path="/" element={<Inicio usuarioId={sesion.user.id} />} />
            <Route path="/calendario" element={<Calendario usuarioId={sesion.user.id} />} />
            <Route path="/historial" element={<Historial usuarioId={sesion.user.id} />} />
            <Route path="/perfil" element={<Perfil usuarioId={sesion.user.id} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
      <MenuInferior />
    </>
  )
}
