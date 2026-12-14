import './reconstruccion.css'
import { useState } from 'react'
import sensores from './malla-840.json'
import useFotograma from './useFotograma'

// Corte axial a 1,85 mm. La cruz marca el mismo punto para las cuatro trazas.
const punto = { x: .65, y: -2.65, z: 1.85 }
const canales = [39, 45, 50, 60]
const lado = 278
const px = lado * (punto.x + 6.4) / 12.8
const py = lado * (6.4 - punto.y) / 12.8

// Misma proyección y escala para la anatomía y la presión reconstruida.
function ContornoTejido() {
  return <path d="M-14 54l153 54 153-54-153-54Z M-14 54v203l153 54 153-54V54 M139 108v203"
    fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".52" />
}

export default function Reconstruccion({ paso }: { paso: number }) {
  const volumen = paso === 1
  const [listo, preparar] = useState(false)
  const frame = useFotograma(sensores.length - 1, listo)
  const corte = volumen ? sensores.length - 1 : frame
  return (
    <svg viewBox="0 0 960 510" role="img" aria-labelledby="titulo-reconstruccion descripcion-reconstruccion"
      style={{ width: '100%', height: '90%', fill: 'currentColor' }}>
      <text id="titulo-reconstruccion" x="480" y="58" textAnchor="middle" fontSize="34">Reconstrucción</text>
      <text id="descripcion-reconstruccion" x="480" y="95" textAnchor="middle" fontSize="19">
        {volumen ? 'La imagen fotoacústica estima la presión inicial generada en el tejido.' :
          'Para cada punto se combinan las señales según su tiempo de viaje a cada transductor.'}
      </text>
      {volumen ? <g transform="translate(100 151)">
        <text x={lado/2} y="-20" textAnchor="middle" fontSize="21">Tejido de referencia</text>
        <ContornoTejido />
        <g transform="translate(-229.7 -99.6) scale(.768)">
          {(['oscuro', 'claro', 'daltonismo'] as const).map(tema => (
            <image key={tema} className={`tejido tejido-${tema}`} width="960" height="570"
              href={import.meta.env.BASE_URL + 'figuras/januspa/tejido' + (tema === 'oscuro' ? '' : '-' + tema) + '.png'} />
          ))}
        </g>
      </g> : <g transform="translate(70 164)">
        <text x="174" textAnchor="middle" fontSize="22">Señales adquiridas</text>
        {canales.map((id, i) => {
          const sensor = sensores[id]
          const tiempo = Math.hypot(sensor.x - punto.x, sensor.y - punto.y, sensor.z - punto.z) / 1.5
          const marca = 40 + 28 * tiempo
          return <g key={id} transform={`translate(0 ${43 + i * 52})`}>
            <text y="5" fontSize="16">T{i + 1}</text>
            <path d="M40 0h280" stroke="currentColor" opacity=".3" />
            <polyline points={sensor.muestras.map((v,j) => `${40 + j*2.8},${-22*v}`).join(' ')}
              fill="none" stroke="currentColor" strokeWidth="2" />
            <path d={`M${marca} -17v34`} stroke="currentColor" strokeDasharray="3 2" />
          </g>
        })}
        <text x="180" y="247" textAnchor="middle" fontSize="17">Tiempo (μs)</text>
      </g>}
      <path d="M435 278h63m-12-10 12 10-12 10" stroke="currentColor" fill="none" strokeWidth="2.5" />
      <g transform="translate(560 131)">
        <text x={lado/2} y="0" textAnchor="middle" fontSize="21">{volumen ? 'Volumen reconstruido' : 'Corte reconstruido'}</text>
        <g transform="translate(0 20)">
          {volumen && <ContornoTejido />}
          {volumen && Array.from({ length: 32 }, (_, i) => {
            const plano = 31 - i
            const distancia = plano - 4 // El corte inicial a 1,85 mm es el quinto plano.
            return <g key={plano} className="plano-reconstruido"
              style={{ animationDelay: `${850 + Math.abs(distancia) * 65}ms` }}
              transform={`matrix(.55 .194 .55 -.194 -14 ${83.3 + distancia * 6.34})`}>
              <svg width={lado} height={lado} overflow="hidden"
                viewBox={`${128 * (plano % 8)} ${128 * Math.floor(plano / 8)} 128 128`}>
                <image width="1024" height="512" href={import.meta.env.BASE_URL + 'figuras/januspa/volumen-reconstruido.png'} />
              </svg>
              {(plano === 0 || plano === 31) && <rect width={lado} height={lado} fill="none" stroke="currentColor" opacity=".45" />}
            </g>
          })}
          <g className={volumen ? 'corte-en-volumen' : undefined}>
          <svg className={volumen ? 'corte-referencia-atenuado' : undefined} width={lado} height={lado} overflow="hidden"
          viewBox={`${128*(corte%8)} ${128*Math.floor(corte/8)} 128 128`}>
          <image width="1024" height="1024" href={import.meta.env.BASE_URL + 'figuras/januspa/corte-reconstruido.png'}
            onLoad={() => preparar(true)} />
        </svg>
        <g transform={`translate(${px} ${py})`} stroke="white" fill="none">
          <path d="M-11 0h7m8 0h7M0 -11v7m0 8v7" stroke="black" strokeWidth="4" />
          <path d="M-11 0h7m8 0h7M0 -11v7m0 8v7" strokeWidth="2" />
        </g>
          {volumen && <rect width={lado} height={lado} stroke="currentColor" strokeWidth="2" fill="none" />}
          </g>
        </g>
        <text x={lado/2} y="348" textAnchor="middle" fontSize="19">{volumen ? '32 cortes a distintas profundidades' : `${frame+1} de 64 transductores`}</text>
      </g>
    </svg>
  )
}
