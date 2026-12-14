import { Flecha } from './PlanoEspectral'
import './representacion-par.css'
import './oscilacion-fondo.css'

const valores = [68, 88, 119, 132, 167, 192, 218, 235, 273, 295, 315, 348, 370, 392]
const minimo = valores[0]
const maximo = valores[valores.length - 1]

function Extremo({ x, nombre }: { x: number; nombre: string }) {
  return <g className="detalle-oscilacion">
    <text x={x} y="51">{nombre}</text>
    <path d={`M${x} 63V100`} stroke="currentColor" strokeWidth="2" strokeDasharray="5 4"/>
    <circle cx={x} cy="115" r="11" fill="none" stroke="currentColor" strokeWidth="2"/>
  </g>
}

function Ejemplos() {
  const f = <b>f</b>
  const componente = (j: number) => <>[{f}]<sub>{j}</sub></>
  const termino = (j: number) => <><i>ϕ</i><sub>i</sub>(λ<sub>{j}</sub>){componente(j)}</>
  return <div className="ejemplos-fondo detalle-oscilacion">
    <h2>Resta</h2>
    <div role="math"><i>g</i>({f}) = <i>L</i><sub>−</sub>({f}) = {termino(1)} − {termino(2)}</div>
    <h2>Cociente espectral del fondo</h2>
    <div role="math">
      <i>g</i>({f}) = <i>q</i>({f}) = <span className="fraccion-fondo">
        <span>{componente(1)}</span><span>{componente(2)}</span>
      </span>,&emsp;{componente(2)} &gt; 0
    </div>
  </div>
}

export default function OscilacionFondo({ paso }: { paso: number }) {
  const termino = (op: 'sup' | 'inf') => <span className={paso >= (op==='inf' ? 1 : 2) ? 'azul' : undefined}>
    <span className="extremo-fondo">{op}<small><b>f</b> ∈ ℱ</small></span> <i>g</i>(<b>f</b>)
  </span>
  return <section className="representacion-par oscilacion">
    <h1>Oscilación del fondo</h1>
    <div className="desarrollo-par">
      <div role="math">
        <span className={paso>=3 ? 'oro' : undefined}>osc<sub>ℱ</sub> <i>g</i></span>
        {' ≔ '}{termino('sup')} − {termino('inf')}
      </div>
      {paso===4 ? <Ejemplos/> : <p>La función acotada <i>g</i> asigna un valor real a cada fondo admisible 𝐟.</p>}
    </div>
    <svg viewBox="0 0 460 250" role="img" aria-label="Valores de g para distintos fondos admisibles. La oscilación es la distancia entre su ínfimo y su supremo.">
      <Flecha a={[8,115]} b={[450,115]} fina/>
      <g className="azul" fill="currentColor">
        {valores.map(x => <circle key={x} cx={x} cy="115" r="5.5"/>)}
        {paso>=1 && <Extremo x={minimo} nombre="Ínfimo"/>}
        {paso>=2 && <Extremo x={maximo} nombre="Supremo"/>}
      </g>
      {paso>=3 && <g className="oro detalle-oscilacion" fill="currentColor">
        <path d={`M${minimo} 132V187M${maximo} 132V187`} stroke="currentColor" strokeWidth="1.6"/>
        <Flecha a={[230,177]} b={[minimo,177]} tinta="oro" fina/>
        <Flecha a={[230,177]} b={[maximo,177]} tinta="oro" fina/>
        <text x="230" y="215" style={{font:'27px math, serif'}}>osc<tspan dy="6" fontSize="17">ℱ</tspan><tspan dy="-6"> 𝑔</tspan></text>
      </g>}
    </svg>
  </section>
}
