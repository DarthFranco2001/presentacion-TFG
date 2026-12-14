import './voxeles.css'

export default function HipotesisModelo() {
  const configuracion = <i className="enfasis" style={{ fontFamily: 'math, serif' }}>S</i>
  return (
    <section className="portada" style={{ textAlign: 'center', gap: '3cqw' }}>
      <h1 style={{ fontSize: '4.2cqw' }}>Adquisición y reconstrucción perfectas</h1>
      <div className="notacion-voxel" role="math" style={{ fontSize: '5cqw' }}>
        <span>
          <i>p</i><span className="indices-voxel">{configuracion}<i>v</i></span>(<i>λ</i>)
          {' = '}[<b>P</b><sup>{configuracion}</sup>(<i>λ</i>)]<sub><i>v</i></sub>
        </span>
      </div>
      <p style={{ margin: 0, fontSize: '3.6cqw' }}>{configuracion}: Configuración física</p>
    </section>
  )
}
