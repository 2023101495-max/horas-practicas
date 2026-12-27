import { useCallback, useState } from 'react'
import { marcarDia, quitarDia } from './almacen'
import { TIPOS } from './tipos'

const FALLO = 'No se pudo guardar. Se dejó como estaba.'

// Marcar o quitar un día, con los avisos "Guardando…", "Guardado" y Deshacer
export function useRegistrarDia(usuarioId) {
  const [aviso, setAviso] = useState(null)
  const cerrarAviso = useCallback(() => setAviso(null), [])

  async function ejecutar(accion, textoExito, fecha, conDeshacer = true) {
    setAviso({ texto: 'Guardando…', fijo: true })
    const { error, anterior, ocupado } = await accion()
    if (ocupado) return
    if (error) return setAviso({ texto: FALLO })
    setAviso({
      texto: textoExito,
      deshacer: conDeshacer
        ? () =>
            ejecutar(
              () =>
                anterior
                  ? marcarDia(usuarioId, fecha, anterior.tipo, anterior.nota)
                  : quitarDia(usuarioId, fecha),
              'Guardado: cambio deshecho',
              fecha,
              false,
            )
        : undefined,
    })
  }

  return {
    aviso,
    cerrarAviso,
    mostrar: setAviso,
    marcar: (fecha, tipo, nota, texto = `Guardado: +${TIPOS[tipo].horas} horas`) =>
      ejecutar(() => marcarDia(usuarioId, fecha, tipo, nota), texto, fecha),
    quitar: (fecha) =>
      ejecutar(() => quitarDia(usuarioId, fecha), 'Guardado: registro quitado', fecha),
  }
}
