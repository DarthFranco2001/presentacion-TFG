export default function CriterioFibras() {
  return (
    <section className="portada criterio-fibras" style={{ textAlign: 'center', gap: '3.5cqw', fontSize: '2.65cqw' }}>
      <h1 style={{ fontSize: '3.8cqw' }}>Criterio general de identificabilidad por fibras</h1>
      <p style={{ margin: 0 }}>Existe una regla de detección exacta si y solo si</p>
      <div role="math" style={{ font: '3.95cqw/1.2 math, serif' }}>
        𝒪(<i>e</i>) = 𝒪(<i>e′</i>) <span className="enfasis">⟹</span> 𝒯(<i>e</i>) = 𝒯(<i>e′</i>),&emsp;∀ <i>e</i>, <i>e′</i> ∈ ℰ.
      </div>
      <p style={{ margin: 0 }}>Equivalentemente, 𝒯 debe ser constante en cada fibra de 𝒪.</p>
    </section>
  )
}
