import { Flecha } from './PlanoEspectral'
import { Distancia, Fraccion, Intervalo, Pagina } from './GraficasConcentracion'

export default function CriticaResta({paso}:{paso:number}) {
  // A concentración fija, el intervalo de presencia se traslada sin cambiar su anchura.
  const cambio = [0,45,98,148,237][paso]
  const textos = ['Variabilidad del fondo','Las clases se solapan','Aumenta la concentración','Concentración crítica','Margen positivo']
  return <Pagina titulo="Resultado 16 · Concentración crítica de la resta" nota="Mismos fondos admisibles en ambas clases, Grüneisen y fluencias comunes. Ejemplo ascendente (α₋ > 0).">
    <div className="columnas-c">
      <div>
        <div role="math"><i>o</i><sub>−</sub>(<i>i</i>) = γ<sub>i</sub>[<span className="azul">L<sub>−</sub>(<b>f</b><sub>i</sub>)</span> + <span className="oro"><i>c</i><sub>m,i</sub>α<sub>−</sub></span>]</div>
        {paso<3 && <div role="math" className="formula-critica">α<sub>−</sub> ≔ ϕᵢ(λ₁)κₘ(λ₁) − ϕᵢ(λ₂)κₘ(λ₂)</div>}
        {paso<3 ? <p className="detalle-c">Para una misma concentración, la resta cambia por igual en todos los fondos.</p> :
          <div className="entrada-c">
            <div role="math"><i>c</i><sup>†</sup> = <Fraccion arriba={<>osc<sub>ℱ</sub> L<sub>−</sub></>} abajo={<>|α<sub>−</sub>|</>}/></div>
            {paso===4 && <div className="entrada-c"><div role="math" className="oro">inf C &gt; <i>c</i><sup>†</sup></div>
              <p className="detalle-c">C reúne las concentraciones de presencia. Si α₋ &lt; 0, la separación es descendente.</p></div>}
          </div>}
      </div>
      <div>
        <h2>{textos[paso]}</h2>
        <svg viewBox="0 0 460 245" role="img" aria-label={textos[paso]}>
          <Flecha a={[8,122]} b={[450,122]} fina/>
          <Intervalo izquierda={30} derecha={178} y={80} nombre="Ausencia" color="azul"/>
          <path d="M178 88V168" stroke="currentColor" strokeDasharray="5 5"/>
          {paso===0 && <Distancia a={30} b={178} y={122} nombre="γᵢ oscℱ L₋"/>}
          {paso>0 && <g className="entrada-c">
            <Intervalo izquierda={30+cambio} derecha={178+cambio} y={183} nombre="Presencia" color="oro"/>
            <rect className="movil-c oro" x={30+cambio} y="115" width="1.6" height="60" fill="currentColor"/>
          </g>}
          {paso===4 && <Distancia a={178} b={267} y={122} nombre="M↑"/>}
          <text x="230" y="232">Resta de presiones</text>
        </svg>
      </div>
    </div>
  </Pagina>
}
