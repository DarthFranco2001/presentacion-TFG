import FormulaPresion from './FormulaPresion'
import espectros from './espectros-absorcion.json'
import './espectros-absorcion.css'

// Figura 4.2(c) del TFG: Hb y HbO₂ a concentración nominal; agua y lípidos sin ponderar.
const curvas = [
  { nombre: 'Hb', valores: espectros.hb, trazo: undefined, clase: 'hb' },
  { nombre: 'HbO₂', valores: espectros.hbo2, trazo: '10 4', clase: 'hbo2' },
  { nombre: 'Agua', valores: espectros.agua, trazo: '2 3', clase: 'agua' },
  { nombre: 'Lípidos', valores: espectros.lipidos, trazo: '14 4 2 4', clase: 'lipidos' },
]

const x = (nm: number) => 104 + (nm - 680) * 872 / 290
const y = (mu: number) => 22 + 62 * (3 - Math.log10(mu))

export default function EspectrosAbsorcion({ paso }: { paso: number }) {
  return (
    <section className="portada espectros" aria-labelledby="titulo-espectros">
      <FormulaPresion activo="absorcion" />
      <h1 id="titulo-espectros">Coeficiente de absorción</h1>
      {paso === 0 ? <GraficoEspectros /> : <SumatoriaAbsorcion desarrollada={paso === 1} />}
    </section>
  )
}

function SumatoriaAbsorcion({ desarrollada }: { desarrollada: boolean }) {
  const coeficiente = <span className="enfasis"><i>μ</i><sub><i>a</i></sub>(<b>r</b>, <i>λ</i>)</span>

  if (desarrollada) {
    return (
      <div className="sumatoria-absorcion desarrollada" role="math"
        aria-label="El coeficiente de absorción local es la suma de los productos de concentración por coeficiente de absorción de Hb, HbO₂, agua y lípidos.">
        {coeficiente}
        {curvas.map(({ nombre }, indice) => (
          <span className="termino-absorcion" key={nombre}>
            <span>{indice === 0 ? '=' : '+'}</span>
            <span>
              <i>c</i><sub>{nombre}</sub>(<b>r</b>)&thinsp;<i>κ</i><sub>{nombre}</sub>(<i>λ</i>)
            </span>
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className="sumatoria-absorcion" role="math"
      aria-label="Mu sub a de posición r y longitud de onda lambda es la suma, desde n igual a uno hasta N, de la concentración local de cada cromóforo por su coeficiente de absorción molar a esa longitud de onda">
      {coeficiente}
      <span>=</span>
      <span className="signo-suma">
        <i>N</i>
        <span>∑</span>
        <span><i>n</i> = 1</span>
      </span>
      <span><i>c</i><sub><i>n</i></sub>(<b>r</b>)&thinsp;<i>κ</i><sub><i>n</i></sub>(<i>λ</i>)</span>
    </div>
  )
}

export function GraficoEspectros({ compacto = false }: { compacto?: boolean }) {
  return (
    <>
      <div className="leyenda-espectros">
        {curvas.map(({ nombre, trazo, clase }) => (
          <span key={nombre}>
            <svg viewBox="0 0 48 10" aria-hidden="true">
              <path className={clase} d="M0 5h48" strokeWidth="3" strokeDasharray={trazo} />
            </svg>{nombre}
          </span>
        ))}
      </div>
      {compacto ? <svg className="grafico-espectros" viewBox="0 0 340 190" role="img" aria-label="Absorción en escala logarítmica de 680 a 970 nm">
        <path d="M30 6V154H324" fill="none" stroke="currentColor"/>
        <text x="0" y="0" transform="translate(18 80) rotate(-90)" textAnchor="middle">μₐ (m⁻¹)</text>
        <text x="30" y="178">680</text>
        <text x="177" y="178" textAnchor="middle">λ (nm)</text>
        <text x="324" y="178" textAnchor="end">970</text>
        {curvas.map(({ nombre, valores, trazo, clase }) => (
          <polyline key={nombre} className={clase} fill="none" strokeWidth="2.8"
            strokeDasharray={trazo} points={valores.map((mu, i) => (34+i)+','+(10+35*(3-Math.log10(mu)))).join(' ')} />
        ))}
      </svg> : <svg className="grafico-espectros" viewBox="0 0 1000 350" role="img" aria-labelledby="descripcion-espectros">
        <title id="descripcion-espectros">Contribuciones de absorción de 680 a 970 nm en escala logarítmica. Hemoglobina desoxigenada y oxigenada a las concentraciones del modelo, agua y lípidos sin ponderación tisular.</title>
        {[0.1, 1, 10, 100, 1000].map(valor => (
          <g key={valor}>
            <line x1={x(680)} x2={x(970)} y1={y(valor)} y2={y(valor)} stroke="currentColor" opacity=".23" />
            <text x="93" y={y(valor)} textAnchor="end" dominantBaseline="middle">{valor.toLocaleString('es')}</text>
          </g>
        ))}
        {[680, 740, 800, 860, 920, 970].map(nm => (
          <g key={nm}>
            <path d={`M${x(nm)} 270v6`} stroke="currentColor" />
            <text x={x(nm)} y="298" textAnchor="middle">{nm}</text>
          </g>
        ))}
        <text transform="translate(24 146) rotate(-90)" textAnchor="middle">μₐ (m⁻¹)</text>
        <text x="540" y="334" textAnchor="middle">Longitud de onda (nm)</text>
        {curvas.map(({ nombre, valores, trazo, clase }) => (
          <polyline key={nombre} className={clase} fill="none" strokeWidth="3"
            strokeDasharray={trazo} points={valores.map((mu, i) => `${x(680 + i)},${y(mu)}`).join(' ')} />
        ))}
      </svg>}
    </>
  )
}
