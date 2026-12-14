import { useEffect, useRef } from 'react'
import { iniciarGuia } from './volumenGuia'
import './ejemplo-guia.css'
import './formulacion-deteccion.css'

const observacion = <>𝒪(<i>e</i>)</>
const verdad = <>𝒯(<i>e</i>)</>
const delta = <i className="enfasis">δ</i>

export default function FormulacionDeteccion({ paso }: { paso: number }) {
  const tejido = useRef<HTMLCanvasElement>(null)
  const par = useRef<HTMLCanvasElement>(null)
  const oro = useRef<HTMLCanvasElement>(null)
  useEffect(() => iniciarGuia(tejido.current!, { par: par.current!, oro: oro.current! }), [])

  return (
    <section className="formulacion" data-paso={paso}>
      <h1>Formulación del problema de detección</h1>
      <div className="estado-guia">
        <canvas ref={tejido} role="img" aria-label="Tejido de JanusPA. Arrastra para rotar los volúmenes." />
        Estado <span role="math"><i>e</i></span>
      </div>
      <svg viewBox="0 0 1000 500" aria-hidden="true">
        <defs>
          <marker id="punta-guia" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0 0 7 3.5 0 7Z" fill="currentColor" />
          </marker>
        </defs>
        {paso >= 1 && <path d="M416 150 235 224" />}
        {paso >= 2 && <path d="M584 150 765 224" />}
        {paso >= 3 && <path className="enfasis" d="M390 316H661 M661 309 676 316 661 323Z" />}
      </svg>
      <div className="par-guia" aria-hidden={paso < 1}>
        <canvas ref={par} role="img" aria-label="Presiones iniciales a 810 y 931 nanómetros" />
        Observación <span role="math">{observacion}</span>
      </div>
      <div className="oro-guia" aria-hidden={paso < 2}>
        <canvas ref={oro} role="img" aria-label="Máscara de referencia de los cinco depósitos de oro" />
        Ground truth <span role="math">{verdad}</span>
      </div>
      {paso >= 3 && <div className="regla-guia">Regla de detección <span role="math">{delta}</span></div>}
      {paso >= 4 && <div className="exactitud-guia" role="math">
        {delta}({observacion}) = {verdad}&emsp;∀ <i>e</i> ∈ ℰ
      </div>}
    </section>
  )
}
