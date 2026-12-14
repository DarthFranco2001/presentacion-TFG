import './voxeles.css'
import './factorizacion-hadamard.css'

export default function FactorizacionHadamard() {
  const s = <sup><i>S</i></sup>
  const lambda = <>(<i>λ</i>)</>
  const v = <i className="enfasis">v</i>
  const indice = <span className="indices-voxel"><i>S</i>{v}</span>
  const producto = <span className="enfasis">⊙</span>

  return (
    <section className="portada hadamard">
      <h1>Hipótesis de factorización mediante productos de Hadamard</h1>
      <div>
        <h2>Imagen completa</h2>
        <div role="math">
          <b>P</b>{s}{lambda} = <b>Γ</b>{s} {producto}{' '}
          <b>M</b><span className="indices-voxel"><i>S</i><i>a</i></span>{lambda} {producto}{' '}
          <b>Φ</b>{s}{lambda}
        </div>
      </div>
      <div>
        <h2>Por vóxel</h2>
        <div role="math">
          <i>p</i>{indice}{lambda} = <i>γ</i>{indice}&thinsp;
          <i>μ</i><span className="indices-voxel"><i>S</i><span><i>a</i>,{v}</span></span>{lambda}&thinsp;
          <i>φ</i>{indice}{lambda}
        </div>
      </div>
    </section>
  )
}
