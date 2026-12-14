import { Curva, Ejes, Fraccion, Pagina } from './GraficasConcentracion'

// Ejemplo en unidades relativas, con κₘ(λ₂) = 1. Los cruces y las curvas
// se calculan para los mismos fondos y el mismo espectro del agente.
const k1 = .9, k2 = 1, rango = 2.4
const fondos = [[.36, 1], [.48, 1], [.6, 1], [.18, 1]]
const razones = fondos.map(([a,b]) => a/b)
const maximo = Math.max(...razones)
const minimo = Math.min(...razones)
const cruces = fondos.map(([a,b]) => (maximo*b-a)/(k1-maximo*k2))
const critico = Math.max(...cruces)
const y = (q:number) => 270-240*q
const qMax = <span className="azul"><i>q</i><sub>máx</sub></span>
const c = <i>c<sub>m</sub></i>
const cCritica = <span className="oro"><i>c</i><sup>†,↑</sup></span>
const componente = (j:number) => <>[<b>f</b>]<sub>{j}</sub></>
const aporte = (j:number) => <>{componente(j)} + {c}κ<sub>m</sub>(λ<sub>{j}</sub>)</>
const titulos = [
  '¿Qué valor debemos superar?',
  'Despejamos la concentración',
  'Cada fondo tiene su propio cruce',
  'El último cruce fija la concentración crítica',
]

export default function CriticaCociente({ paso }: { paso: number }) {
  const final = paso === 3
  return <Pagina titulo="Resultado 19 · Concentración crítica del cociente"
    nota="Caso ascendente · Fluencias fijas, positivas y comunes · Denominadores positivos">
    <div className="columnas-c critica-cociente">
      <div key={paso} className="entrada-c">
        <h2>{titulos[paso]}</h2>
        {paso === 0 && <div role="math">
          {qMax} := <span className="maximo-c">máx<small><b>f</b> ∈ ℱ</small></span>{' '}
          <Fraccion arriba={componente(1)} abajo={componente(2)}/>
        </div>}
        <div role="math">
          {paso === 0 ? <>
            <Fraccion arriba={aporte(1)} abajo={aporte(2)}/> &gt; {qMax}
          </> : <>
            {final ? <>{cCritica} = <span className="maximo-c">máx<small><b>f</b> ∈ ℱ</small></span></> : <>{c} &gt;</>}
            {' '}<Fraccion arriba={<>{qMax}{componente(2)} − {componente(1)}</>}
              abajo={<>κₘ(λ₁) − {qMax}κₘ(λ₂)</>}/>
          </>}
        </div>
        {final ? <div role="math">inf <i>C</i> &gt; {cCritica}</div> :
          <p className="detalle-c">{[
            'El borde superior de la banda azul marca el mayor cociente sin oro.',
            'En el cruce igualamos el máximo del fondo. Para superarlo necesitamos más oro.',
            'Cada curva representa una composición distinta del tejido. Los puntos marcan dónde alcanza el máximo sin oro.',
          ][paso]}</p>}
      </div>
      <Ejes etiqueta="Cociente normalizado" descripcion={titulos[paso]}>
        <rect x="54" width="360" y={y(maximo)} height={y(minimo)-y(maximo)} className="azul" fill="currentColor" opacity=".16"/>
        <path d={`M54 ${y(maximo)}H414`} className="azul" stroke="currentColor" strokeDasharray="5 4" strokeWidth="2"/>
        <text className="azul" x="436" y={y(maximo)+5}>q<tspan dy="4" fontSize="13">máx</tspan></text>
        <path d={`M54 ${y(k1/k2)}H414`} className="oro" stroke="currentColor" strokeDasharray="6 5" strokeWidth="2"/>
        <text className="oro" x="436" y={y(k1/k2)+5}>qₘ</text>
        {fondos.slice(0,paso < 2 ? 1 : fondos.length).map(([a,b],i) => {
          const x = 54+360*cruces[i]/rango
          const activo = !final || cruces[i] === critico
          return <g key={i} opacity={activo ? 1 : .33}>
            <Curva valor={t=>(a+rango*t*k1)/(b+rango*t*k2)} color={i===0 && paso<2 || cruces[i]===critico ? 'oro' : 'gris'}/>
            {paso>0 && activo && <g className="medida-c">
              <path d={`M${x} ${y(maximo)}V270`} stroke="currentColor" strokeDasharray="5 5" strokeWidth="1.8"/>
              <circle cx={x} cy={y(maximo)} r="5" fill="currentColor"/>
              {final && <text x={x+24} y="258" className="oro">c<tspan dy="-8" fontSize="14">†,↑</tspan></text>}
            </g>}
          </g>
        })}
      </Ejes>
    </div>
    <div className="pie-critica">{final
      ? 'Hay margen positivo si y solo si el ínfimo de las concentraciones con oro supera el último cruce.'
      : <><span className="oro">q<sub>m</sub></span> &gt; {qMax} · La razón del oro supera la de todos los fondos.</>}
    </div>
  </Pagina>
}
