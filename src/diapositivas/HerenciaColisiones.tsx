import { Flecha } from './PlanoEspectral'
import './representacion-par.css'
import './herencia.css'

function Voxel({ oro }: { oro: boolean }) {
  return (
    <g>
      <g className="azul" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="currentColor">
        <path d="M0 -59L51 -33L0 -7L-51 -33Z" fillOpacity=".26"/>
        <path d="M-51 -33L0 -7V49L-51 23Z" fillOpacity=".16"/>
        <path d="M51 -33L0 -7V49L51 23Z" fillOpacity=".08"/>
        <path d="M-51 23L0 -3L51 23M0 -3V-59" fill="none" strokeDasharray="4 4" opacity=".38"/>
      </g>
      {oro && <g className="oro" fill="currentColor">
        {[[12,-32],[-22,-23],[31,-11],[9,-7],[-33,5],[-10,12],[20,19],[-8,-38]].map(([x,y]) =>
          <circle key={x} cx={x} cy={y} r="5"/>
        )}
      </g>}
      <text y="78" fontWeight="600" className={oro ? 'oro' : 'azul'} fill="currentColor">
        {oro ? 'i₁ · Con oro' : 'i₀ · Sin oro'}
      </text>
    </g>
  )
}

function Par({ operacion }: { operacion: 'p' | '⋆' }) {
  const observacion = (indice: string) => <>
    <i>o</i><sub>{operacion}</sub>(<i>i</i><sub>{indice}</sub>)
  </>
  return <>{observacion('0')} = {observacion('1')}</>
}

export default function HerenciaColisiones({ paso }: { paso: number }) {
  return (
    <section className="representacion-par herencia" data-paso={paso}>
      <h1>Resultado 9 · Herencia de colisiones</h1>
      <svg viewBox="0 0 1000 350" role="img" aria-label="Ejemplo con dos vóxeles, uno sin oro y otro con oro. Ambos producen el par de presiones (2, 3) Pa y la misma suma de 5 Pa.">
        <g className="filas">
          <g className="mediciones" aria-hidden={paso < 1}>
            <text x="480" y="38">Par de presiones</text>
          </g>
          <g className="destino" aria-hidden={paso < 2}>
            <text x="820" y="38">Suma</text>
          </g>
          {[false,true].map((oro,i) => (
            <g key={i} transform={`translate(0 ${98+158*i})`}>
              <g className={oro ? 'con-oro' : 'sin-oro'}><Voxel oro={oro}/></g>
              <g className="mediciones" aria-hidden={paso < 1}>
                <Flecha a={[244,0]} b={[350,0]} fina/>
                <text x="480" y="12" fontSize="37">(2, 3) Pa</text>
              </g>
              <g className="destino" aria-hidden={paso < 2}>
                <Flecha a={[604,0]} b={[657,0]} fina/>
                <text x="820" y="11" fontSize="30">2 Pa + 3 Pa = <tspan fill="var(--oro)" fontWeight="600">5 Pa</tspan></text>
              </g>
            </g>
          ))}
        </g>
      </svg>
      {paso === 2 && <div role="math">
        <Par operacion="p"/> <span className="enfasis">⟹</span> <Par operacion="⋆"/>
      </div>}
    </section>
  )
}
