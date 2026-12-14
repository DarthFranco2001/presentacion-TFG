import { useEffect, useRef, useState, type CSSProperties } from 'react'
import './equilibrio.css'

const nucleos = [
  [207, 127], [285, 61], [388, 105], [352, 198], [246, 199],
]

const escalaMolecular = .46

function generarMoleculas() {
  let semilla = 840
  function azar() {
    semilla = (1664525 * semilla + 1013904223) >>> 0
    return semilla / 4294967296
  }

  // Centros y orientaciones del tejido en equilibrio, en coordenadas del SVG.
  const posiciones = [
    [265, 777, 156], [444, 131, 174], [915, 765, 125], [1180, 907, 86],
    [324, 425, 94], [727, 250, 108], [947, 421, 136], [137, 194, 106],
    [1181, 573, 116], [645, 909, 270], [1087, 137, 207], [599, 584, 6],
    [88, 1014, 130], [377, 1029, 108], [93, 527, 177], [911, 1030, 223],
    [1234, 323, 5], [853, 80, 117], [484, 365, 114], [506, 756, 122],
    [817, 602, 1], [376, 663, 151], [82, 831, 349], [644, 84, 22],
    [135, 372, 306], [1073, 729, 219], [632, 428, 145], [307, 241, 321],
    [886, 236, 55], [992, 586, 25], [701, 717, 150], [1079, 1030, 306],
    [1037, 289, 72], [266, 82, 3], [246, 937, 20], [801, 877, 341],
    [1237, 84, 209], [537, 1027, 138], [451, 522, 247], [394, 870, 90],
    [1023, 881, 243], [569, 230, 64], [248, 566, 261], [1233, 724, 171],
    [789, 397, 339], [1114, 428, 233], [751, 1028, 238], [137, 681, 336],
  ]

  return posiciones.map(([x, y, angulo]) => {
    const atomos = nucleos.map(([cx, cy]) => {
      const direccion = azar() * 2 * Math.PI
      return { cx, cy, dx: 8 * Math.cos(direccion), dy: 8 * Math.sin(direccion) }
    })

    // Interpolar posición y desplazamiento mantiene los puntos sobre el enlace.
    const marcas = atomos.flatMap((a, indice) => {
      const b = atomos[(indice + 1) % atomos.length]
      const distancia = Math.hypot(b.cx - a.cx, b.cy - a.cy)
      return [0, .5 - 16 / distancia, .5, .5 + 16 / distancia].map(t => ({
        cx: a.cx + t * (b.cx - a.cx),
        cy: a.cy + t * (b.cy - a.cy),
        radio: t === 0 ? 13 : 3.8,
        estilo: {
          '--dx': (a.dx + t * (b.dx - a.dx)) + 'px',
          '--dy': (a.dy + t * (b.dy - a.dy)) + 'px',
        } as CSSProperties,
      }))
    })
    return {
      x, y,
      transformacion: `translate(${x} ${y}) rotate(${angulo}) scale(${escalaMolecular}) translate(-300 -135)`,
      ritmo: { '--periodo': (.72 + azar() * .36) + 's', '--fase': -azar() + 's' } as CSSProperties,
      marcas,
    }
  })
}

const moleculas = generarMoleculas()

// Puntos de interacción en el plano del tejido, tras el encuadre del pulso.
function centro(indice: number) {
  const { x, y } = moleculas[indice]
  return [152 + .77 * x, 250 + .77 * y]
}

