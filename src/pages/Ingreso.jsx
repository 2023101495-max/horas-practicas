import { useState } from 'react'
import { Link } from 'react-router-dom'
import Campo from '../components/Campo'
import Portada from '../components/Portada'
import { mensajeDeError } from '../lib/erroresAuth'
import { supabase } from '../lib/supabaseClient'

export default function Ingreso() {
  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function ingresar(evento) {
    evento.preventDefault()
    setError('')
    setEnviando(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: correo,
      password: clave,
    })
    // Si todo sale bien, App cambia de pantalla sola
    if (error) {
      setError(mensajeDeError(error))
      setEnviando(false)
    }
  }

  return (
    <>
      <Portada />
      <main className="px-5 py-8">
        <h1 className="text-3xl font-extrabold">Practihoras</h1>
        <p className="mt-1 font-semibold text-tinta-suave">
          Registra tus días y mira cuánto te falta.
        </p>

        <form onSubmit={ingresar} className="mt-5 space-y-4">
          <Campo
            etiqueta="Correo"
            type="email"
            autoComplete="email"
            placeholder="tucorreo@ejemplo.com"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
          <Campo
            etiqueta="Contraseña"
            type="password"
            autoComplete="current-password"
            placeholder="Tu contraseña"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
          />
          {error && (
            <p role="alert" className="rounded-2xl bg-rosa-suave p-3 text-sm font-bold">
              {error}
            </p>
          )}
          <button
            disabled={enviando}
            className="w-full rounded-2xl bg-primario py-4 font-extrabold text-white"
          >
            {enviando ? 'Ingresando…' : 'Ingresar'}
          </button>
          <Link
            to="/crear-cuenta"
            className="block rounded-2xl bg-celeste-suave py-4 text-center font-extrabold"
          >
            Crear cuenta
          </Link>
        </form>
      </main>
    </>
  )
}
