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

export default function Disposicion() {
  return (
    <svg viewBox="0 0 960 570" role="img" aria-labelledby="titulo-disposicion" style={{ width: '100%', height: '89%', color: 'var(--texto)' }}>
      <title id="titulo-disposicion">Tejido con un emisor láser circular sobre su cara superior</title>
      <Bloque x={-6.4} y={-6.4} z={0} ancho={12.8} largo={12.8} alto={12.8} tejido />
      {(['oscuro', 'claro', 'daltonismo'] as const).map(tema => (
        <image key={tema} className={`tejido tejido-${tema}`}
          href={`${import.meta.env.BASE_URL}figuras/januspa/tejido${tema === 'oscuro' ? '' : '-' + tema}.png`}
          width="960" height="570" />
      ))}
      <g stroke="#53616a" strokeWidth="1.5">
        <path d="M402 63a78 22 0 0 0 156 0v16a78 22 0 0 1-156 0Z" fill="#657580" />
        <ellipse cx="480" cy="63" rx="78" ry="22" fill="#b7c0c6" />
      </g>
      <g fill="none" stroke="currentColor" opacity=".65">
        <path d="M567 68h105" />
        <path d="M256 259h30l23-25" />
      </g>
      <g fill="currentColor" fontSize="23">
        <text x="684" y="76">Emisor láser</text>
        <text x="244" y="267" textAnchor="end">Tejido</text>
      </g>
    </svg>
  )
}
