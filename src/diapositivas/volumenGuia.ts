import { camara, presion } from './volumenDiscreto'
import { azul, naranja, separar } from './volumenObservaciones'

// JanusPA vascular_tumor_gcau_v1. Cada registro de 7 bytes conserva x, y, z,
// máscara (vasos, tumor u oro) y normal de superficie codificada en [0, 254].
// Las normales suavizan la iluminación sin modificar el soporte de las máscaras.
export function iniciarGuia(canvas: HTMLCanvasElement, diagrama?: { oro: HTMLCanvasElement; par: HTMLCanvasElement }) {
  const paneles = diagrama ? [canvas, diagrama.oro, diagrama.par] : [canvas]
  let series: ReturnType<typeof separar> = []
  const visor = canvas.closest('.visor')!
  const control = new AbortController()
  const { signal } = control
  let datos = new Uint8Array(0)
  let azimut = .72, elevacion = .48
  function pintar() {
    const estilo = getComputedStyle(canvas)
    const paletas = ['vasos', 'tumor', 'oro'].map(nombre =>
      Array.from({length: 32}, (_,i) => 'hsl(' + estilo.getPropertyValue('--'+nombre) + ' ' + (26+i*1.65) + '%)'))
    const vista = camara(azimut,elevacion)
    const { proyectar, ejes } = vista
    const ctx = canvas.getContext('2d')!

    const altura = ejes.reduce((total, eje) => total + 128 * Math.abs(eje[1]), 0)
    const escala = Math.min(1.48, 265 / altura)
    function preparar(panel: HTMLCanvasElement, ancho: number) {
      const c = panel.getContext('2d')!
      c.setTransform(panel.width/ancho,0,0,panel.height/290,0,0)
      c.clearRect(0,0,ancho,290)
      return c
    }
    const centros = diagrama ? [145,145] : [277,723]
    preparar(canvas,diagrama ? 290 : 1000)
    const oro = diagrama ? preparar(diagrama.oro,290) : ctx
    if (diagrama) {
      const par = preparar(diagrama.par,580)
      series.slice(0,2).forEach(({ volumen },i) => {
        par.save()
        par.translate(145+290*i,145)
        const zoom = escala*128/185
        par.scale(zoom,zoom)
        presion(par,vista,volumen,1,0,estilo.color,estilo.color,i ? azul : naranja)
        par.restore()
      })
    }
    for (const [indice,cx] of centros.entries()) {
      const marco = indice ? oro : ctx
      marco.strokeStyle = estilo.color
      marco.globalAlpha = .32
      marco.lineWidth = 1.2
      marco.beginPath()
      for (let i=0;i<8;i++) {
        const [x,y] = proyectar(i&1 ? 64:-64,i&2 ? 64:-64,i&4 ? 64:-64)
        ejes.forEach(([dx,dy],j) => {
          if (i & (1<<j)) return
          marco.moveTo(cx+x*escala,145+y*escala)
          marco.lineTo(cx+(x+128*dx)*escala,145+(y+128*dy)*escala)
        })
      }
      marco.stroke()
      marco.globalAlpha = 1
    }
    const puntos = []
    for (let i=0;i<datos.length;i+=7) {
      const [x,y,z] = proyectar(datos[i]-63.5,datos[i+1]-63.5,datos[i+2]-63.5)
      const tipo = datos[i+3]
      const [nx,ny,nz] = proyectar(datos[i+4]-127,datos[i+5]-127,datos[i+6]-127)
      const luz = Math.max(0,Math.round((-.42*nx-.67*ny+.6*nz)*31/127))
      puntos.push({panel:tipo===2 ? oro : ctx, x:centros[tipo===2 ? 1:0]+x*escala, y:145+y*escala, z, color:paletas[tipo][luz]})
    }
    puntos.sort((a,b) => a.z-b.z)
    for (const p of puntos) {
      p.panel.fillStyle = p.color
      p.panel.fillRect(p.x-1.1,p.y-1.1,2.2,2.2)
    }
  }
  const tam = new ResizeObserver(() => {
    for (const panel of paneles) {
      panel.width = Math.round(panel.clientWidth*Math.min(devicePixelRatio,2))
      panel.height = Math.round(panel.clientHeight*Math.min(devicePixelRatio,2))
    }
    pintar()
  })
  tam.observe(canvas)
  const tema = new MutationObserver(pintar)
  tema.observe(visor,{attributes:true,attributeFilter:['data-tema']})
  for (const panel of paneles) {
    panel.addEventListener('pointerdown',e => panel.setPointerCapture(e.pointerId),{signal})
    panel.addEventListener('pointermove',e => {
      if (!panel.hasPointerCapture(e.pointerId)) return
      azimut += e.movementX*.009
      elevacion = Math.max(.05,Math.min(1.5,elevacion+e.movementY*.009))
      pintar()
    },{signal})
  }
  if (diagrama) {
    fetch(import.meta.env.BASE_URL+'figuras/januspa/par-810-931.bin',{signal})
      .then(res => res.arrayBuffer()).then(buffer => {
        series = separar(buffer)
        pintar()
      }).catch(error => { if (!signal.aborted) console.error(error) })
  }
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
