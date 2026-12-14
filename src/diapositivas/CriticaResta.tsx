import { Flecha } from './PlanoEspectral'
import { Distancia, Fraccion, Intervalo, Pagina } from './GraficasConcentracion'

export default function CriticaResta({paso}:{paso:number}) {
  // A concentración fija, el intervalo de presencia se traslada sin cambiar su anchura.
  const cambio = [0,45,98,148,237][paso]
  const textos = ['Variabilidad del fondo','Las clases se solapan','Aumenta la concentración','Concentración crítica','Margen positivo']
  return <Pagina titulo="Resultado 16 · Concentración crítica de la resta" nota="Mismos fondos admisibles en ambas clases, Grüneisen y fluencias comunes. Ejemplo ascendente (α₋ > 0).">
    <div className="columnas-c">
      <div className="terminos-resta">
        <div role="math">
          <Fraccion arriba={<>p<sub>1,i</sub> − p<sub>2,i</sub></>} abajo={<>γ<sub>i</sub></>}/>
          {' = '}<span className="azul">L<sub>−</sub>(<b>f</b><sub>i</sub>)</span>
          {' + '}<i>c</i><sub>m,i</sub> <span className="oro">α<sub>−</sub></span>
        </div>
        {paso<3 ? <>
          <h3 className="azul">Respuesta sin oro</h3>
          <div role="math" className="formula-critica">
            <span className="azul">L<sub>−</sub>(<b>f</b><sub>i</sub>)</span> = ϕᵢ(λ₁)[<b>f</b><sub>i</sub>]₁ − ϕᵢ(λ₂)[<b>f</b><sub>i</sub>]₂
          </div>
          <h3 className="oro">Cambio por unidad de concentración de oro</h3>
          <div role="math" className="formula-critica">
            <span className="oro">α<sub>−</sub></span> = ϕᵢ(λ₁)κₘ(λ₁) − ϕᵢ(λ₂)κₘ(λ₂)
          </div>
        </> : <div className="entrada-c">
          <div role="math">
            <i>c</i><sup>†</sup> = <Fraccion arriba={<span className="azul">osc<sub>ℱ</sub> L<sub>−</sub></span>} abajo={<span className="oro">|α<sub>−</sub>|</span>}/>
          </div>
          <p className="detalle-c">Dividimos la <span className="azul">variación de la respuesta sin oro</span> entre la <span className="oro">magnitud del cambio por unidad de concentración</span>.</p>
          {paso===4 && <div className="entrada-c">
            <div role="math" className="oro">inf C &gt; <i>c</i><sup>†</sup></div>
            <p className="detalle-c">C reúne las concentraciones admisibles con oro.</p>
          </div>}
        </div>}
      </div>
      <div>
        <h2>{textos[paso]}</h2>
        <svg viewBox="0 0 460 245" role="img" aria-label={textos[paso]}>
          <Flecha a={[8,122]} b={[450,122]} fina/>
          <Intervalo izquierda={30} derecha={178} y={80} nombre="Ausencia" color="azul"/>
          <path d="M178 88V168" stroke="currentColor" strokeDasharray="5 5"/>
          {paso===0 && <Distancia a={30} b={178} y={122} nombre="Variación sin oro"/>}
          {paso>0 && <g className="entrada-c">
            <Intervalo izquierda={30+cambio} derecha={178+cambio} y={183} nombre="Presencia" color="oro"/>
            <rect className="movil-c oro" x={30+cambio} y="115" width="1.6" height="60" fill="currentColor"/>
          </g>}
          {paso===4 && <Distancia a={178} b={267} y={122} nombre="M↑"/>}
          <text x="230" y="232">Resta de presiones dividida por γᵢ</text>
        </svg>
      </div>
    </div>
  </Pagina>
}