// Trayectorias ilustrativas. Los fotones dispersados pueden salir o ser absorbidos después.
const trayectorias = [
  { x: 246, puntos: [[246, 396], [-45, 615]] },
  { x: 384, puntos: [[384, 563], centro(0)], absorcion: 0 },
  { x: 522, puntos: [centro(1)], absorcion: 1 },
  { x: 660, puntos: [[660, 430], centro(11), [735, 917], [902, 1160]] },
  { x: 798, puntos: [[798, 560], centro(2)], absorcion: 2 },
  { x: 936, puntos: [[936, 358], [1095, 648], [1365, 490]] },
  { x: 1074, puntos: [centro(8)], absorcion: 8 },
].map(({ x, puntos, absorcion }) => {
  const ruta = [[x, 220], ...puntos]
  let longitud = 0
  const tramos = puntos.map(([finX, finY], i) => {
    const [inicioX, inicioY] = ruta[i]
    const dx = finX - inicioX, dy = finY - inicioY
    const inicio = longitud
    const distancia = Math.hypot(dx, dy)
    longitud += distancia
    return { inicioX, inicioY, dx, dy, inicio, distancia }
  })
  return { x, ruta: ruta.join(' '), tramos, longitud, absorcion }
})

const alcance = Math.max(...trayectorias.map(ruta => ruta.longitud)) + 160

function Interacciones() {
  const [avance, cambiarAvance] = useState(0)
  useEffect(() => {
    const inicio = performance.now()
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let solicitud = 0
    function animar(ahora: number) {
      const distancia = reducido ? alcance : Math.min(alcance, (ahora - inicio) * .21)
      cambiarAvance(distancia)
      if (distancia < alcance) solicitud = requestAnimationFrame(animar)
    }
    solicitud = requestAnimationFrame(animar)
    return () => cancelAnimationFrame(solicitud)
  }, [])

  return (
    <g className="interacciones">
      {trayectorias.map(({ x, ruta, tramos, longitud, absorcion }) => {
        const tramo = tramos.find(t => avance < t.inicio + t.distancia)
        const fraccion = tramo ? (avance - tramo.inicio) / tramo.distancia : 0
        const transcurrido = Math.max(0, avance - longitud)
        return (
          <g key={x}>
            <polyline points={ruta} fill="none" stroke="currentColor" strokeWidth="4"
              strokeLinejoin="round" opacity=".52" strokeDasharray={longitud}
              strokeDashoffset={Math.max(0, longitud - avance)} />
            {tramo && (
              <use href="#foton-equilibrio" x={tramo.inicioX + tramo.dx * fraccion}
                y={tramo.inicioY + tramo.dy * fraccion} />
            )}
            {!tramo && absorcion !== undefined && (
              <g transform="translate(152 250) scale(.77)">
                <use href="#contorno-absorcion" stroke="currentColor" strokeWidth="6" transform={moleculas[absorcion].transformacion}
                  fillOpacity={.14 + .62 * Math.exp(-transcurrido / 48)} />
              </g>
            )}
          </g>
        )
      })}
    </g>
  )
}

// El fotón que incide en x = 522 se absorbe en esta molécula.
const seleccionada = 1
const foco = moleculas[seleccionada]
const escala = 3.1 / escalaMolecular
const encuadre = `translate(${660 - foco.x * escala}px, ${555 - foco.y * escala}px) scale(${escala})`

// Los dos contornos comparten cuatro segmentos de Bézier para interpolar la forma.
const reposo = [
  150, 139, 148, 65, 218, 12, 294, 12, 373, 12, 449, 50, 450, 127,
  451, 199, 389, 255, 305, 258, 221, 261, 152, 211, 150, 139,
]
const excitada = [
  172, 134, 166, 54, 241, 31, 294, 23, 371, 11, 460, -60, 482, 80,
  499, 188, 391, 248, 304, 242, 231, 237, 179, 223, 172, 134,
]

function contorno(puntos: number[]) {
  return `M${puntos[0]} ${puntos[1]} C${puntos.slice(2).join(' ')} Z`
}

