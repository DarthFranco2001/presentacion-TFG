import './fibras.css'

function Comparacion({ colision }: { colision: boolean }) {
  return (
    <div className="caso-fibra" key={String(colision)}>
      <strong>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={colision ? 'M5 5L19 19M5 19L19 5' : 'M3 12L9 18L21 5'} />
        </svg>
        {colision ? 'Con colisión' : 'Sin colisión'}
      </strong>
      <div role="math">𝒯(<i>e</i>) {colision ? '≠' : '='} 𝒯(<i>e′</i>)</div>
    </div>
  )
}

export function DiagramaFibras({ paso, compacto = false }: { paso: number; compacto?: boolean }) {
  const fibra = paso >= 1
  const comparar = paso >= 2
  const colision = paso === 3
  return (
      <svg className="conjuntos" viewBox={compacto ? '136 57 728 335' : '0 0 1000 390'} role="img"
        aria-label="Dos estados distintos, e y e prima, producen la misma observación o.">
        <defs>
          <marker id="flecha-fibra" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0 0L6 3 0 6Z" fill="currentColor" />
          </marker>
          <marker id="punta-observacion" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
            <path d="M0 0L5 2.5 0 5Z" />
          </marker>
        </defs>
        <text x="300" y="93">Estados <tspan>ℰ</tspan></text>
        <text x="700" y="93">Observaciones <tspan>𝒪(ℰ)</tspan></text>
        <ellipse cx="300" cy="245" rx="143" ry="132" />
        <ellipse cx="700" cy="245" rx="143" ry="132" />
        <g className="otros-estados">
          {[149,341].map(y => (
            <g key={y}>
              <circle cx="300" cy={y} r="7" />
              <path d={`M313 ${y}H682`} />
              <circle cx="700" cy={y} r="7" />
            </g>
          ))}
        </g>
        <g className="misma-observacion">
          {fibra && <ellipse className="contorno-fibra" cx="300" cy="245" rx="118" ry="70" />}
          <path d="M370 216Q610 216 684 237" />
          <path d="M370 274Q610 274 684 253" />
          <circle cx="355" cy="216" r="8" />
          <circle cx="355" cy="274" r="8" />
          <circle cx="700" cy="245" r="9" />
          <text x="323" y="225"><tspan>𝑒</tspan></text>
          <text x="323" y="283"><tspan>𝑒′</tspan></text>
          <text x="735" y="253"><tspan>𝑜</tspan></text>
        </g>
        {comparar && <g className="presencia-oro">
          <text x="253" y="223">Con oro</text>
          <text x="253" y="281" key={paso}>{colision ? 'Sin oro' : 'Con oro'}</text>
        </g>}
      </svg>
  )
}

export default function Fibras({ paso }: { paso: number }) {
  const fibra = paso >= 1
  const comparar = paso >= 2
  const colision = paso === 3
  return (
    <section className="fibras" data-fibra={fibra} data-colision={colision}>
      <h1>¿Cuándo existe una regla exacta?</h1>
      <DiagramaFibras paso={paso}/>
      <div className="pie-fibra" aria-live="polite">
        {paso === 0 && <div role="math">𝒪(<i>e</i>) = 𝒪(<i>e′</i>) = <i>o</i></div>}
        {paso === 1 && <>
          <strong className="enfasis">Fibra de <i>o</i></strong>
          <div role="math">𝒪<sup>−1</sup>({'{'}<i>o</i>{'}'}) = {'{'}<i>e</i> ∈ ℰ ∣ 𝒪(<i>e</i>) = <i>o</i>{'}'}</div>
        </>}
        {comparar && <Comparacion colision={colision} />}
      </div>
    </section>
  )
}
