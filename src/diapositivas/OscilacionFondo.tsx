import { Flecha } from './PlanoEspectral'
import './representacion-par.css'
import './oscilacion-fondo.css'

// Ejemplo ascendente de una resta con fluencias y Grüneisen comunes.
// Una concentración fija desplaza por igual la respuesta de cada fondo.
const fondos = [100, 128, 166, 191, 208, 240, 267, 285, 321, 350, 370, 400]
const minimo = fondos[0]
const maximo = fondos[fondos.length - 1]
const centro = (minimo + maximo) / 2
const desplazamiento = 490
const titulos = ['Fondo homogéneo', 'Fondo heterogéneo', 'Añadimos oro', 'Oscilación del fondo']

function Distancia({ a, b, nombre }: { a: number; b: number; nombre: string }) {
  const medio = (a + b) / 2
  return <g className="medida-fondo">
    <path d={`M${a} 108V150M${b} 108V150`} stroke="currentColor" strokeWidth="1.6"/>
    <Flecha a={[medio,140]} b={[a,140]} fina/>
    <Flecha a={[medio,140]} b={[b,140]} fina/>
    <text x={medio} y="181">{nombre}</text>
  </g>
}

function Extremo({ operador }: { operador: 'inf' | 'sup' }) {
  return <span>
    <span className="extremo-fondo">{operador}<small><b>f</b> ∈ ℱ</small></span> <i>g</i>(<b>f</b>)
  </span>
}

export default function OscilacionFondo({ paso }: { paso: number }) {
  const definicion = paso === 3
  return <section className="representacion-par oscilacion">
    <h1>¿Cuánto puede variar la respuesta del tejido sin oro?</h1>
    <h2>{titulos[paso]}</h2>
    <svg viewBox="0 0 1000 220" role="img" aria-label={[
      'Las respuestas sin oro coinciden en un solo punto.',
      'Los puntos azules se separan al variar la composición del tejido.',
      'Los cuadrados con oro quedan separados de los puntos sin oro por un margen positivo.',
      'La oscilación mide la distancia entre el ínfimo y el supremo de las respuestas sin oro.',
    ][paso]}>
      <Flecha a={[30,90]} b={[970,90]} fina/>
      <g className="azul">
        <text x={centro} y="31">Sin oro</text>
        {fondos.map(x => <circle key={x} cx={paso === 0 ? centro : x} cy="90" r="7"/>)}
        {paso > 0 && <Distancia a={minimo} b={maximo} nombre={definicion ? 'Oscilación' : 'Variación del fondo'}/>}
        {definicion && <g className="limites-fondo">
          <text x={minimo} y="65">Ínfimo</text>
          <text x={maximo} y="65">Supremo</text>
        </g>}
      </g>
      {paso >= 2 && <g opacity={definicion ? .25 : 1} className="presencia-fondo">
        <g className="oro">
          <text x={centro+desplazamiento} y="31">Con oro</text>
          <g className="puntos-oro">
            {fondos.map(x => <rect key={x} x={x+desplazamiento-7} y="83" width="14" height="14" rx="1"/>)}
          </g>
        </g>
        {!definicion && <Distancia a={maximo} b={minimo+desplazamiento} nombre="Margen"/>}
      </g>}
    </svg>
    <div key={paso} className="explicacion-fondo">
      {paso === 0 && <p>Con la misma composición y las mismas condiciones físicas,<br/>todos los vóxeles dan el mismo valor.</p>}
      {paso === 1 && <p>Si cambia la composición del tejido, la respuesta puede variar<br/>incluso sin nanopartículas de oro.</p>}
      {paso === 2 && <p>¿Cuánto oro necesitamos para distinguir su aporte<br/>de la variación natural del tejido?</p>}
      {definicion && <>
        <div role="math">
          <span className="azul">osc<sub>ℱ</sub> <i>g</i></span>
          {' ≔ '}<Extremo operador="sup"/> − <Extremo operador="inf"/>
        </div>
        <p><i>g</i>(<b>f</b>) es el valor de la operación para un fondo <b>f</b> sin oro.</p>
      </>}
    </div>
  </section>
}
