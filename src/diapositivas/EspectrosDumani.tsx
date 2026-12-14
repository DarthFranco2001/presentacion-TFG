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

// Intersección de las dos desigualdades en cada tramo lineal de 1 nm.
// Las muestras de oro están espaciadas 5 nm, igual que en la polilínea.
function intervalos(signo: number) {
  const bandas: [number, number][] = []
  const diferencias = absorcion.hb.map((_, i) => {
    const j = Math.floor(i / 5)
    const muestra = oro[j] + (oro[Math.ceil(i / 5)] - oro[j]) * (i % 5) / 5
    return curvas.slice(0, 2).map(c => signo * (muestra - c.datos[i]))
  })
  for (let i = 0; i < diferencias.length - 1; i++) {
    let inicio = 680 + i
    let fin = inicio + 1
    for (const [j, a] of diferencias[i].entries()) {
      const b = diferencias[i + 1][j]
      if (a <= 0 && b <= 0) { fin = inicio; break }
      if (a <= 0) inicio = Math.max(inicio, 680 + i + a / (a - b))
      if (b <= 0) fin = Math.min(fin, 680 + i + a / (a - b))
    }
    if (inicio >= fin) continue
    const anterior = bandas.at(-1)
    if (anterior && anterior[1] === inicio) anterior[1] = fin
    else bandas.push([inicio, fin])
  }
  return bandas
}

const regiones = [intervalos(1), intervalos(-1)]

export default function EspectrosDumani({ paso = 0, bandas = 0 }: { paso?: number; bandas?: number }) {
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
        {regiones.slice(0, bandas).map((intervalos, i) => (
          <g key={i} className={i === 0 ? 'directo-pdi' : 'inverso-pdi'}>
            {intervalos.map(([inicio, fin]) => (
              <rect key={inicio} x={x(inicio)} y={y(1)} width={x(fin)-x(inicio)}
                height={y(0)-y(1)} fill="currentColor" fillOpacity=".24"/>
            ))}
            <text x={x(i === 0 ? 720 : 935)} y="32" fill="currentColor" fontSize="30">
              λ<tspan fontSize="19" dy={i === 0 ? -12 : 6}>k</tspan>
            </text>
          </g>
        ))}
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
