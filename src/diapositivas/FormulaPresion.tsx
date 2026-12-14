import './formula-presion.css'

export default function FormulaPresion({ activo }: { activo?: 'presion' | 'gamma' | 'absorcion' | 'fluencia' }) {
  const secundario = activo ? .55 : 1
  return (
    <div role="math" aria-label="Pe subíndice cero igual a gamma por mu subíndice a por fi"
      style={{ fontFamily: 'math, serif', fontSize: '6cqw' }}>
      <span className="termino-presion" data-activo={activo === 'presion'} style={{ opacity: activo && activo !== 'presion' ? .55 : 1 }}>
        <i>P</i><sub>0</sub>
      </span>
      <span style={{ opacity: secundario }}> = </span>
      <span className="termino-presion" data-activo={activo === 'gamma'} style={{ opacity: activo && activo !== 'gamma' ? .55 : 1 }}>Γ</span>
      <span className="termino-presion" data-activo={activo === 'absorcion'} style={{ opacity: activo && activo !== 'absorcion' ? .55 : 1 }}>
        <i>μ</i><sub><i>a</i></sub>
      </span>
      <span className="termino-presion" data-activo={activo === 'fluencia'} style={{ opacity: activo && activo !== 'fluencia' ? .55 : 1 }}>Φ</span>
    </div>
  )
}
