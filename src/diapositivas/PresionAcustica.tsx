import { useState } from 'react'
import useFotograma from './useFotograma'
import OndasAcusticas from './OndasAcusticas'

export default function PresionAcustica() {
  const [listo, preparar] = useState(false)

  const fotograma = useFotograma(31, listo)

  return (
    <g>
      <OndasAcusticas fotograma={fotograma} alCargar={() => preparar(true)} />
      <g transform="translate(706 280)" fill="currentColor">
        <text fontSize="22">{fotograma === 0 ? 'Presión inicial' : 'Presión acústica'}</text>
        <g className="ondas-signos" fontSize="23" textAnchor="middle">
          <text y="38">+</text><text y="63">−</text>
        </g>
        <circle className="ondas-color" cy="31" r="5" fill="#d7690d" /><text x="13" y="37" fontSize="16">Compresión (+)</text>
        <circle className="ondas-color" cy="56" r="5" fill="#3194e0" /><text x="13" y="62" fontSize="16">Dilatación (−)</text>
      </g>
    </g>
  )
}
