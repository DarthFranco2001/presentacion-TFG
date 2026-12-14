import { Flecha } from './PlanoEspectral'
import './representacion-par.css'

type Dimension = 2 | 1 | 0
// Esquemas del capítulo 3. Se muestra la parte no negativa de cada espacio.
const fondos: Record<Dimension, [number, number][]> = {
  2: [[115,150],[149,135],[178,102],[201,53]],
  1: [[56,28],[104,52],[152,76],[202,101]],
  0: [],
}

function Grafica({ dimension }: { dimension: Dimension }) {
  const descripcion = ['El fondo se reduce al origen', 'El vector de interés queda fuera de la recta del fondo', 'El vector de interés queda fuera del cono, pero pertenece al plano generado'][dimension]
  return (
    <svg viewBox="0 0 302 288" role="img" aria-label={descripcion} style={{ width: '100%', display: 'block', font: '18px math, serif', fill: 'currentColor' }}>
      <g transform="translate(38 251) scale(1 -1)">
        <g className="azul" fill="currentColor">
          {dimension === 2 && <>
            <rect width="240" height="240" opacity=".13"/>
            <path d="M0 0L184 240H240V63Z" opacity=".26"/>
          </>}
          {dimension === 1 && <path d="M0 0L240 120" stroke="currentColor" strokeWidth="10" opacity=".3"/>}
        </g>
        <Flecha b={[254,0]} fina/><Flecha b={[0,248]} fina/>
        {fondos[dimension].map(([x,y],i) => (
          <g key={i} className="azul" fill="currentColor">
            <Flecha b={[x,y]} tinta="azul" fina/>
            <text x={x+(dimension===1 ? -10 : 5)} y={-y-(dimension===1 ? 14 : 8)} transform="scale(1 -1)">𝜿<tspan dy="4" fontSize="12">{[1,2,3,'N'][i]}</tspan></text>
          </g>
        ))}
        {dimension !== 0 && <text className="azul" fill="currentColor" transform={dimension===2 ? 'translate(204 94) rotate(-70) scale(1 -1)' : 'translate(163 102) rotate(27) scale(1 -1)'}>···</text>}
        <Flecha b={[77,192]} tinta="oro"/>
        <text className="oro" fill="currentColor" x="82" y="-198" transform="scale(1 -1)" fontSize="22">𝜿ₘ</text>
        {dimension===0 && <circle className="azul" fill="currentColor" r="6"/>}
      </g>
      <text x="158" y="278" textAnchor="middle">κ(λ₁)</text>
      <text transform="translate(21 131) rotate(-90)" textAnchor="middle">κ(λ₂)</text>
    </svg>
  )
}

export default function ClasificacionEspectral() {
  const m = <span className="oro"><b><i>κ</i></b><sub><i>m</i></sub></span>
  return (
    <section className="representacion-par clasificacion-espectral">
      <h1>Resultado 6</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3cqw', margin: '2cqw 4cqw 0' }}>
        {([2,1,0] as const).map(d => (
          <div key={d}>
            <div style={{ font: '2.35cqw math, serif', marginBottom: '1cqw' }}>dim span(<i>K</i>) = {d}</div>
            <Grafica dimension={d}/>
            <div style={{ fontSize: '1.85cqw', marginTop: '1.2cqw' }}>
              {d===2 ? 'No existe una regla exacta' : <>Existe si y solo si <span style={{fontFamily:'math, serif'}}>{m} {d===1 ? <>∉ span(<i>K</i>)</> : <>≠ <b>0</b></>}</span></>}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
