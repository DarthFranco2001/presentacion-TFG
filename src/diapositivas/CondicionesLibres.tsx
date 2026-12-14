import './voxeles.css'
import { Flecha } from './PlanoEspectral'
import './representacion-par.css'
import './condiciones-libres.css'

const cero = <><i>K</i> = {'{'}<b>0</b>{'}'}</>
const agente = <><b><i>κ</i></b><sub>m</sub> ≠ <b>0</b></>
const absorcion = (j: number | string, n = 'm') => <><i>κ</i><sub><i>{n}</i></sub>(λ<sub>{j}</sub>)</>
const ponderada = (j: 1 | 2, n: 'n' | 'm') => <>
  <i>ϕ</i><sub><i>i</i></sub>(λ<sub>{j}</sub>){absorcion(j,n)}
</>
const transparente = <>{absorcion(1,'n')} = 0, ∀ <i>n</i> ≠ <i>m</i></>
const criterios = {
  suma: {
    titulo: 'Resultado 10 · Suma',
    fondo: cero, interes: agente,
    nota: 'El fondo es transparente en ambas longitudes de onda y el cromóforo absorbe en al menos una.',
  },
  resta: {
    titulo: 'Resultado 11 · Resta',
    fondo: <>{ponderada(1,'n')} = {ponderada(2,'n')}, ∀ <i>n</i> ≠ <i>m</i></>,
    interes: <>{ponderada(1,'m')} ≠ {ponderada(2,'m')}</>,
    nota: <>En cada instancia <i>i</i>, el fondo se cancela y el cromóforo de interés produce una diferencia no nula.</>,
  },
  producto: {
    titulo: 'Resultado 12 · Producto de Hadamard',
    fondo: <>∃ <i>j</i> ∈ {'{1, 2}'} ∀ <i>n</i> ≠ <i>m</i>, {absorcion('j','n')} = 0</>,
    interes: <>{absorcion(1)} &gt; 0 ∧ {absorcion(2)} &gt; 0</>,
    nota: 'Todos los componentes del fondo son transparentes en una misma longitud de onda. El cromóforo absorbe en ambas.',
  },
  fijo: {
    titulo: 'Resultado 14 · Cociente con fluencias fijas y comunes',
    fondo: <>dim span(<i>K</i>) = 1</>,
    interes: <><b><i>κ</i></b><sub><i>m</i></sub> ∉ span(<i>K</i>)</>,
    nota: <>Los fondos y las concentraciones se combinan libremente. El denominador es positivo en ambas clases.</>,
  },
  cociente: {
    titulo: 'Resultado 13 · Cociente de Hadamard',
    fondo: transparente, interes: <>{absorcion(1)} &gt; 0</>,
    nota: <>El fondo debe ser transparente en <strong>λ₁</strong>, la longitud de onda del <strong>numerador</strong>.<br/>Denominador positivo en ambas clases.</>,
  },
}
type Operacion = keyof typeof criterios

function Plano({ op }: {op: Operacion}) {
  const nulo = op==='suma'
  const resta = op==='resta'
  const fijo = op==='fijo'
  const eje = (j: 1 | 2) => resta ? (
    <tspan style={{ font: 'italic 24px math, serif' }}>
      ϕ<tspan dy="6" fontSize="16">i</tspan><tspan dy="-6">(λ</tspan><tspan dy="6" fontSize="16">{j}</tspan><tspan dy="-6">)κ</tspan><tspan dy="6" fontSize="16">n</tspan><tspan dy="-6">(λ</tspan><tspan dy="6" fontSize="16">{j}</tspan><tspan dy="-6">)</tspan>
    </tspan>
  ) : `Absorción molar en λ${j===1 ? '₁' : '₂'}`
  const y = op==='cociente' || resta || fijo ? 95 : 190
  const descripcion = fijo
    ? 'Los vectores de absorción molar del fondo generan una recta. El vector del cromóforo de interés queda fuera de ella.'
    : resta
    ? 'Absorción ponderada por la fluencia en una instancia. Los tres vectores del fondo están sobre la diagonal y el del cromóforo de interés queda fuera.'
    : `Ejemplo con fondo ${nulo ? 'nulo' : 'sobre el eje de λ₂'} y cromóforo que absorbe en ambas longitudes de onda.`
  return <svg className="plano-espectral" viewBox="0 0 460 390" role="img" aria-label={descripcion}>
    <g transform="translate(58 328) scale(1 -1)">
      {Array.from({length:7},(_,i)=><path key={i} d={`M${45*(i+1)} 0V315M0 ${45*(i+1)}H315`} fill="none" stroke="currentColor" opacity=".12"/>)}
      <Flecha b={[370,0]} fina/><Flecha b={[0,326]} fina/>
      <text x="185" y="43" textAnchor="middle" transform="scale(1 -1)">{eje(1)}</text>
      <text x="163" y="-32" textAnchor="middle" transform="rotate(90) scale(1 -1)">{eje(2)}</text>
      {resta && <>
        <path d="M0 0L315 315" className="azul" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5"/>
        {[80,160,240].map((h,i)=><g key={h}>
          <Flecha b={[h,h]} tinta="azul"/>
          <text x={h-48} y={-h-6} transform="scale(1 -1)" className="azul">n = {i+1}</text>
        </g>)}
      </>}
      {fijo && <>
        <path d="M0 0L210 315" className="azul" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5"/>
        {[60,116,172].map((x,i)=><g key={x}>
          <Flecha b={[x,1.5*x]} tinta="azul"/>
          <text x={x-28} y={-1.5*x-5} transform="scale(1 -1)" className="azul">{['𝜿₁','𝜿₂','𝜿₃'][i]}</text>
        </g>)}
        <text x="214" y="-293" transform="scale(1 -1)" className="azul">span(K)</text>
      </>}
      {!nulo && !resta && !fijo && <>
        <path d="M0 0V310" className="azul" stroke="currentColor" strokeWidth="12" opacity=".26"/>
        {[80,168,260].map((h,i)=><g key={h}>
          <Flecha b={[0,h]} tinta="azul"/>
          <text x="13" y={-h} transform="scale(1 -1)" className="azul">{['𝜿₁','𝜿₂','𝜿₃'][i]}</text>
        </g>)}
      </>}
      <Flecha b={[260,y]} tinta="oro"/>
      <text className="oro" x="266" y={-y-12} transform="scale(1 -1)">{resta ? 'm' : '𝜿ₘ'}</text>
      {nulo && <>
        <circle r="7" className="azul" fill="currentColor"/>
        <text className="azul" x="12" y="-64" transform="scale(1 -1)">K = {'{0}'}</text>
      </>}
    </g>
  </svg>
}

function Condicion({ op }: {op: Operacion}) {
  const {titulo,fondo,interes,nota}=criterios[op]
  return <section className="representacion-par condicion-libre" data-operacion={op}>
    <h1>{titulo}</h1>
    <div className="desarrollo-par">
      <h2 className="azul">Fondo</h2>
      <div role="math">{fondo}</div>
      <h2 className="oro">Cromóforo de interés</h2>
      <div role="math">{interes}</div>
      <p>{nota}</p>
    </div>
    <Plano op={op}/>
  </section>
}

export function SumaLibre() { return <Condicion op="suma"/> }
export function RestaLibre() { return <Condicion op="resta"/> }
export function ProductoLibre() { return <Condicion op="producto"/> }
export function CocienteLibre() { return <Condicion op="cociente"/> }
export function CocienteFijo() { return <Condicion op="fijo"/> }