function NubeElectronica({ relajacion }: { relajacion: boolean }) {
  const [progreso, actualizar] = useState(relajacion ? 1 : 0)
  const posicion = useRef(progreso)
  const primeraEntrada = useRef(true)
  useEffect(() => {
    const origen = posicion.current
    const destino = relajacion ? 0 : 1
    const espera = primeraEntrada.current && !relajacion ? 1050 : 0
    const inicio = performance.now() + espera
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let solicitud = 0
    function animar(ahora: number) {
      primeraEntrada.current = false
      const t = reducido ? 1 : Math.min(1, Math.max(0, (ahora - inicio) / 1500))
      posicion.current = origen + (destino - origen) * t * t * (3 - 2 * t)
      actualizar(posicion.current)
      if (t < 1) solicitud = requestAnimationFrame(animar)
    }
    solicitud = requestAnimationFrame(animar)
    return () => cancelAnimationFrame(solicitud)
  }, [relajacion])

  const puntos = reposo.map((valor, i) => valor + (excitada[i] - valor) * progreso)
  return (
    <g>
      <use href="#contorno-absorcion" fill="none" stroke="currentColor" strokeWidth="1.3"
        strokeDasharray="4 4" opacity={progreso * .4} />
      <path d={contorno(puntos)} fill="var(--luz)" fillOpacity=".18" stroke="var(--luz)" strokeWidth="3" />
    </g>
  )
}

// Secuencia didáctica por proximidad al foco. Los tiempos son de presentación.
const vecinas = moleculas
  .map(({ x, y }, indice) => ({ indice, distancia: Math.hypot(x - foco.x, y - foco.y) }))
  .filter(({ distancia }) => distancia > 0 && distancia < 270)
  .sort((a, b) => a.distancia - b.distancia)

const regionCaliente = [foco, ...vecinas.map(v => moleculas[v.indice])]
const centroX = regionCaliente.reduce((suma, m) => suma + m.x, 0) / regionCaliente.length
const centroY = regionCaliente.reduce((suma, m) => suma + m.y, 0) / regionCaliente.length

// Desplazamiento ilustrativo de los centros. La respuesta exterior se atenúa
// y empieza más tarde cuanto más lejos está la molécula de la zona caliente.
// El mismo desplazamiento llega primero a las moléculas más cercanas al foco.
const velocidad = 190 // unidades del dibujo por segundo
const semiancho = 275
const movimientos = moleculas.map(m => {
  const dx = m.x - centroX
  const dy = m.y - centroY
  const distancia = Math.hypot(dx, dy)
  const interior = regionCaliente.includes(m)
  const factor = interior ? .22 : Math.min(.18, 15500 / (distancia * distancia))
  const radio = distancia * (1 + factor)
  const amplitud = 44 * Math.min(1, radio / 175, 700 / radio)
  return {
    ...m.ritmo,
    '--paso-onda': (.65 + radio / velocidad) + 's',
    '--maximo-onda': `${dx * (factor + amplitud / distancia)}px ${dy * (factor + amplitud / distancia)}px`,
    '--desplazamiento': `${dx * factor}px ${dy * factor}px`,
    '--retraso': interior ? '0ms' : `${distancia * .85}ms`,
  } as CSSProperties
})

function useTransferencia(activa: boolean) {
  const [cantidad, mostrar] = useState(0)
  useEffect(() => {
    if (!activa) return
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const tiempos = vecinas.map((_, i) =>
      window.setTimeout(() => mostrar(i + 1), reducido ? 0 : 1050 + 250 * i)
    )
    return () => {
      tiempos.forEach(id => window.clearTimeout(id))
      mostrar(0)
    }
  }, [activa])
  return activa ? vecinas.slice(0, cantidad).map(v => v.indice) : []
}

const descripciones = [
  'Tejido en equilibrio con cinco núcleos que vibran suavemente dentro de cada nube electrónica',
  'Pulso breve de luz láser monocromática que incide desde arriba sobre el tejido',
  'Algunos fotones cambian de dirección y salen del tejido. Otros son absorbidos por las moléculas resaltadas.',
  'Vista ampliada de una molécula que absorbió un fotón. Su nube electrónica se deforma y la línea discontinua indica su forma inicial.',
  'La nube electrónica recupera su forma inicial y los núcleos vibran con mayor amplitud.',
  'La vista vuelve al tejido. La agitación se transmite a las moléculas cercanas y la temperatura aumenta en esa región.',
  'Expansión termoelástica. Las moléculas calientes se separan y desplazan hacia afuera a las moléculas vecinas.',
  'La onda se propaga desde la región caliente. Las moléculas vecinas se acercan durante la compresión y se separan durante la dilatación.',
]

