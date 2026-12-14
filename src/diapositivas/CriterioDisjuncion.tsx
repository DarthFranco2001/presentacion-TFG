import './voxeles.css'

function Clase({ indice }: { indice: 0 | 1 }) {
  return <><i>X</i><span className="indices-voxel"><i>τ</i>{indice}</span>(ℐ)</>
}

export default function CriterioDisjuncion() {
  return (
    <section className="portada criterio-disjuncion" style={{ textAlign: 'center', gap: '2.2cqw', fontSize: '2.55cqw' }}>
      <h1 style={{ fontSize: '3.45cqw' }}>Criterio general de disjunción para la detección binaria</h1>
      <p style={{ margin: 0 }}>Existe una única regla de detección local exacta</p>
      <div role="math" style={{ font: '3.4cqw/1.1 math, serif' }}>
        <i>δ</i> : <Clase indice={0}/> ∪ <Clase indice={1}/> ⟶ {'{0, 1}'}
      </div>
      <p style={{ margin: 0, lineHeight: 1.5 }}>
        que satisface <span role="math" style={{ font: '3cqw math, serif' }}><i>δ</i>(<i>o</i><sub>τ</sub>(<i>i</i>)) = <i>t</i><sub><i>m</i></sub>(<i>i</i>)</span> para toda instancia considerada,<br />
        si y solo si
      </p>
      <div role="math" style={{ font: '4.2cqw/1.1 math, serif' }}>
        <Clase indice={0}/> ∩ <Clase indice={1}/> = <span className="enfasis">∅</span>.
      </div>
    </section>
  )
}
