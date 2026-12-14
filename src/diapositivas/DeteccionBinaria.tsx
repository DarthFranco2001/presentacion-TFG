import { useEffect, useRef } from 'react'
import { iniciarPlano } from './planoPresiones'
import './ejemplo-guia.css'
import './voxeles.css'
import './deteccion-binaria.css'

const t = <><i>t</i><sub>m</sub>(<i>i</i>)</>
const o = <><i>o</i><sub>p</sub>(<i>i</i>)</>
const c = <><i>c</i><span className="indices-voxel"><i>S</i><i>m,v</i></span></>
function Clase({ oro }: { oro: boolean }) {
  return <span className={oro ? 'con-oro' : 'sin-oro'}>X<span className="indices-voxel"><i>p</i>{oro ? 1 : 0}</span>(ℐ)</span>
}

function Esquema({ colision }: { colision: boolean }) {
  const grupo = [[0,0],[30,-15],[13,-42],[-18,38],[-44,-12],[-23,-33],[22,29],[-37,16]]
  const d = colision ? 58 : 92
  return <div>
    <h2>{colision ? 'Con intersección' : 'Conjuntos disjuntos'}</h2>
    <svg viewBox="0 0 420 230" role="img" aria-label={colision ? 'Las dos clases comparten un punto' : 'Ningún punto pertenece a ambas clases'}>
      {[false,true].map(oro => <g key={String(oro)} className={oro ? 'con-oro' : 'sin-oro'} transform={`translate(${210+(oro ? d : -d)} 114)`}>
        <circle r="76" fill="currentColor" fillOpacity=".06" stroke="currentColor" strokeWidth="2"/>
        {grupo.map(([x,y],j) => oro
          ? <circle key={j} cx={-x} cy={y} r="5.5" fill="currentColor"/>
          : <rect key={j} x={x-5} y={y-5} width="10" height="10" fill="currentColor"/>)}
      </g>)}
      {colision && <g transform="translate(210 114)">
        <rect x="-9" y="-9" width="18" height="18" className="sin-oro" stroke="currentColor" strokeWidth="3" fill="var(--fondo)"/>
        <circle r="5" className="con-oro" fill="currentColor"/>
        <path d="M0 16V64" stroke="currentColor" strokeWidth="1.5"/>
        <text y="90" fontSize="18" textAnchor="middle" fill="currentColor">Mismo par de presiones</text>
      </g>}
    </svg>
    <div role="math"><Clase oro={false}/> ∩ <Clase oro/> {colision ? '≠' : '='} ∅</div>
  </div>
}

export default function DeteccionBinaria({ paso }: { paso: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(()=>iniciarPlano(canvas.current!),[])
  return <section className="binaria">
    <h1>Detección binaria</h1>
    <canvas ref={canvas} data-paso={paso} role="img" aria-hidden={paso===3}
      aria-label={['Vóxeles con y sin oro en JanusPA','Proyección de cada vóxel al plano de presiones a 810 y 931 nm','Pares de presión separados según la máscara de oro de JanusPA'][paso]} />
    <div key={paso} className="contenido-binario">
      {paso===0 && <div className="definicion-binaria" role="math">
        <span>{t} =</span>
        <svg viewBox="0 0 20 110" aria-hidden="true"><path d="M19 1Q10 1 10 14V43Q10 55 1 55Q10 55 10 67V96Q10 109 19 109" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
        <div><div><span className="sin-oro">0</span>&ensp;si&ensp;{c} = 0</div><div><span className="con-oro">1</span>&ensp;si&ensp;{c} &gt; 0</div></div>
      </div>}
      {paso===1 && <div className="par-presiones" role="math">{o} = (<i>p</i><span className="indices-voxel"><i>S</i><i>v</i></span>(λ₁), <i>p</i><span className="indices-voxel"><i>S</i><i>v</i></span>(λ₂))</div>}
      {paso===2 && <div className="clases-binarias" role="math">
        {[false,true].map(oro=><span key={String(oro)}><Clase oro={oro}/> ≔ {'{'}{o} ∣ <i>i</i> ∈ ℐ, {t} = {oro ? 1 : 0}{'}'}</span>)}
      </div>}
      {paso===3 && <div className="esquemas-binarios"><Esquema colision={false}/><Esquema colision/></div>}
      {paso!==1 && <div className="leyenda-binaria"><span className="sin-oro">■&ensp;Sin oro</span><span className="con-oro">●&ensp;Con oro</span></div>}
    </div>
  </section>
}
