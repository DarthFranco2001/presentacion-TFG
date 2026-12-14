import { Fraccion, Pagina } from './GraficasConcentracion'

// Mismos intervalos de absorción y misma escala en ambos ejemplos.
function Margen({ variacion }: { variacion: number }) {
  const menor = 1 - variacion
  const mayor = 1 + variacion
  const izquierda = 160 * mayor
  const derecha = 280 * menor
  const titulo = variacion ? 'Fluencia variable' : 'Fluencia común (ρ = 1)'
  return <div>
    <h2>{titulo}</h2>
    <svg viewBox="0 0 460 110" role="img" aria-label={titulo + (variacion ? ', margen reducido' : ', margen amplio')}>
      <path d="M12 52H447l-7-5m7 5-7 5" fill="none" stroke="currentColor" opacity=".55"/>
      <g className="azul">
        <text x={(60*menor+izquierda)/2} y="32">Sin oro</text>
        <rect x={60*menor} y="45" width={izquierda-60*menor} height="14" fill="currentColor"/>
      </g>
      <g className="oro">
        <text x={(derecha+360*mayor)/2} y="32">Con oro</text>
        <rect x={derecha} y="45" width={360*mayor-derecha} height="14" fill="currentColor"/>
      </g>
      {[
        { x: izquierda, lado: -1, color: 'azul', etiqueta: variacion ? 'r₊ sup Q₀' : 'sup Q₀' },
        { x: derecha, lado: 1, color: 'oro', etiqueta: variacion ? 'r₋ inf Q₁' : 'inf Q₁' },
      ].map(({ x, lado, color, etiqueta }) => (
        <g key={color} className={color}>
          <path d={`M${x} 52l${lado*25} 24h${lado*16}`} fill="none" stroke="currentColor" strokeWidth="1.8"/>
          <circle cx={x} cy="52" r="5" fill="currentColor" stroke="var(--fondo)" strokeWidth="2"/>
          <text x={x+lado*49} y="82" textAnchor={lado<0 ? 'end' : 'start'}>{etiqueta}</text>
        </g>
      ))}
      <path d={`M${izquierda} 64v11H${derecha}V64`} fill="none" stroke="currentColor" strokeWidth="1.6"/>
      <text x={(izquierda+derecha)/2} y="99">Margen</text>
    </svg>
  </div>
}

export default function VariacionFluencia() {
  return <Pagina titulo="Resultado 20 · ¿Cuánto puede variar la fluencia?"
    nota="Caso ascendente · Cada cociente de absorción admite cualquier razón de fluencias del intervalo">
    <div className="columnas-c variacion-fluencia">
      <div>
        <div role="math">
          <i>ρ<sub>i</sub></i> = <Fraccion arriba={<>φ<sub>i</sub>(λ₁)</>} abajo={<>φ<sub>i</sub>(λ₂)</>}/> ∈ [<i>r</i><sub>−</sub>, <i>r</i><sub>+</sub>]
        </div>
        <div role="math" className="criterio-fluencia">
          <span><Fraccion arriba={<i>r<sub>+</sub></i>} abajo={<i>r<sub>−</sub></i>}/><small>Variación de fluencia</small></span>
          &lt;
          <span><Fraccion arriba={<>inf <i className="oro">Q₁</i></>} abajo={<>sup <i className="azul">Q₀</i></>}/><small>Separación espectral</small></span>
        </div>
        <p className="detalle-c">
          La separación espectral entre los tejidos con y sin oro debe superar la variabilidad de la razón de fluencias.
        </p>
      </div>
      <div className="margenes-fluencia">
        <Margen variacion={0}/>
        <Margen variacion={.18}/>
      </div>
    </div>
    <div className="pie-critica">Cuanto mayor sea la separación espectral, mayor será la variación de fluencia tolerable.</div>
  </Pagina>
}
