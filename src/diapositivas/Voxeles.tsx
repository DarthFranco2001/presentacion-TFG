import { useEffect, useRef } from 'react'
import { iniciarVolumen } from './volumenDiscreto'
import './voxeles.css'

function Notacion({ paso }: { paso: number }) {
  switch (paso) {
    case 0: return <><i>v</i> = (<i>i</i>, <i>j</i>, <i>k</i>)</>
    case 1: return <><i>V</i><sub>1</sub></>
    case 2: return <><i>V</i><sub>1</sub> × <i>V</i><sub>2</sub></>
    case 3: return <>𝒱 ≔ <span className="producto-indices"><span>3</span><span>∏</span><span><i>d</i> = 1</span></span> {'{'}1, …, <i>V</i><sub><i>d</i></sub>{'}'}</>
    case 4: return <><b>P</b><sup><i>S</i></sup>(<i>λ</i>) ∈ ℝ<span className="indices-voxel"><span>𝒱</span><span>≥0</span></span></>
    default: return <><span className="valor-voxel"><i>p</i><span className="indices-voxel"><i>S</i><i>v</i></span>(<i>λ</i>)</span> = [<b>P</b><sup><i>S</i></sup>(<i>λ</i>)]<sub><i>v</i></sub></>
  }
}

const descripciones = ['Un vóxel', 'Una fila de vóxeles', 'Un plano de vóxeles', 'Malla tridimensional', 'Presión inicial de JanusPA a 840 nm', 'Presión inicial en un vóxel de la imagen']

export default function Voxeles({ paso }: { paso: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const volumen = useRef<ReturnType<typeof iniciarVolumen> | null>(null)
  useEffect(() => {
    const escena = iniciarVolumen(canvas.current!)
    volumen.current = escena
    return () => escena.cerrar()
  }, [])
  useEffect(() => volumen.current?.avanzar(paso), [paso])

  return (
    <section className="portada voxeles">
      <canvas ref={canvas} role="img" aria-label={descripciones[paso] + '. Arrastra para rotar.'}/>
      <div className="notacion-voxel" role="math" aria-live="polite">
        <span key={paso}><Notacion paso={paso} /></span>
      </div>
    </section>
  )
}
