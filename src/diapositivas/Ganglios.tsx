import { useEffect, useState } from 'react'
import './ganglios.css'

const capsula = 'M235 289 C203 310 198 346 133 335 C38 318 23 206 85 136 C136 78 251 62 343 95 C438 129 486 249 412 313 C366 353 320 327 295 299 Q267 269 235 289Z'
// Las partículas se detienen junto a la cápsula, antes de la captación celular.
const aferentes = [
  {
    ruta: 'M30 47 C88 61 58 115 94 127',
    duracion: 2.8,
    llegadas: [[119,120],[105,135],[83,152],[110,126],[95,139],[85,142],[96,129]],
  },
  {
    ruta: 'M220 13 C217 51 247 56 236 83',
    duracion: 2.2,
    llegadas: [[212,96],[258,92],[225,99],[248,96],[237,101],[225,89],[237,90]],
  },
  {
    ruta: 'M450 40 C386 61 430 108 384 120',
    duracion: 3,
    llegadas: [[358,114],[391,142],[370,126],[382,136],[368,116],[391,130],[380,125]],
  },
]
const vasos = [...aferentes.map(vaso => vaso.ruta), 'M266 265 C238 316 311 341 279 397'].join(' ')
const foliculos = [
  [97,191,22,30,28], [143,147,26,23,-35], [201,126,23,21,0],
  [259,122,24,20,10], [319,135,26,22,25], [371,168,24,29,-37],
  [408,223,20,26,-8], [393,278,25,22,-30], [345,291,19,16,20],
  [94,253,21,25,-15], [132,294,20,23,-44], [181,300,19,15,-20],
]
const foco = 'M113 160 C102 140 134 131 146 121 Q165 101 194 106 C218 94 225 112 245 108 C274 101 299 134 276 157 C279 183 253 181 250 205 Q244 230 213 221 C193 242 183 209 160 217 C131 222 134 199 118 190 Q103 183 113 160Z'

function Inyeccion() {
  return (
    <g className="inyeccion-oro">
      {aferentes.map(({ ruta, duracion, llegadas }, vaso) => (
        <g key={ruta}>
          {llegadas.map(([x, y], i) => (
            <circle key={i} r="4.6" style={{
              offsetPath: `path("${ruta} L${x} ${y}")`,
              animationDelay: `${i * .48 + vaso * .14}s`,
              animationDuration: `${duracion + (llegadas.length - i) * .07}s`,
            }} />
          ))}
        </g>
      ))}
    </g>
  )
}

// Recorridos ilustrativos desde los tres vasos aferentes.
const destinosSano = [
  [[173,306],[124,292],[91,251],[157,254],[201,262],[117,218],[83,195],[172,204],[133,173],[161,132]],
  [[242,247],[213,211],[277,210],[240,174],[188,168],[299,163],[218,134],[256,111],[283,132],[194,107]],
  [[328,286],[389,302],[359,263],[420,259],[310,242],[385,224],[345,207],[407,186],[360,161],[327,125]],
]
const periferia = [
  'M108 141 C65 180 56 269 117 303 Q156 330 195 305',
  'M233 96 Q306 93 366 137',
  'M384 137 C450 201 442 294 374 311 Q340 317 310 286',
]

function Distribucion({ metastasico }: { metastasico: boolean }) {
  return (
    <g className="distribucion-oro">
      {destinosSano.map((destinos, vaso) => {
        const [x0, y0] = aferentes[vaso].llegadas[1]
        const cantidad = metastasico ? [7, 4, 7][vaso] : destinos.length
        return destinos.slice(0, cantidad).map(([x, y], i) => {
          const curva = i % 2 ? 24 : -24
          const ruta = metastasico ? periferia[vaso]
            : `M${x0} ${y0} C${x0 + curva} ${y0 + 30} ${x - curva} ${y - 25} ${x} ${y}`
          const fraccion = (cantidad - i) / cantidad
          return (
            <g key={`${vaso}-${i}`} className="celula-cargada" style={{
              offsetPath: `path("${ruta}")`,
              offsetDistance: metastasico ? `${100 * fraccion}%` : '100%',
              animationDelay: `${.85 + (metastasico ? .66 : .48) * i + .1 * vaso}s`,
              animationDuration: `${metastasico ? 5.9 * fraccion : .85 + 4.9 * fraccion}s`,
            }}>
              <g transform={`rotate(${i * 137 + vaso * 45})`}>
                <path d="M-12 0 Q-13 -10 -4 -10 Q3 -14 9 -7 Q15 -4 11 5 Q9 12 1 10 Q-11 13 -12 0Z"
                  fill="var(--foliculo)" stroke="var(--borde)" strokeWidth="1.6"/>
                <path d="M-2 -6 Q-8 -1 -3 6 Q-12 5 -9 -3 Q-7 -8 -2 -6" fill="var(--linfa)"/>
                <g fill="#ffdb50" stroke="#704410" strokeWidth=".7">
                  <circle cx="2" cy="-4" r="3.4"/>
                  <circle cx="6" cy="1" r="3.4"/>
                  <circle cx="0" cy="3" r="3.4"/>
                </g>
              </g>
            </g>
          )
        })
      })}
    </g>
  )
}

