export default function ExperimentoMental() {
  return (
    <section className="portada" style={{ gridTemplateColumns: '1fr auto', alignItems: 'center', gap: '5cqw' }}>
      <h1>Experimento<br />mental</h1>
      <img
        src={import.meta.env.BASE_URL + 'figuras/albert-einstein.jpg'}
        alt="Retrato de Albert Einstein"
        style={{ height: '39cqw', width: 'auto' }}
      />
    </section>
  )
}
