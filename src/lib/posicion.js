// Coloca la ventana debajo del día, o encima si no cabe, sin salirse de "limites"
export function ubicar(ancla, ancho, alto, limites, margen = 6) {
  const altoMaximo = limites.abajo - limites.arriba
  const altoReal = Math.min(alto, altoMaximo)
  const entre = (v, min, max) => Math.min(Math.max(v, min), Math.max(min, max))

  let top = ancla.bottom + margen
  if (top + altoReal > limites.abajo) top = ancla.top - margen - altoReal
  return {
    top: entre(top, limites.arriba, limites.abajo - altoReal),
    left: entre(
      ancla.left + ancla.width / 2 - ancho / 2,
      limites.izquierda,
      limites.derecha - ancho,
    ),
    maxHeight: altoMaximo,
  }
}
