import PresionAcustica from './PresionAcustica'

// Proyección ortográfica del phantom de 12,8 mm. La profundidad z aumenta hacia abajo.
function punto(x: number, y: number, z: number) {
  return [480 + 22 * (x - y) / Math.SQRT2, 200 + 22 * (.25 * (x + y) + .9354 * z)].join(',')
}

function Bloque({ x, y, z, ancho, largo, alto, tejido = false }: {
  x: number; y: number; z: number; ancho: number; largo: number; alto: number; tejido?: boolean
}) {
  const X = x + ancho, Y = y + largo, Z = z + alto
  const caras = [
    [punto(x,y,z), punto(X,y,z), punto(X,Y,z), punto(x,Y,z)],
    [punto(X,y,z), punto(X,Y,z), punto(X,Y,Z), punto(X,y,Z)],
    [punto(x,Y,z), punto(X,Y,z), punto(X,Y,Z), punto(x,Y,Z)],
  ]
  const tonos = tejido ? ['#9abac0', '#80a9ae', '#71969b'] : ['#b2d4dd', '#526f7c', '#7595a2']
  return <g stroke={tejido ? 'currentColor' : '#415761'} strokeOpacity={tejido ? .5 : 1} strokeLinejoin="round">
    {caras.map((cara, i) => <polygon key={i} points={cara.join(' ')} fill={tonos[i]} fillOpacity={tejido ? .14 : 1} />)}
  </g>
}

export default function Disposicion({ paso, compacto = false }: { paso: number; compacto?: boolean }) {
  const absorcion = paso === 3
  return (
    <svg data-absorcion={absorcion} data-presion={paso === 4} viewBox={compacto ? "250 22 460 540" : "0 0 960 570"} role="img" aria-labelledby="titulo-disposicion" style={{ width: '100%', height: '89%', color: 'var(--texto)' }}>
      <title id="titulo-disposicion">Tejido con un emisor láser circular sobre su cara superior{paso === 4 && '. La expansión termoelástica genera presión inicial y las ondas se propagan desde las regiones absorbentes.'}{absorcion && '. Energía absorbida por unidad de volumen, calculada como la fluencia por el coeficiente de absorción local.'}{paso === 2 && '. La fluencia simulada a 840 nm se revela desde la superficie hasta el fondo del tejido.'}{paso === 1 && '. El pulso ilumina toda la cara superior del tejido.'}</title>
      <Bloque x={-6.4} y={-6.4} z={0} ancho={12.8} largo={12.8} alto={12.8} tejido />
      {(['oscuro', 'claro', 'daltonismo'] as const).map(tema => (
        <image key={tema} className={`tejido tejido-${tema}`}
          href={`${import.meta.env.BASE_URL}figuras/januspa/tejido${tema === 'oscuro' ? '' : '-' + tema}.png`}
          width="960" height="570" />
      ))}
      {paso === 1 && (
        <g className="pulso-laser">
          <polygon className="huella-laser"
            points={[punto(-6.4,-6.4,0), punto(6.4,-6.4,0), punto(6.4,6.4,0), punto(-6.4,6.4,0)].join(' ')}
            fill="#ffbb42" fillOpacity=".42" stroke="#bf821c" strokeWidth="2" />
          <ellipse className="frente-laser" cx="480" cy="79" rx="78" ry="22"
            fill="#ffd16e" stroke="#ffe8ae" strokeWidth="3" />
        </g>
      )}
      {(paso === 2 || absorcion) && (
        <g className="mapa-fluencia">
          <defs>
            <image id="atlas-fluencia" href={import.meta.env.BASE_URL + 'figuras/januspa/fluencia-840-volumen.png'}
              width="1608" height="648" />
            <linearGradient id="escala-fluencia">
              <stop stopColor="#1e133a" />
              <stop offset="25%" stopColor="#592c70" />
              <stop offset="50%" stopColor="#a84167" />
              <stop offset="75%" stopColor="#e87545" />
              <stop offset="100%" stopColor="#ffe97b" />
            </linearGradient>
          </defs>
          {/* Cada franja integra ocho planos de profundidad. Pintamos el fondo primero. */}
          <g className="volumen-fluencia">
            {Array.from({ length: 16 }, (_, indice) => {
              const capa = 15 - indice
              return <svg key={capa} className="capa-fluencia"
                x="279" y={128.6 + capa * 8 * 2.05788} width="402" height="162"
                viewBox={`${(capa % 4) * 402} ${Math.floor(capa / 4) * 162} 402 162`}
                overflow="hidden" style={{ animationDelay: `${capa * 90}ms` }}>
                <use href="#atlas-fluencia" />
              </svg>
            })}
          </g>
          <image className="volumen-absorcion" x="279" y="128.6" width="402" height="410"
            href={import.meta.env.BASE_URL + 'figuras/januspa/absorcion-840-volumen.png'} />
          <g display={compacto ? "none" : undefined} transform="translate(738 280)" fill="currentColor">
            <text x="78" textAnchor="middle" fontSize="22">
              <tspan x="78" y="-28">{absorcion ? 'Energía absorbida' : 'Fluencia'}</tspan>
              <tspan x="78" y="0" fontSize="19">{absorcion ? '(kJ/m³)' : '(J/m²)'}</tspan>
            </text>
            <rect width="212" height="32" transform="translate(54 230) rotate(-90)"
              fill="url(#escala-fluencia)" stroke="currentColor" strokeWidth="1" />
            <text x="98" y="20" dominantBaseline="hanging" fontSize="20">Máx.</text>
            <text x="98" y="230" fontSize="20">0</text>
          </g>
        </g>
      )}
      {paso === 4 && <PresionAcustica />}
      <g stroke="#53616a" strokeWidth="1.5">
        <path d="M402 63a78 22 0 0 0 156 0v16a78 22 0 0 1-156 0Z" fill="#657580" />
        <ellipse cx="480" cy="63" rx="78" ry="22" fill="#b7c0c6" />
      </g>
      <g display={compacto ? "none" : undefined} fill="none" stroke="currentColor" opacity=".65">
        <path d="M567 68h105" />
        <path d="M256 259h30l23-25" />
      </g>
      <g display={compacto ? "none" : undefined} fill="currentColor" fontSize="23">
        <text x="684" y="76">Emisor láser</text>
        <text x="244" y="267" textAnchor="end">Tejido</text>
      </g>
    </svg>
  )
}
