import { MarcoTejido, TejidoReferencia } from '../TejidoReferencia'
import '../representacion-par.css'
import './umbrales.css'

function Phantom({ bandas = false }: { bandas?: boolean }) {
  const titulo = bandas ? 'Umbral por bandas' : 'Umbral global'
  const etiquetas = bandas ? ['T₁', 'T₂', 'T₃', 'T₄'] : ['T']
  const espesor = 263 / etiquetas.length
  return <figure>
    <svg viewBox="225 117 625 431" role="img" aria-label={titulo}>
      <TejidoReferencia/>
      <MarcoTejido/>
      {etiquetas.map((nombre, i) => (
        <g key={nombre} transform={`translate(0 ${200 + i*espesor})`}
          className={bandas ? 'oro' : 'azul'}>
          <path d={`M281 0l199 70 199-70v${espesor}l-199 70-199-70Z`}
            fill="currentColor" fillOpacity={i%2 ? .15 : .05} stroke="currentColor" strokeWidth="2"/>
          <path d={`M696 4h16V${espesor-4}h-16 M712 ${espesor/2}h24`}
            fill="none" stroke="currentColor" strokeWidth="3"/>
          <text x="750" y={espesor/2} dominantBaseline="central" fill="currentColor"
            fontSize="43" fontFamily="math,serif" fontStyle="italic">{nombre}</text>
        </g>
      ))}
    </svg>
    <figcaption className={bandas ? 'oro' : 'azul'}>{titulo}</figcaption>
    {bandas ? 'Cuatro franjas de 3,2 mm de profundidad' : 'Un único umbral para todo el volumen'}
  </figure>
}

export default function Umbrales() {
  return <section className="representacion-par umbrales">
    <h1>Calibración de umbrales</h1>
    <div className="regla-umbral" role="math" aria-label="Detección si el estadístico supera el umbral del vóxel. En otro caso, ausencia.">
      <span>δ<sub>v,K</sub>(x) =</span>
      <svg viewBox="0 0 20 100" aria-hidden="true">
        <path d="M19 1Q10 1 10 14V38Q10 50 1 50Q10 50 10 62V86Q10 99 19 99" stroke="currentColor" strokeWidth="2" fill="none"/>
      </svg>
      <span>1,&emsp;x &gt; T<sub>v,K</sub><br/>0,&emsp;x ≤ T<sub>v,K</sub></span>
    </div>
    <div className="phantoms-umbral"><Phantom/><Phantom bandas/></div>
    <p className="calculo-umbral">Cada umbral se obtuvo tomando la mediana de los cuantiles 0,99999 de cinco secuencias sin oro.</p>
  </section>
}
