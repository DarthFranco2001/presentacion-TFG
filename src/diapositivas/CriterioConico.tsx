import PlanoEspectral from './PlanoEspectral'
import './representacion-par.css'

export default function CriterioConico() {
  return (
    <section className="representacion-par criterio-conico">
      <h1>Resultado 5</h1>
      <div className="desarrollo-par">
        <div role="math" style={{ fontSize: '4.2cqw' }}>
          <span className="oro"><b><i>κ</i></b><sub><i>m</i></sub></span> ∉ <span className="azul">span(<i>K</i>)</span>
        </div>
      </div>
      <PlanoEspectral pagina={57} paso={0} eje="Absorción del fondo"/>
    </section>
  )
}
