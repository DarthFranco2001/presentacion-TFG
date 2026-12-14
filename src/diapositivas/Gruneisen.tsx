import FormulaPresion from './FormulaPresion'

const medios = [
  ['Agua', '0,12', '22 °C'],
  ['Sangre humana', '≈ 0,16', '22 °C'],
  ['Grasa subcutánea porcina', '0,81 ± 0,05', '22 °C'],
  ['Carcinoma ductal invasivo de mama', '≈ 0,20', 'Corporal'],
]

export default function Gruneisen() {
  return (
    <section className="portada gruneisen" aria-labelledby="titulo-gruneisen">
      <FormulaPresion activo="gamma" />
      <h1 id="titulo-gruneisen">Parámetro de Grüneisen</h1>
      <table aria-labelledby="titulo-gruneisen">
        <thead>
          <tr><th scope="col">Medio</th><th scope="col">Γ</th><th scope="col">Temperatura</th></tr>
        </thead>
        <tbody>
          {medios.map(([medio, gamma, temperatura]) => (
            <tr key={medio}>
              <th scope="row">{medio}</th><td>{gamma}</td><td>{temperatura}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
