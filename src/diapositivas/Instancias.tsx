import { useEffect, useRef } from 'react'
import { iniciarGuia } from './volumenGuia'
import { pintarInstancias } from './volumenInstancias'
import './ejemplo-guia.css'
import './voxeles.css'
import './instancias.css'

const S = <i className="configuracion">S</i>
const v = <i className="posicion-voxel">v</i>
const Sp = <i className="configuracion">S′</i>
const vp = <i className="posicion-voxel">v′</i>
const par = <>[𝒪<span className="indices-voxel">{S}<i>p</i></span>]<sub>{v}</sub></>
const casos = ['Vóxel fijo', 'Configuración fija', 'Configuración y vóxel variables']
const ejemplos = [['Antes del depósito de oro','Después del depósito de oro'], ['Con oro','Sin oro'], ['Con oro','Sin oro']]

function Definicion() {
  return <>
    <div className="dependencias">
      <h2>Observación local</h2>
      <div role="math">{par} = (<i>p</i><span className="indices-voxel">{S}{v}</span>(λ₁), <i>p</i><span className="indices-voxel">{S}{v}</span>(λ₂))</div>
      <div>{S}&ensp;Configuración física</div>
      <div>{v}&ensp;Vóxel</div>
    </div>
    <div className="indice-instancia" role="math">
      <span><i>i</i> ≔ ({S}, {v}) ∈ ℐ ⊆ 𝒮 × 𝒱</span>
      <span><i>o</i><sub>p</sub>(<i>i</i>) ≔ {par}</span>
    </div>
  </>
}

function Sintesis() {
  const dominios = [<>𝒮 × {'{'}{v}{'}'}</>, <>{'{'}{S}{'}'} × 𝒱</>, <>𝒮 × 𝒱</>]
  return <div className="sintesis-instancias">
    {dominios.map((dominio,j) => <div key={j}>
      <h2>{j===2 ? 'Ambos variables' : casos[j]}</h2>
      <div role="math">ℐ ⊆ {dominio}</div>
    </div>)}
  </div>
}

export default function Instancias({ paso }: { paso: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => iniciarGuia(canvas.current!, pintarInstancias), [])
  const primera = <><i>i</i> = ({S}, {v})</>
  const segunda = <><i>i′</i> = ({paso===2 ? S : Sp}, {paso===1 ? v : vp})</>
  return (
    <section className="instancias">
      <h1>Instancias de detección</h1>
      <canvas ref={canvas} data-paso={paso} role="img" aria-label={['Vóxel seleccionado en el tejido', 'Mismo vóxel antes y después del depósito de oro', 'Dos vóxeles del mismo tejido, uno con oro y otro sin oro', 'Vóxeles distintos en dos configuraciones distintas', 'Los tres casos de comparación local'][paso]} />
      <div key={paso} className="detalle-instancia">
        {paso===0 ? <Definicion /> : paso===4 ? <Sintesis /> : <>
          <h2>{casos[paso-1]}</h2>
          <div className="comparacion-instancias">
            <div>{ejemplos[paso-1][0]}<div role="math">{paso===1 ? segunda : primera}</div></div>
            <div>{ejemplos[paso-1][1]}<div role="math">{paso===1 ? primera : segunda}</div></div>
          </div>
        </>}
      </div>
    </section>
  )
}
