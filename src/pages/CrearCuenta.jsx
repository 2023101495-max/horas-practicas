import { useState } from 'react'
import { Link } from 'react-router-dom'
import Aviso from '../components/Aviso'
import Campo from '../components/Campo'
import Portada from '../components/Portada'
import { mensajeDeError } from '../lib/erroresAuth'
import { supabase } from '../lib/supabaseClient'

export default function CrearCuenta() {
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [correo2, setCorreo2] = useState('')
  const [revisarCoincidencia, setRevisarCoincidencia] = useState(false)
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [revisaCorreo, setRevisaCorreo] = useState(false)

  const normalizar = (texto) => texto.trim().toLowerCase()
  const noCoinciden = normalizar(correo) !== normalizar(correo2)

  async function registrar(evento) {
    evento.preventDefault()
    setError('')
    if (noCoinciden) return setRevisarCoincidencia(true)
    setEnviando(true)
    const { data, error } = await supabase.auth.signUp({
      email: correo,
      password: clave,
      options: {
        // La base de datos usa este nombre para crear el perfil
        data: { nombre: nombre.trim() },
        emailRedirectTo: window.location.origin,
      },
    })
    setEnviando(false)
    if (error) setError(mensajeDeError(error))
    // Sin sesión = Supabase pide confirmar el correo
    else if (!data.session) setRevisaCorreo(true)
  }

  return (
    <>
      <Portada />
      <main className="px-5 py-8">
        <h1 className="text-3xl font-extrabold">Crear cuenta</h1>

        {revisaCorreo ? (
          <div className="mt-5 space-y-4">
            <p role="status" className="rounded-2xl bg-celeste-suave p-4 font-bold">
              Revisa tu correo y abre el enlace para confirmar tu cuenta.
            </p>
            <Link
              to="/ingreso"
              className="block rounded-2xl bg-primario py-4 text-center font-extrabold text-white"
            >
              Ir a ingresar
            </Link>
          </div>
        ) : (
          <form onSubmit={registrar} className="mt-5 space-y-4">
            <Campo
              etiqueta="Nombre"
              autoComplete="name"
              placeholder="Tu nombre"
              pattern=".*\S.*"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            <Campo
              etiqueta="Correo"
              type="email"
              autoComplete="email"
              placeholder="tucorreo@ejemplo.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
            <Campo
              etiqueta="Repite tu correo"
              type="email"
              autoComplete="off"
              placeholder="tucorreo@ejemplo.com"
              value={correo2}
              onChange={(e) => setCorreo2(e.target.value)}
              onBlur={() => setRevisarCoincidencia(correo2 !== '')}
            />
            {revisarCoincidencia && noCoinciden && <Aviso>Los correos no coinciden.</Aviso>}
            <Campo
              etiqueta="Contraseña"
              type="password"
              autoComplete="new-password"
              placeholder="Mínimo 6 caracteres"
              minLength={6}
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
              {enviando ? 'Creando…' : 'Crear cuenta'}
            </button>
            <Link to="/ingreso" className="block py-2 text-center font-extrabold text-primario">
              Ya tengo cuenta
            </Link>
          </form>
        )}
      </main>
    </>
  )
}
