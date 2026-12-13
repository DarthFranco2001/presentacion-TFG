import { useEffect, useState } from 'react'
import receptores from './receptores.json'

const atlas = import.meta.env.BASE_URL + 'figuras/januspa/ondas-840.png'

export default function PresionAcustica({ recepcion }: { recepcion: boolean }) {
  const ultimo = recepcion ? receptores[0].muestras.length - 1 : 31
  const [fotograma, mostrar] = useState(0)
  const [listo, preparar] = useState(false)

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

  return (
    <g>
      <svg x="160" y="0" width="640" height="570" overflow="hidden"
        viewBox={`${(fotograma % 8) * 320} ${Math.floor(fotograma / 8) * 285} 320 285`}>
        <image className="ondas-signos" href={import.meta.env.BASE_URL + 'figuras/januspa/ondas-840-signos.png'}
          width="2560" height="2280" />
        <image className="ondas-color" href={atlas} width="2560" height="2280" onLoad={() => preparar(true)} />
      </svg>
      {recepcion && receptores.map(({ x, y, angulo, muestras }, i) => {
        const senal = muestras[fotograma]
        const intensidad = Math.min(1, Math.abs(senal) * 3)
        return <g key={i} transform={`translate(${x} ${y})`}>
          <circle r={11 + intensidad * 5} fill={senal >= 0 ? '#d7690d' : '#3194e0'} opacity={intensidad} />
          <rect x="-9" y="-3" width="18" height="6" rx="2" transform={`rotate(${angulo})`}
            fill="var(--texto)" stroke="var(--fondo)" strokeWidth="1" />
          <text x={x < 480 ? -15 : 15} y="5" textAnchor={x < 480 ? 'end' : 'start'}
            fontSize="16" fill="currentColor">T{i + 1}</text>
        </g>
      })}
      {recepcion ? (
        <g transform="translate(752 256)" fill="currentColor">
          <text fontSize="20">Transductores</text>
          <text y="24" fontSize="15">Señal relativa</text>
          {receptores.map(({ muestras }, i) => (
            <g key={i} transform={`translate(0 ${56 + 38 * i})`}>
              <text y="5" fontSize="15">T{i + 1}</text>
              <path d="M27 0h137" stroke="currentColor" opacity=".25" />
              <polyline points={muestras.slice(0, fotograma + 1).map((valor, j) =>
                `${27 + 137 * j / ultimo},${-16 * valor}`).join(' ')}
                fill="none" stroke="currentColor" strokeWidth="2" />
            </g>
          ))}
          <text y="218" fontSize="17">t = {(fotograma / 10).toFixed(1).replace('.', ',')} μs</text>
        </g>
      ) : <g transform="translate(706 280)" fill="currentColor">
        <text fontSize="22">{fotograma === 0 ? 'Presión inicial' : 'Presión acústica'}</text>
        <text y="28" fontSize="18">p₀ = Γ H</text>
        <text y="55" fontSize="17">t = {(fotograma / 10).toFixed(1).replace('.', ',')} μs</text>
        <g className="ondas-signos" fontSize="23" textAnchor="middle">
          <text y="90">+</text><text y="115">−</text>
        </g>
        <circle className="ondas-color" cy="83" r="5" fill="#d7690d" /><text x="13" y="89" fontSize="16">Compresión (+)</text>
        <circle className="ondas-color" cy="108" r="5" fill="#3194e0" /><text x="13" y="114" fontSize="16">Rarefacción (−)</text>
      </g>}
    </g>
  )
}