function Ganglio({ paso, metastasico = false }: { paso: number; metastasico?: boolean }) {
  return (
    <figure>
      <div className="vista-ganglio">
        <svg viewBox="0 0 500 410" role="img" aria-hidden={paso === 4} aria-label={paso >= 3
          ? (metastasico ? 'Macrófagos con oro en la periferia del ganglio metastásico' : 'Macrófagos con oro distribuidos por todo el ganglio sano')
          : metastasico
          ? 'Corte del ganglio con un foco metastásico en la zona superior izquierda y vasos linfáticos'
          : 'Corte del ganglio con tres vasos linfáticos aferentes y uno eferente en el hilio'}>
          <g fill="none" strokeLinecap="round">
            <path d={vasos} stroke="var(--borde)" strokeWidth="18" />
            <path d={vasos} stroke="var(--linfa)" strokeWidth="12" />
            <path d="M57 56 Q77 60 70 77 M222 41 Q237 46 232 61 M424 52 Q406 60 415 78 M278 328 Q290 338 288 351"
              stroke="var(--borde)" strokeWidth="2.5" />
          </g>
          <path d={capsula} fill="var(--corteza)" stroke="var(--borde)" strokeWidth="11"/>
          <path d={capsula} fill="none" stroke="var(--linfa)" strokeWidth="5"/>
          <g fill="none" stroke="var(--linfa)" strokeLinecap="round">
            <path d="M264 277 Q236 230 180 235 T126 214 M262 264 Q294 208 364 224 M260 256 Q255 207 281 170"
              strokeWidth="14"/>
            <path d="M170 236 Q149 254 117 270 M222 244 Q198 265 211 290 M210 235 Q196 192 159 178 M198 210 L206 174 M262 212 Q235 194 233 155 M291 231 Q316 209 310 167 M327 222 Q361 238 353 265 M349 223 L380 202 M304 227 Q310 255 329 264"
              strokeWidth="6"/>
          </g>
          {foliculos.map(([x,y,rx,ry,angulo]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${angulo})`}>
              <ellipse rx={rx} ry={ry} fill="var(--foliculo)" />
              <ellipse cx="1" cy="-2" rx={rx*.59} ry={ry*.57} fill="var(--centro)" />
            </g>
          ))}
          {metastasico && (
            <g>
              <defs>
                <pattern id="celulas-metastasis" width="32" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(16)">
                  <rect width="32" height="30" fill="var(--foco)"/>
                  <circle cx="8" cy="6" r="4" fill="var(--nucleo)"/>
                  <ellipse cx="23" cy="19" rx="5" ry="4" fill="var(--nucleo)"/>
                </pattern>
              </defs>
              <path d={foco} fill="url(#celulas-metastasis)" stroke="var(--nucleo)" strokeWidth="2.5"/>
            </g>
          )}
          {paso > 0 && paso < 3 && <Inyeccion />}
          {paso >= 3 && <Distribucion metastasico={metastasico} />}
        </svg>
        <img
          src={`${import.meta.env.BASE_URL}figuras/dumani-2017/${metastasico ? 'metastasico' : 'sano'}.png`}
          alt={`Imagen fotoacústica del ganglio ${metastasico ? 'metastásico' : 'sano'} a las 24 horas de la inyección`}
          aria-hidden={paso !== 4}
        />
      </div>
      <figcaption>{metastasico ? 'Ganglio metastásico' : 'Ganglio sano'}</figcaption>
    </figure>
  )
}

const particulas = [[-86,43,3],[-49,74,2],[-17,24,4],[12,65,0],[45,35,5],[78,78,1],[104,21,0]]
const finCaptacion = 7200

function progreso(t: number, inicio: number, fin: number) {
  const u = Math.min(1, Math.max(0, (t - inicio) / (fin - inicio)))
  return u * u * (3 - 2 * u)
}

function Macrofago({ salir }: { salir: boolean }) {
  const [tiempoActual, situar] = useState(0)
  const t = salir ? finCaptacion : tiempoActual
  useEffect(() => {
    if (salir) return
    const inicio = performance.now()
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cuadro: number
    function animar(ahora: number) {
      const tiempo = reducir ? finCaptacion : Math.min(finCaptacion, ahora - inicio)
      situar(tiempo)
      if (tiempo < finCaptacion) cuadro = requestAnimationFrame(animar)
    }
    cuadro = requestAnimationFrame(animar)
    return () => cancelAnimationFrame(cuadro)
  }, [salir])

  const entrada = progreso(t, 2200, 4100)
  const cierre = progreso(t, 3700, 4750)
  const traslado = progreso(t, 4750, 6600)
  const agregado = progreso(t, 5300, finCaptacion)
  const cuello = 46 * (1 - cierre)
  const x = 357 + 39 * traslado
  const y = 124 + 46 * entrada + 76 * traslado
  const radio = 46 - 18 * agregado
  // La invaginación se cierra en la parte superior de la vesícula.
  const membrana = cierre < 1
    ? `C297 124 302 124 ${357-cuello} 124
       C${357-cuello-25*cierre} 124 311 ${y-25*entrada} 311 ${y}
       C311 ${y+61*entrada} 403 ${y+61*entrada} 403 ${y}
       C403 ${y-25*entrada} ${357+cuello+25*cierre} 124 ${357+cuello} 124
       C412 124 420 124 432 124`
    : 'C318 124 391 124 432 124'

  return (
    <figure className="macrofago" aria-hidden={salir}>
      <svg viewBox="0 0 640 410" role="img" aria-label="La membrana del macrófago envuelve las nanopartículas de oro, que se agrupan dentro de una vesícula.">
        <path fill="var(--corteza)" stroke="var(--borde)" strokeWidth="4" d={`
          M285 124 ${membrana}
          C475 122 518 77 512 111 C508 146 482 147 525 169
          C583 198 535 217 558 253 C585 294 534 266 517 308
          C497 358 470 320 434 357 C404 388 385 352 341 371
          C276 400 287 355 230 359 C162 365 200 326 136 314
          C80 304 118 277 91 250 C49 209 119 219 116 179
          C112 129 176 155 172 105 C168 66 225 129 250 118 Q268 115 285 124Z`} />
        <path fill="var(--linfa)" stroke="var(--foliculo)" strokeWidth="7"
          d="M274 178 C323 187 296 219 271 232 C237 251 272 281 306 288 C350 300 305 348 234 322 C132 285 169 155 274 178Z"/>
        <g fill="var(--foliculo)">
          {[[158,190,9],[141,215,5],[312,253,9],[328,319,5],[436,184,8],[462,201,5],[484,267,12],[370,325,9],[215,154,6],[442,305,6]].map(([cx,cy,r]) =>
            <circle key={cx} cx={cx} cy={cy} r={r}/>)}
        </g>
        {cierre === 1 && <circle cx={x} cy={y} r={radio} fill="var(--linfa)" stroke="var(--borde)" strokeWidth="3"/>}
        <g fill="#ffdb50" stroke="#704410" strokeWidth="1.5">
          {particulas.map(([dx, inicio, sector], i) => {
            const angulo = sector * Math.PI / 3
            const llegada = progreso(t, 1100 + i * 65, 2450 + i * 60)
            const distancia = i === 3 ? 0 : 28 - 14 * agregado
            const px = x + dx * (1 - llegada) + distancia * Math.cos(angulo) * llegada
            const centro = y - 40 * (1 - entrada)
            const py = inicio + (centro + distancia * Math.sin(angulo) - inicio) * llegada
            return <circle key={i} cx={px} cy={py} r="7" />
          })}
        </g>
      </svg>
      <figcaption>Macrófago</figcaption>
    </figure>
  )
}

export default function Ganglios({ paso }: { paso: number }) {
  const zoom = paso === 2
  return (
    <section className="anatomia-ganglios" data-zoom={zoom} data-distribucion={paso >= 3} data-imagen={paso === 4} aria-label="Ganglios linfáticos y captación del agente de contraste">
      <div className="par-ganglios" aria-hidden={zoom}>
        <Ganglio paso={paso} />
        <Ganglio metastasico paso={paso} />
      </div>
      {paso === 4 && (
        <footer className="fuente-ganglios">Dumani et al. (2017) · Fig. 3 · 24 h tras la inyección</footer>
      )}
      {paso >= 2 && <Macrofago salir={paso >= 3} />}
    </section>
  )
}
