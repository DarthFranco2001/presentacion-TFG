import { Curva, Ejes, Fraccion, Pagina } from './GraficasConcentracion'

const oro = <span className="oro"><i>q</i><sub>m</sub></span>
const fondo = <span className="azul"><i>q</i><sub>n</sub></span>
const diferencia = <>{oro} − {fondo}</>

function Termino({ j }: { j: number }) {
  return <>[<b>f</b><sub>i</sub>]<sub>{j}</sub> + <i>c</i><sub>m,i</sub>κ<sub>m</sub>(λ<sub>{j}</sub>)</>
}

function Razon({ agente }: { agente: boolean }) {
  const n = agente ? 'm' : 'n'
  return <div>
    <h2 className={agente ? 'oro' : 'azul'}>{agente ? 'Oro' : 'Cada cromóforo del fondo'}</h2>
    <div role="math">{agente ? oro : fondo} = <Fraccion
      arriba={<>κ<sub>{n}</sub>(λ₁)</>} abajo={<>κ<sub>{n}</sub>(λ₂)</>}/>
    </div>
  </div>
}

export default function LimiteCociente({ paso }: { paso: number }) {
  const razonPresiones = <Fraccion arriba={<>p<sub>1,i</sub></>} abajo={<>p<sub>2,i</sub></>}/>
  return <Pagina titulo="Resultado 18 · Límite espectral del cociente"
    nota="Cada curva tiene un fondo fijo. Fluencias positivas, fijas y comunes. Denominadores positivos.">
    <div className="columnas-c razones-c">
      <div>
        <div role="math">
          {razonPresiones} = <Fraccion arriba="ϕᵢ(λ₁)" abajo="ϕᵢ(λ₂)"/>
          { ' ' }<Fraccion arriba={<Termino j={1}/>} abajo={<Termino j={2}/>}/>
        </div>
        <div className="razones-puras"><Razon agente/><Razon agente={false}/></div>
        {paso === 0 && <div className="detalle-c">
          <div role="math">{oro} &gt; {fondo},&emsp;∀ <i>n</i> ≠ <i>m</i></div>
          Si la razón del oro supera la de cada cromóforo del fondo, el cociente crece en cualquier mezcla.
        </div>}
        {paso === 1 && <div className="detalle-c entrada-c">
          <div role="math"><span className="maximo-c">∑<small>n ≠ m</small></span> c<sub>n,i</sub>κ<sub>n</sub>(λ₂) ({diferencia})</div>
          El signo de esta suma determina si el cociente crece, decrece o permanece constante.
        </div>}
        {paso === 2 && <div className="detalle-c entrada-c">
          <div role="math"><span className="maximo-c">lim<small>cₘ,ᵢ → ∞</small></span> {razonPresiones} = <Fraccion arriba="ϕᵢ(λ₁)" abajo="ϕᵢ(λ₂)"/> {oro}</div>
          Al aumentar la concentración, el cociente normalizado se aproxima a la razón del oro.
        </div>}
      </div>
      <div>
        <h2>{['Condición de crecimiento','Mezclas de cromóforos','Límite común'][paso]}</h2>
        <Ejes etiqueta="Cociente normalizado" descripcion="Concentración de oro creciente. Las curvas parten de la razón del fondo y se acercan a la del oro.">
          <path d="M54 150H427" className="oro" stroke="currentColor" strokeDasharray="6 5" strokeWidth="2"/>
          <text className="oro" x="444" y="156">qₘ</text>
          {(paso === 0 ? [.12,.21,.29,.37] : [.12,.88,.5,.29,.71]).map(q =>
            <Curva key={q} color={q<.5?'verde':q>.5?'azul':'gris'} valor={t=>.5+(q-.5)/(1+9*t)}/>)}
        </Ejes>
      </div>
    </div>
  </Pagina>
}
