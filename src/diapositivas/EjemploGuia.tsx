import { useEffect, useRef } from 'react'
import { camara } from './volumenDiscreto'
import './ejemplo-guia.css'

// JanusPA vascular_tumor_gcau_v1. Cada registro de 7 bytes conserva x, y, z,
// máscara (vasos, tumor u oro) y normal de superficie codificada en [0, 254].
// Las normales suavizan la iluminación sin modificar el soporte de las máscaras.
function iniciar(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const visor = canvas.closest('.visor')!
  const control = new AbortController()
  const { signal } = control
  let datos = new Uint8Array(0)
  let azimut = .72, elevacion = .48
  function pintar() {
    const estilo = getComputedStyle(canvas)
    const paletas = ['vasos', 'tumor', 'oro'].map(nombre =>
      Array.from({length: 32}, (_,i) => 'hsl(' + estilo.getPropertyValue('--'+nombre) + ' ' + (26+i*1.65) + '%)'))
    const { proyectar, ejes } = camara(azimut,elevacion)
    ctx.setTransform(canvas.width/1000,0,0,canvas.width/1000,0,0)
    ctx.clearRect(0,0,1000,290)
    const altura = ejes.reduce((total, eje) => total + 128 * Math.abs(eje[1]), 0)
    const escala = Math.min(1.48, 265 / altura)
    ctx.strokeStyle = estilo.color
    ctx.globalAlpha = .32
    ctx.lineWidth = 1.2
    ctx.beginPath()
    for (const cx of [277,723]) {
      for (let i=0;i<8;i++) {
        const [x,y] = proyectar(i&1 ? 64:-64,i&2 ? 64:-64,i&4 ? 64:-64)
        ejes.forEach(([dx,dy],j) => {
          if (i & (1<<j)) return
          ctx.moveTo(cx+x*escala,145+y*escala)
          ctx.lineTo(cx+(x+128*dx)*escala,145+(y+128*dy)*escala)
        })
      }
    }
    ctx.stroke()
    ctx.globalAlpha = 1
    const puntos = []
    for (let i=0;i<datos.length;i+=7) {
      const [x,y,z] = proyectar(datos[i]-63.5,datos[i+1]-63.5,datos[i+2]-63.5)
      const tipo = datos[i+3]
      const [nx,ny,nz] = proyectar(datos[i+4]-127,datos[i+5]-127,datos[i+6]-127)
      const luz = Math.max(0,Math.round((-.42*nx-.67*ny+.6*nz)*31/127))
      puntos.push({x:(tipo===2 ? 723:277)+x*escala, y:145+y*escala, z, color:paletas[tipo][luz]})
    }
    puntos.sort((a,b) => a.z-b.z)
    for (const p of puntos) {
      ctx.fillStyle = p.color
      ctx.fillRect(p.x-1.1,p.y-1.1,2.2,2.2)
    }
  }
  const tam = new ResizeObserver(() => {
    canvas.width = Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2))
    canvas.height = Math.round(canvas.width*.29)
    pintar()
  })
  tam.observe(canvas)
  const tema = new MutationObserver(pintar)
  tema.observe(visor,{attributes:true,attributeFilter:['data-tema']})
  canvas.addEventListener('pointerdown',e => canvas.setPointerCapture(e.pointerId),{signal})
  canvas.addEventListener('pointermove',e => {
    if (!canvas.hasPointerCapture(e.pointerId)) return
    azimut += e.movementX*.009
    elevacion = Math.max(.05,Math.min(1.5,elevacion+e.movementY*.009))
    pintar()
  },{signal})
  fetch(import.meta.env.BASE_URL+'figuras/januspa/tejido-oro.bin',{signal})
    .then(res => res.arrayBuffer()).then(buffer => {
      datos = new Uint8Array(buffer)
      pintar()
    }).catch(error => { if (!signal.aborted) console.error(error) })
  return () => {
    control.abort()
    tam.disconnect()
    tema.disconnect()
  }
}

export default function EjemploGuia({ paso }: { paso: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => iniciar(canvas.current!), [])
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
