import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { formatear, mayuscula } from '../lib/fechas'
import { ubicar } from '../lib/posicion'
import { TIPOS } from '../lib/tipos'
import IconoTipo from './IconoTipo'

// Espacio libre de la pantalla, sin contar el menú ni el teclado
function limitesLibres() {
  const vista = window.visualViewport
  const menu = document.querySelector('nav')?.getBoundingClientRect()
  const lateral = menu && menu.height > menu.width
  const limites = {
    arriba: 8,
    abajo: (vista ? vista.offsetTop + vista.height : window.innerHeight) - 8,
    izquierda: lateral ? menu.right + 8 : 8,
    derecha: document.documentElement.clientWidth - 8,
  }
  if (menu && !lateral) limites.abajo = Math.min(limites.abajo, menu.top - 8)
  return limites
}

export default function VentanaDia({
  ancla,
  fecha,
  registro,
  feriado,
  ocupado,
  marcar,
  quitar,
  cerrar,
}) {
  const ventana = useRef(null)
  const [lugar, setLugar] = useState(null)
  const [nota, setNota] = useState(registro?.nota ?? '')
  const [conNota, setConNota] = useState(Boolean(registro?.nota))
  const notaCambiada = nota.trim() !== (registro?.nota ?? '')

  useLayoutEffect(() => {
    const colocar = () => {
      const { offsetWidth, scrollHeight } = ventana.current
      setLugar(
        ubicar(ancla.getBoundingClientRect(), offsetWidth, scrollHeight + 2, limitesLibres()),
      )
    }
    colocar()
    window.addEventListener('resize', colocar)
    window.addEventListener('scroll', colocar, true)
    window.visualViewport?.addEventListener('resize', colocar)
    return () => {
      window.removeEventListener('resize', colocar)
      window.removeEventListener('scroll', colocar, true)
      window.visualViewport?.removeEventListener('resize', colocar)
    }
  }, [ancla, conNota])

  // Escape cierra; al cerrar, el foco vuelve al día
  useEffect(() => {
    const tecla = (e) => e.key === 'Escape' && cerrar()
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  }, [cerrar])

  useEffect(() => {
    const caja = ventana.current
    const opcion = caja.querySelector('[aria-pressed="true"]') ?? caja.querySelector('button')
    opcion.focus({ preventScroll: true })
    return () => ancla.focus({ preventScroll: true })
  }, [ancla])

  // Solo se envía la nota si se cambió; así no se borra al cambiar el tipo
  const elegir = (tipo) => {
    marcar(fecha, tipo, notaCambiada ? nota.trim() : undefined)
    cerrar()
  }

  return createPortal(
    <>
      <div className="fixed inset-0 z-20" onClick={cerrar} aria-hidden="true" />
      <div
        ref={ventana}
        role="dialog"
        aria-label={formatear(fecha, { weekday: 'long', day: 'numeric', month: 'long' })}
        style={lugar ?? { top: 0, left: 0, visibility: 'hidden' }}
        className="fixed z-30 w-64 space-y-2 overflow-y-auto rounded-3xl border-2 border-lila bg-white p-3 text-tinta shadow-xl"
      >
        <p className="px-1 text-sm font-extrabold">
          {mayuscula(formatear(fecha, { weekday: 'long', day: 'numeric' }))}
          {feriado && <span className="block text-xs text-tinta-suave">Feriado: {feriado}</span>}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(TIPOS).map(([clave, { nombre, horas, color }]) => (
            <button
              key={clave}
              disabled={ocupado}
              aria-pressed={registro?.tipo === clave}
              onClick={() => elegir(clave)}
              className={`flex flex-col items-center gap-0.5 rounded-2xl border-2 px-1 py-2 text-xs font-extrabold ${color} ${
                registro?.tipo === clave ? 'border-primario' : 'border-transparent'
              }`}
            >
              <IconoTipo tipo={clave} size={18} />
              {nombre}
              {horas > 0 && <span>{horas} h</span>}
            </button>
          ))}
        </div>

        {conNota ? (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!registro || !notaCambiada || ocupado) return
              marcar(fecha, registro.tipo, nota.trim(), 'Guardado')
              cerrar()
            }}
            className="space-y-2"
          >
            <input
              aria-label="Nota"
              autoFocus={!registro?.nota}
              value={nota}
              maxLength={200}
              onChange={(e) => setNota(e.target.value)}
              placeholder="Nota (opcional)"
              className="w-full rounded-xl border-2 border-lila px-3 py-2 text-sm outline-none focus:border-primario"
            />
            {registro ? (
              <button
                disabled={!notaCambiada || ocupado}
                className="w-full rounded-xl bg-primario py-2 text-sm font-extrabold text-white"
              >
                {ocupado ? 'Guardando…' : 'Guardar nota'}
              </button>
            ) : (
              <p className="px-1 text-xs font-semibold text-tinta-suave">
                Se guarda al elegir el tipo.
              </p>
            )}
          </form>
        ) : (
          <button
            onClick={() => setConNota(true)}
            className="w-full py-1 text-sm font-extrabold text-primario"
          >
            Agregar nota
          </button>
        )}

        {registro && (
          <button
            disabled={ocupado}
            onClick={() => {
              quitar(fecha)
              cerrar()
            }}
            className="w-full py-1 text-sm font-extrabold text-primario"
          >
            Quitar registro
          </button>
        )}
      </div>
    </>,
    document.body,
  )
}
