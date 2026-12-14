import { camara, presion } from './volumenDiscreto'
import { azul, naranja, separar } from './volumenObservaciones'

// JanusPA vascular_tumor_gcau_v1. Cada registro de 7 bytes conserva x, y, z,
// máscara (vasos, tumor u oro) y normal de superficie codificada en [0, 254].
// Las normales suavizan la iluminación sin modificar el soporte de las máscaras.
function proyectarTejido(datos: Uint8Array, estilo: CSSStyleDeclaration, vista: ReturnType<typeof camara>) {
  const paletas = ['vasos', 'tumor', 'oro'].map(nombre =>
    Array.from({length: 32}, (_,i) => 'hsl(' + estilo.getPropertyValue('--'+nombre) + ' ' + (26+i*1.65) + '%)'))
  const { proyectar, ejes } = vista

  const altura = ejes.reduce((total, eje) => total + 128 * Math.abs(eje[1]), 0)
  const escala = Math.min(1.48, 265 / altura)
  const puntos: { tipo: number; x: number; y: number; z: number; color: string }[] = []
  for (let i=0;i<datos.length;i+=7) {
    const [x,y,z] = proyectar(datos[i]-63.5,datos[i+1]-63.5,datos[i+2]-63.5)
    const tipo = datos[i+3]
    const [nx,ny,nz] = proyectar(datos[i+4]-127,datos[i+5]-127,datos[i+6]-127)
    const luz = Math.max(0,Math.round((-.42*nx-.67*ny+.6*nz)*31/127))
    puntos.push({tipo, x:x*escala, y:145+y*escala, z, color:paletas[tipo][luz]})
  }
  // Superponer la máscara de oro para ver los depósitos intratumorales.
  puntos.sort((a,b) => Number(a.tipo===2)-Number(b.tipo===2) || a.z-b.z)
  function dibujar(cx: number, marco: CanvasRenderingContext2D, capa: 'tejido' | 'oro' | 'ambos' | 'vasos' | 'cubo', opacidad = 1) {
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
    marco.globalAlpha = opacidad
    for (const p of puntos) {
      if (capa === 'cubo' || (capa === 'vasos' && p.tipo !== 0)) continue
      if (capa !== 'ambos' && (p.tipo === 2) !== (capa === 'oro')) continue
      marco.fillStyle = p.color
      marco.fillRect(cx+p.x-1.1,p.y-1.1,2.2,2.2)
    }
    marco.globalAlpha = 1
  }
  return { vista, escala, dibujar }
}

export type Geometria = ReturnType<typeof proyectarTejido>
type Modo = { oro: HTMLCanvasElement; par: HTMLCanvasElement } | ((canvas: HTMLCanvasElement, geometria: Geometria) => void)

export function iniciarGuia(canvas: HTMLCanvasElement, modo?: Modo) {
  const diagrama = typeof modo === 'function' ? undefined : modo
  const paneles = diagrama ? [canvas, diagrama.oro, diagrama.par] : [canvas]
  let series: ReturnType<typeof separar> = []
  const visor = canvas.closest('.visor')!
  const control = new AbortController()
  const { signal } = control
  let datos = new Uint8Array(0)
  let azimut = .72, elevacion = .48
  function pintar() {
    const estilo = getComputedStyle(canvas)
    const vista = camara(azimut,elevacion)
    const geometria = proyectarTejido(datos,estilo,vista)
    const { escala, dibujar } = geometria
    const ctx = canvas.getContext('2d')!
    if (typeof modo === 'function') {
      modo(canvas,geometria)
      return
    }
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
    dibujar(centros[0],ctx,'tejido')
    dibujar(centros[1],oro,'oro')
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
  if (typeof modo === 'function') tema.observe(canvas,{attributes:true,attributeFilter:['data-paso']})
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
