import { Curva, Ejes, Fraccion, Pagina } from './GraficasConcentracion'

const qm = <span className="oro"><i>q</i><sub>m</sub></span>
const qn = <span className="azul"><i>q</i><sub>n</sub></span>

export default function DerivadaCociente({ paso }: { paso: number }) {
  return <Pagina titulo="Resultado 18 · Monotonía y límite espectral del cociente"
    nota="Un fondo fijo por curva · Fluencias fijas, positivas y comunes · Absorción positiva en λ₂">
    <div className="derivada-cociente">
      <div role="math">
        <Fraccion arriba={<>d<i>o</i><sub>⊘</sub></>} abajo={<>d<i>c</i><sub>m,i</sub></>}/>
        {' = '}<Fraccion arriba="ϕᵢ(λ₁)" abajo="ϕᵢ(λ₂)"/>{' '}
        <Fraccion arriba="κₘ(λ₂)" abajo={<>(<i>c</i><sub>m,i</sub>κₘ(λ₂) + [<b>f</b><sub>i</sub>]₂)²</>}/>
        {' '}<span className="maximo-c">∑<small>n ≠ m</small></span>{' '}
        <i>c</i><sub>n,i</sub>κ<sub>n</sub>(λ₂) ({qm} − {qn})
      </div>
      <div className="columnas-c">
        <div>
          <div className="razones-puras">
            <div>
              <h2 className="oro">Oro</h2>
              <div role="math">{qm} = <Fraccion arriba="κₘ(λ₁)" abajo="κₘ(λ₂)"/></div>
            </div>
            <div>
              <h2 className="azul">Cada cromóforo del fondo</h2>
              <div role="math">{qn} = <Fraccion arriba={<>κ<sub>n</sub>(λ₁)</>} abajo={<>κ<sub>n</sub>(λ₂)</>}/></div>
            </div>
          </div>
          <div key={paso} className="caso-cociente entrada-c">
            <h2 className={['oro','azul','gris'][paso]}>{['Creciente','Decreciente','Constante'][paso]}</h2>
            {paso < 2 ? <>
              <div role="math">{qm} {paso === 0 ? '>' : '<'} {qn}</div>
              <p>Basta que se cumpla para cada cromóforo presente en el fondo.</p>
            </> : <p>La suma ponderada de las diferencias {qm} − {qn} es cero.</p>}
          </div>
        </div>
        <div>
          <div role="math" className="limite-presiones">
            <span className="maximo-c">lim<small>cₘ,ᵢ → ∞</small></span> <i>o</i><sub>⊘</sub>(<i>i</i>) = <Fraccion arriba="ϕᵢ(λ₁)" abajo="ϕᵢ(λ₂)"/> {qm}
          </div>
          <Ejes etiqueta="Cociente de presiones" descripcion="El cociente se aproxima al límite común desde abajo o desde arriba, o permanece en él.">
            <path d="M54 150H433" stroke="currentColor" strokeDasharray="6 5" strokeWidth="2"/>
            {[-1,1,0].slice(0,paso+1).map((signo,i) =>
              <Curva key={signo} color={['oro','azul','gris'][i]} valor={t=>.5+signo*.46/(1+9*t)}/>)}
            <text x="336" y="90">Límite común</text>
            <path d="M336 99V150" stroke="currentColor" strokeDasharray="4 3"/>
          </Ejes>
        </div>
      </div>
    </div>
  </Pagina>
}
