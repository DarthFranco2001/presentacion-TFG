import { useEffect, useRef } from 'react'
import { iniciarGuia } from './volumenGuia'
import './ejemplo-guia.css'

export default function EjemploGuia({ paso }: { paso: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => iniciarGuia(canvas.current!), [])
  return (
    <section className="ejemplo-guia">
      <h1>Ejemplo guía</h1>
      <p>Detección de depósitos de nanopartículas de oro</p>
      <canvas ref={canvas} role="img" aria-label="Vasos y tumores de JanusPA a la izquierda y cinco depósitos de oro a la derecha. Arrastra para rotar ambos volúmenes." />
      <div className="rotulos-guia"><span>Tejido biológico</span><span>Distribución real de nanopartículas</span></div>
      {paso === 1 && <h2>¿Dónde hay nanopartículas de oro?</h2>}
    </section>
  )
}
