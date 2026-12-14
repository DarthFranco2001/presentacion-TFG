import absorcion from './espectros-absorcion.json'
import oro from './oro-dumani.json'
import './metodo-dumani.css'

const pares = [[680, 830], [740, 760]]
const normalizar = (datos: number[]) => {
  const maximo = Math.max(...datos)
  return datos.map(v => v / maximo)
}

// Hb y HbO₂: absorción normalizada. Oro: señal PA normalizada de GC-AuNP
// de JanusPA (curated/dumani_2017_gcau/pa_normalized.csv), cada 5 nm.
const curvas = [
  { nombre: 'Hb', color: 'var(--hb)', datos: normalizar(absorcion.hb), paso: 1, trazo: '12 6' },
  { nombre: 'HbO₂', color: 'var(--hbo)', datos: normalizar(absorcion.hbo2), paso: 1, trazo: '3 6' },
  { nombre: 'Nanopartículas de oro', color: 'var(--oro)', datos: oro, paso: 5, trazo: undefined },
]
const x = (nm: number) => 85 + (nm - 680) * 2.35
const y = (valor: number) => 325 - valor * 270
const valor = (curva: typeof curvas[number], nm: number) => curva.datos[(nm - 680) / curva.paso]

function Espectros({ paso }: { paso: number }) {
  const seleccion = pares[paso - 1] ?? []
  return (
    <div className="espectros-dumani" aria-hidden={paso === 3}>
      <div className="leyenda-dumani">
        {curvas.map(c => (
          <span key={c.nombre}>
            <svg viewBox="0 0 50 10" aria-hidden="true">
              <path d="M1 5H49" stroke={c.color} strokeDasharray={c.trazo} strokeWidth="4" />
            </svg>
            {c.nombre}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 800 405" role="img" aria-label="Espectros normalizados de Hb, HbO₂ y nanopartículas de oro entre 680 y 970 nanómetros">
        {[0, .25, .5, .75, 1].map(v => (
          <g key={v}>
            <path d={`M85 ${y(v)} H767`} stroke="currentColor" opacity=".2" />
            <text x="72" y={y(v)+7} textAnchor="end">{String(v).replace('.', ',')}</text>
          </g>
        ))}
        {[680,730,780,830,880,930,970].map(nm =>
          <text key={nm} x={x(nm)} y="355">{nm}</text>)}
        <text x="426" y="395">Longitud de onda (nm)</text>
        <text transform="translate(17 190) rotate(-90)">Respuesta normalizada</text>
        {pares.slice(0,paso).map((par,i) => (
          <g key={i} opacity={paso === i+1 ? 1 : .24}>
            {par.map(nm => (
              <g key={nm}>
                <path d={`M${x(nm)} 39V325`} stroke="currentColor" strokeWidth="2" strokeDasharray="6 6"/>
                <text x={x(nm)} y="28" fontWeight="700">{nm}</text>
              </g>
            ))}
          </g>
        ))}
        {curvas.map(c => (
          <g key={c.nombre} stroke={c.color} fill="none">
            <polyline strokeWidth="3.8" strokeLinejoin="round" strokeDasharray={c.trazo}
              opacity={paso === 2 ? .45 : 1}
              points={c.datos.map((v,i) => `${x(680 + i*c.paso)},${y(v)}`).join(' ')}/>
            {paso === 2 && (
              <line className="pendiente-dumani" x1={x(740)} y1={y(valor(c,740))}
                x2={x(760)} y2={y(valor(c,760))} strokeWidth="6" pathLength="1"/>
            )}
            {seleccion.map(nm => (
              <circle key={nm} cx={x(nm)} cy={y(valor(c,nm))} r={nm === 680 && c.nombre === 'Hb' ? 10 : 5.5} strokeWidth="3.5" fill="var(--fondo)"/>
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}

function Presion({ nm }: { nm: number }) {
  return <span><i>P</i><sub>0</sub>(<b>r</b>, {nm})</span>
}

export default function MetodoDumani({ paso }: { paso: number }) {
  const final = paso === 3
  return (
    <section className="metodo-dumani" data-paso={paso}>
      <h1>Método de Dumani</h1>
      <Espectros paso={paso} />
      <div className="indicador-dumani" aria-hidden={!paso}>
        {final && <span className="resultado-dumani"><i>S</i><sub>NP</sub> = </span>}
        {pares.map(([a,b],i) => (
          <div key={a} className="razon-dumani" data-visible={paso > i} aria-hidden={paso <= i}>
            <span className="nombre-razon"><i>R</i><sub>{i+1}</sub> = </span>
            <span className="fraccion-dumani"><Presion nm={a}/><Presion nm={b}/></span>
            {final && <span className="producto-dumani">·</span>}
          </div>
        ))}
        {final && <span className="factor-dumani"><Presion nm={680}/></span>}
      </div>
      {paso > 0 && !final && (
        <p key={paso} className="intuicion-dumani">
          {paso === 1 ? (
            <>El cociente es alto tanto para el <strong style={{ color: 'var(--oro)' }}>oro</strong> como para la <strong style={{ color: 'var(--hb)' }}>Hb</strong>.</>
          ) : (
            <>De 740 a 760 nm, la respuesta del <strong style={{ color: 'var(--oro)' }}>oro</strong> disminuye y la de la <strong style={{ color: 'var(--hb)' }}>Hb</strong> y la <strong style={{ color: 'var(--hbo)' }}>HbO₂</strong> aumenta.</>
          )}
        </p>
      )}
    </section>
  )
}
