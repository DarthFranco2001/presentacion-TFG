import { useEffect, useState } from 'react'

export default function useFotograma(ultimo: number, listo = true) {
  const [fotograma, mostrar] = useState(0)
  useEffect(() => {
    if (!listo) return
    const movimiento = window.matchMedia('(prefers-reduced-motion: reduce)')
    let solicitud = 0
    function iniciar() {
      cancelAnimationFrame(solicitud)
      if (movimiento.matches) {
        mostrar(ultimo)
        return
      }
      const inicio = performance.now()
      function avanzar(ahora: number) {
        const indice = Math.min(ultimo, Math.max(0, Math.floor((ahora - inicio - 950) / 100)))
        mostrar(indice)
        if (indice < ultimo) solicitud = requestAnimationFrame(avanzar)
      }
      solicitud = requestAnimationFrame(avanzar)
    }
    iniciar()
    movimiento.addEventListener('change', iniciar)
    return () => {
      cancelAnimationFrame(solicitud)
      movimiento.removeEventListener('change', iniciar)
    }
  }, [listo, ultimo])

  return fotograma
}
