import { useState } from 'react'
import OndasAcusticas from './OndasAcusticas'
import sensores from './malla-840.json'
import useFotograma from './useFotograma'

// Modelo acústico homogéneo a 1,5 mm/μs, con la presión inicial de JanusPA a 840 nm.
// Las 64 series comparten normalización y un intervalo de muestreo de 0,1 μs.
const canales = [39, 45, 50, 60]
function proyectar(x: number, y: number, z: number) {
  return [270 + 22 * (x - y) / Math.SQRT2, 120 + 22 * (.25 * (x + y) + .9354 * z)]
}
const caraSuperior = [[-6.4,-6.4],[6.4,-6.4],[6.4,6.4],[-6.4,6.4]]
const borde = (z: number) => caraSuperior.map(([x,y]) => proyectar(x,y,z).join(',')).join(' ')

export default function ArregloTransductores() {
  const ultimo = sensores[0].muestras.length - 1
  const [listo, preparar] = useState(false)
  const frame = useFotograma(ultimo, listo)
  function transductor(sensor: typeof sensores[number], id: number) {
    const [x,y] = proyectar(sensor.x,sensor.y,sensor.z)
    const amplitud = Math.abs(sensor.muestras[frame])
    const canal = canales.indexOf(id)
    return <g key={id} transform={`translate(${x} ${y})`}>
      <circle r={3.5 + amplitud * 12} fill="currentColor" opacity={.12 + .85 * amplitud} />
      <circle r={canal >= 0 ? 6 : 3} fill="var(--fondo)" stroke="currentColor" />
      {canal >= 0 && <text x="9" y="-7" fontSize="16" fill="currentColor"
        stroke="var(--fondo)" strokeWidth="3" paintOrder="stroke">T{canal + 1}</text>}
    </g>
  }
  return (
    <svg data-presion="true" viewBox="0 -60 1000 560" role="img" aria-labelledby="titulo-arreglo" aria-describedby="descripcion-arreglo"
      style={{ width: '100%', height: '90%' }}>
      <desc id="descripcion-arreglo">Malla de transductores en las cuatro caras laterales del tejido y presión registrada por cuatro canales</desc>
      <text id="titulo-arreglo" x="500" y="-8" textAnchor="middle" fontSize="34" fill="currentColor">Adquisición</text>
      <g fill="none" stroke="currentColor" strokeOpacity=".38">
        <polygon points={borde(0)} /><polygon points={borde(12.8)} />
        {caraSuperior.map(([x,y]) => <polyline key={x + ',' + y}
          points={[proyectar(x,y,0), proyectar(x,y,12.8)].map(p => p.join(',')).join(' ')} />)}
      </g>
      <g opacity=".3">{sensores.slice(0,32).map(transductor)}</g>
      {(['oscuro','claro','daltonismo'] as const).map(tema => (
        <image key={tema} className={`tejido tejido-${tema}`} x="-210" y="-80" width="960" height="570"
          href={import.meta.env.BASE_URL + 'figuras/januspa/tejido' + (tema === 'oscuro' ? '' : '-' + tema) + '.png'} />
      ))}
      <svg width="535" height="500" overflow="hidden">
        <g transform="translate(-210 -80)">
          <OndasAcusticas fotograma={frame} alCargar={() => preparar(true)} />
        </g>
      </svg>
      {sensores.slice(32).map((sensor,i) => transductor(sensor,i+32))}
      <g transform="translate(555 85)" fill="currentColor">
        <text x="170" textAnchor="middle" fontSize="23">Presión relativa</text>
        {canales.map((id,i) => (
          <g key={id} transform={`translate(0 ${58 + i * 68})`}>
            <text y="6" fontSize="18">T{i+1}</text>
            <path d="M37 0h310" stroke="currentColor" opacity=".28" />
            <polyline points={sensores[id].muestras.slice(0,frame+1).map((p,j) =>
              `${37 + j * 310 / ultimo},${-29 * p}`).join(' ')} fill="none" stroke="currentColor" strokeWidth="2.2" />
          </g>
        ))}
        <path d="M37 295h310" stroke="currentColor" />
        <text x="192" y="323" textAnchor="middle" fontSize="20">Tiempo (μs)</text>
      </g>
    </svg>
  )
}
