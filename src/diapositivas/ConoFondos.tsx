import PlanoEspectral from './PlanoEspectral'
import './representacion-par.css'
import './voxeles.css'

export default function ConoFondos() {
  const c = <><i>c</i><sub><i>n</i></sub></>
  return (
    <section className="representacion-par">
      <h1>Cono de fondos espectrales</h1>
      <div className="desarrollo-par">
        <div role="math">
          <i className="azul">K</i> ≔ <span className="llave-cono">{'{'}</span>
          <span className="producto-indices">
            <i>N</i><span>∑</span><span><i>n</i> = 1</span><span><i>n</i> ≠ <i>m</i></span>
          </span>
          {' '}{c}<b><i>κ</i></b><sub><i>n</i></sub> ∣ {c} ≥ 0
          <span className="llave-cono">{'}'}</span>
        </div>
      </div>
      <PlanoEspectral pagina={55} paso={0} eje="Absorción del fondo"/>
    </section>
  )
}
