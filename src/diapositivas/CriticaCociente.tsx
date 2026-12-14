import { Curva, Ejes, Fraccion, Pagina } from './GraficasConcentracion'

function Critica({ sube }: {sube:boolean}) {
  const a = <><i>q</i><sub>{sube?'máx':'mín'}</sub>[<b>f</b>]₂</>
  const b = <>[<b>f</b>]₁</>
  const d = <><i>q</i><sub>{sube?'máx':'mín'}</sub>κₘ(λ₂)</>
  const indice = sube?'†,↑':'†,↓'
  return <div className="entrada-c">
    <div role="math" className="formula-critica">
      <i>c</i><sup>{indice}</sup> = <span className="maximo-c">máx<small><b>f</b> ∈ ℱ</small></span>{' '}
      <Fraccion arriba={sube?<>{a} − {b}</>:<>{b} − {a}</>}
        abajo={sube?<>κₘ(λ₁) − {d}</>:<>{d} − κₘ(λ₁)</>}/>
    </div>
    <div role="math" className="oro">inf C &gt; <i>c</i><sup>{indice}</sup></div>
  </div>
}

export default function CriticaCociente({paso}:{paso:number}) {
  const caso = [0,1,2,0,1][paso]
  const limite = [.95,.05,.5][caso]
  // Ejemplo normalizado con [f]₂ = κₘ(λ₂) = 1 y concentración entre 0 y 4.
  const critica = 360 * (.64-.36) / (.95-.64) / 4 + 54
  return <Pagina titulo="Resultado 19 · Concentración crítica del cociente" nota="Cociente normalizado por la razón de fluencias común. Denominador basal positivo y κₘ(λ₂) > 0.">
    <div className="columnas-c">
      <div>
        <h2>{['Separación ascendente','Separación descendente','Límite dentro del intervalo basal'][caso]}</h2>
        <div role="math">
          {caso===2 && <span className="azul">q<sub>mín</sub> ≤ </span>}
          <span className="oro">q<sub>m</sub></span>
          <span className="azul">{[' > ',' < ',' ≤ '][caso]}q<sub>{caso===1?'mín':'máx'}</sub></span>
        </div>
        {paso<3 ? <p className="detalle-c">{['Con suficiente concentración, todas las curvas superan el máximo basal.','Con suficiente concentración, todas las curvas caen por debajo del mínimo basal.','Ninguna concentración garantiza un margen positivo.'][caso]}</p>
          : <Critica key={caso} sube={caso===0}/>}
      </div>
      <Ejes etiqueta="Cociente normalizado" descripcion="La banda representa las razones espectrales del fondo. Cada curva corresponde a un fondo distinto.">
        <rect x="54" y="116.4" width="360" height="67.2" className="azul" fill="currentColor" opacity=".2"/>
        <path d="M54 116.4H414M54 183.6H414" stroke="currentColor" className="azul" strokeDasharray="4 4"/>
        <text className="azul" x="436" y="121">q<tspan dy="4" fontSize="13">máx</tspan></text>
        <text className="azul" x="436" y="189">q<tspan dy="4" fontSize="13">mín</tspan></text>
        <path d={`M54 ${270-240*limite}h360`} stroke="currentColor" className="oro" strokeDasharray="6 5" strokeWidth="2"/>
        <text className="oro" x="436" y={276-240*limite}>qₘ</text>
        {[.36,.45,.55,.64].map(q=><Curva key={limite+'-'+q} valor={t=>(q+4*t*limite)/(1+4*t)}/>)}
        {paso>=3 && <g className="medida-c" key={caso}>
          <path d={`M${critica} 34V270`} stroke="currentColor" strokeWidth="2" strokeDasharray="6 5"/>
          <circle cx={critica} cy={caso===0?116.4:183.6} r="5" fill="currentColor"/>
          <text x={critica+15} y="255">c†</text>
        </g>}
      </Ejes>
    </div>
  </Pagina>
}