export default function Equilibrio({ paso }: { paso: number }) {
  const ampliar = paso === 3 || paso === 4
  const relajacion = paso === 4
  const transferencia = paso >= 5
  const expansion = paso >= 6
  const onda = paso === 7
  const receptoras = useTransferencia(transferencia)
  return (
    <section className="portada equilibrio" data-pulso={paso > 0 && !transferencia}
      data-ampliada={ampliar} data-transferencia={transferencia} data-expansion={expansion} data-onda={onda}
      style={{ '--intervalo': (semiancho / velocidad) + 's' } as CSSProperties}>
      <svg viewBox="0 0 1320 1110" fill="currentColor" role="img"
        aria-label={descripciones[paso]}>
        <defs>
          <path id="contorno-absorcion" d={contorno(reposo)} />
          <use id="nube-equilibrio" href="#contorno-absorcion" fillOpacity=".06" stroke="currentColor" strokeWidth="4" />
          <g id="foton-equilibrio">
            <circle r="40" fill="currentColor" />
            <path d="M-30 0 C-25 -19 -20 -19 -15 0 S-5 19 0 0 S10 -19 15 0 S25 19 30 0"
              fill="none" stroke="var(--fondo)" strokeWidth="6" strokeLinecap="round" />
          </g>
        </defs>
        <g className="moleculas-equilibrio" style={{ transform: ampliar ? encuadre : undefined }}>
          {moleculas.map(({ transformacion, marcas }, i) => (
            <g key={i} transform={transformacion} style={movimientos[i]} data-relajacion={(relajacion || transferencia) && i === seleccionada}
              data-caliente={transferencia && (i === seleccionada || receptoras.includes(i) || (expansion && regionCaliente.includes(moleculas[i])))}
              data-compartida={(expansion || receptoras.length > 0) && i === seleccionada}
              opacity={ampliar && i !== seleccionada ? 0 : 1}>
              <g className="estructura-molecular">
                {ampliar && i === seleccionada ? <NubeElectronica relajacion={relajacion} /> : <use href="#nube-equilibrio" />}
                <use className="calor-local" href="#contorno-absorcion" />
                {marcas.map(({ cx, cy, radio, estilo }, j) => (
                  <circle key={j} cx={cx} cy={cy} r={radio} style={estilo} />
                ))}
              </g>
            </g>
          ))}
        </g>
        {paso === 1 && (
          <g className="pulso-monocromatico">
            {trayectorias.map(({ x }) => (
              <use key={x} href="#foton-equilibrio" x={x} />
            ))}
          </g>
        )}
        {paso === 2 && <Interacciones />}
      </svg>
      <ul>
        {onda && (
          <>
            <li className="compresion"><span aria-hidden="true">●●●</span>Compresión</li>
            <li className="dilatacion"><span aria-hidden="true">● ● ●</span>Dilatación</li>
          </>
        )}
        {paso === 6 && <li>Expansión termoelástica</li>}
        {paso === 5 && (
          <>
            <li>Transferencia de energía</li>
            <li>Aumento local de temperatura</li>
          </>
        )}
        {ampliar && <li>{relajacion ? 'Relajación vibracional' : 'Excitación electrónica'}</li>}
        {paso < 3 && (
          <>
            <li>{paso === 2 ? 'Dispersión' : 'Equilibrio térmico y mecánico'}</li>
            <li>{paso === 2 ? 'Absorción' : 'Pulso breve monocromático'}</li>
          </>
        )}
      </ul>
    </section>
  )
}
