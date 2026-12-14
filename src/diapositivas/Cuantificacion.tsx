import './cuantificacion.css'

export default function Cuantificacion() {
  return (
    <section className="portada cuantificacion">
      <h1>¿Podemos cuantificar los cromóforos del tejido?</h1>
      <div className="formula-presion" role="math"
        aria-label="Presión inicial en r y lambda igual a gamma de r por la suma desde n igual a uno hasta N de la concentración c sub n en r por kappa sub n de lambda, multiplicada por la fluencia en r y lambda">
        <span><i>P</i><sub>0</sub>(<b>r</b>, <i>λ</i>) = Γ(<b>r</b>)</span>
        <span className="suma-cromoforos">
          <span className="signo-suma">
            <i>N</i>
            <span>∑</span>
            <span><i>n</i> = 1</span>
          </span>
          <span>
            <span className="concentracion"><i>c</i><sub><i>n</i></sub>(<b>r</b>)</span>
            &thinsp;<i>κ</i><sub><i>n</i></sub>(<i>λ</i>)
          </span>
        </span>
        <span>Φ(<b>r</b>, <i>λ</i>)</span>
      </div>
    </section>
  )
}
