import './formula-presion.css'

function PosicionYLongitud() {
  return (<>(<b>r</b>, <i>λ</i>)</>)
}

export default function FormulaPresion({ activo }: { activo?: 'presion' | 'gamma' | 'absorcion' | 'fluencia' }) {
  return (
    <div className="formula-presion" role="math" data-resaltada={Boolean(activo)}
      aria-label="Presión inicial en la posición r y longitud de onda lambda, igual a gamma de r por mu sub a de r y lambda por fi de r y lambda">
      <span data-activo={activo === 'presion'}>
        <i>P</i><sub>0</sub><PosicionYLongitud />
      </span>
      <span> = </span>
      <span data-activo={activo === 'gamma'}>Γ(<b>r</b>)</span>
      {' '}
      <span data-activo={activo === 'absorcion'}>
        <i>μ</i><sub><i>a</i></sub><PosicionYLongitud />
      </span>
      {' '}
      <span data-activo={activo === 'fluencia'}>Φ<PosicionYLongitud /></span>
    </div>
  )
}
