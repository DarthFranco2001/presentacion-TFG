import PlanoEspectral from './PlanoEspectral'
import './representacion-par.css'

export default function EspacioGenerado() {
  const k = <i>K</i>
  return (
    <section className="representacion-par">
      <h1>Espacio generado por el cono de fondos</h1>
      <div className="desarrollo-par">
        <div role="math">
          {k} − {k} = <span className="azul">span({k})</span>
        </div>
        <h2 style={{ margin: '4cqw auto 1cqw' }}>Diferencia de fondos</h2>
        <div role="math">
          <b>f</b><sub><i>i</i>₀</sub> − <b>f</b><sub><i>i</i>₁</sub> ∈ <span className="azul">{k} − {k}</span>
        </div>
      </div>
      <PlanoEspectral pagina={56} paso={0} eje="Absorción del fondo"/>
      <div className="origen-par">En este ejemplo, span(K) = ℝ². Se muestra el primer cuadrante.</div>
    </section>
  )
}
