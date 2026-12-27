import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { supabase } from './lib/supabaseClient'
import MenuInferior from './components/MenuInferior'
import Calendario from './pages/Calendario'
import CrearCuenta from './pages/CrearCuenta'
import Historial from './pages/Historial'
import Ingreso from './pages/Ingreso'
import Inicio from './pages/Inicio'
import Perfil from './pages/Perfil'

export default function App() {
  // undefined = todavía revisando, null = sin sesión
  const [sesion, setSesion] = useState(undefined)

  useEffect(() => {
    // Avisa al abrir la app y cada vez que alguien entra o sale
    const { data } = supabase.auth.onAuthStateChange((_evento, nuevaSesion) => {
      setSesion(nuevaSesion)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  if (sesion === undefined) {
    return <p className="p-10 text-center text-tinta-suave">Cargando…</p>
  }

  if (!sesion) {
    return (
      <div className="mx-auto min-h-dvh max-w-md md:flex md:flex-col md:justify-center md:py-8">
        <Routes>
          <Route path="/ingreso" element={<Ingreso />} />
          <Route path="/crear-cuenta" element={<CrearCuenta />} />
          <Route path="*" element={<Navigate to="/ingreso" replace />} />
        </Routes>
      </div>
    )
  }

  // Desde 768 px se deja a la izquierda el espacio del menú lateral (w-56)
  return (
    <div className="min-h-dvh md:pl-56">
      <div className="mx-auto max-w-md px-5 pt-8 pb-32 md:max-w-6xl md:px-8 md:pb-10">
        <Routes>
          <Route path="/" element={<Inicio usuarioId={sesion.user.id} />} />
          <Route path="/calendario" element={<Calendario usuarioId={sesion.user.id} />} />
          <Route path="/historial" element={<Historial usuarioId={sesion.user.id} />} />
          <Route path="/perfil" element={<Perfil usuarioId={sesion.user.id} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <MenuInferior />
    </div>
  )
}
