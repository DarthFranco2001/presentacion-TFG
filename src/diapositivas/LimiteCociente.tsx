import { Curva, Ejes, Fraccion, Pagina } from './GraficasConcentracion'

export default function LimiteCociente({paso}:{paso:number}) {
  return <Pagina titulo="Resultado 18 · Límite espectral del cociente" nota="Fluencias fijas y comunes, denominador basal positivo y κₘ(λ₂) > 0.">
    <div className="columnas-c">
      <div>
        <div role="math"><i>q</i><sub>m</sub> ≔ <Fraccion arriba="κₘ(λ₁)" abajo="κₘ(λ₂)"/></div>
        <p className="detalle-c">{['El cociente crece si la razón espectral del fondo es menor que la del cromóforo.', 'Si la razón del fondo es mayor, el cociente decrece.', 'Si ambas razones coinciden, el cociente permanece constante.', 'El cociente se aproxima al mismo límite para todos los fondos.'][paso]}</p>
        {paso===3 && <div role="math" className="entrada-c">
          <span className="maximo-c">lim<small>cₘ,ᵢ → ∞</small></span> <i>o</i><sub>⊘</sub>(<i>i</i>) = <span className="oro"><Fraccion arriba="ϕᵢ(λ₁)" abajo="ϕᵢ(λ₂)"/> <i>q</i><sub>m</sub></span>
        </div>}
      </div>
      <Ejes etiqueta="Cociente de presiones" descripcion="Los cocientes de distintos fondos se aproximan al mismo límite desde arriba y desde abajo.">
        {[.08,.25,.92,.75,.5].slice(0,[2,4,5,5][paso]).map(q=>
          <Curva key={q} color={q<.5?'oro':q>.5?'azul':'gris'} valor={t=>.5+(q-.5)/(1+9*t)}/>)}
        {paso===3 && <g className="entrada-c">
          <path d="M54 150H425" stroke="currentColor" strokeDasharray="6 5" strokeWidth="3"/>
          <text x="340" y="107">Límite común</text>
          <path d="M340 115V149" stroke="currentColor"/>
        </g>}
      </Ejes>
    </div>
  </Pagina>
}
