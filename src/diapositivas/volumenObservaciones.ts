import { camara, presion } from './volumenDiscreto'

// JanusPA eta_08_0p1000, 810 y 931 nm. Para la visualización se conserva
// la misma región en ambas imágenes (suma > 3300 Pa). Cada registro contiene
// x,y,z (uint8) y ambas presiones (float32 LE, Pa) antes de normalizar.
export function separar(buffer: ArrayBuffer) {
  const datos = new DataView(buffer)
  const series = [0,1,2].map(() => ({ puntos: [] as number[][], local: 0 }))
  for (let i=0; i<datos.byteLength; i+=11) {
    const x = datos.getUint8(i), y = datos.getUint8(i+1), z = datos.getUint8(i+2)
    const a = datos.getFloat32(i+3,true), b = datos.getFloat32(i+7,true)
    const valores = [a,b,a+b]
    series.forEach((serie,j) => {
      serie.puntos.push([x,y,z,valores[j]])
      if (x===70 && y===50 && z===48) serie.local = valores[j]
    })
  }
  return series.map(({puntos,local}) => {
    puntos.sort((a,b) => a[3]-b[3])
    const maximo = puntos.at(-1)![3]
    const volumen = new Uint8Array(4*puntos.length)
    puntos.forEach(([x,y,z,p],i) => volumen.set([x,y,z,Math.round(255*Math.sqrt(p/maximo))],4*i))
    return { volumen, valor: (local/1000).toFixed(2).replace('.',',') + ' kPa' }
  })
}

const limitar = (v: number) => Math.min(1, Math.max(0,v))
const suave = (v: number) => (1-Math.cos(Math.PI*limitar(v)))/2
export const naranja = ['#873e40','#a74637','#bd5737','#d86c33','#ed873a','#ffa957','#ffcf88','#fff0c6']
export const azul = ['#31568e','#396ca7','#3d85c3','#49a1d7','#65bbeb','#84d7fc','#a7e5ff','#d6f6ff']

export function iniciarObservaciones(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const visor = canvas.closest('.visor')!
  const reducir = matchMedia('(prefers-reduced-motion: reduce)')
  const control = new AbortController()
  const {signal} = control
  let series: ReturnType<typeof separar> = []
  let angulo=.72, altura=.48
  let etapa=0, fotograma=0

  function pintar() {
    if (!canvas.width) return
    const estilo = getComputedStyle(canvas)
    const color = (nombre: string) => estilo.getPropertyValue('--'+nombre).trim()
    const texto = color('texto')
    const s = canvas.width/1000
    ctx.setTransform(s,0,0,s,canvas.width/2,canvas.height/2)
    ctx.clearRect(-501,-156,1002,312)
    const vista = camara(angulo,altura)
    const union = suave((etapa-1.45)/.55)
    const local = etapa <= 1 ? suave(etapa) : suave((1.4-etapa)/.4) + suave(etapa-2)
    const mezcla = suave((union-.68)/.32)
    function rotulo(str: string, x: number, y: number, tinta: string, opacidad: number) {
      ctx.fillStyle = tinta
      ctx.globalAlpha = opacidad
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = '500 20px system-ui'
      ctx.fillText(str,x,y)
    }
    series.forEach(({volumen,valor},i) => {
      const opacidad = i===2 ? mezcla : 1-mezcla
      if (!opacidad) return
      const x = i===2 ? 0 : (i===0 ? -1 : 1)*224*(1-union)
      const tinta = color(['primera','segunda','enfasis'][i])
      ctx.save()
      ctx.translate(x,-14)
      const zoom = .83-.09*local
      ctx.scale(zoom,zoom)
      presion(ctx,vista,volumen,1,local,tinta, texto,[naranja,azul][i],opacidad)
      ctx.restore()
      rotulo(['λ₁ = 810 nm','λ₂ = 931 nm','Ejemplo de suma'][i],x-68*local,137,tinta,i===2 ? mezcla : 1-union)
      if (local) rotulo(valor,x+148,137,texto,local)
    })
    if (etapa>1 && etapa<2) {
      ctx.fillStyle = color('enfasis')
      ctx.globalAlpha = suave((etapa-1.25)/.14)*(1-suave(union/.5))
      ctx.font = '54px math, serif'
      ctx.fillText('⋆',0,-14)
    }
  }

  const tam = new ResizeObserver(() => {
    if (!canvas.clientWidth) return
    canvas.width = Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2))
    canvas.height = Math.round(canvas.width*.31)
    pintar()
  })
  tam.observe(canvas)
  const tema = new MutationObserver(pintar)
  tema.observe(visor,{attributes:true,attributeFilter:['data-tema']})
  canvas.addEventListener('pointerdown',e => canvas.setPointerCapture(e.pointerId),{signal})
  canvas.addEventListener('pointermove',e => {
    if (!canvas.hasPointerCapture(e.pointerId)) return
    angulo += e.movementX*.009
    altura = Math.max(.09, Math.min(1.48,altura+e.movementY*.009))
    pintar()
  },{signal})
  fetch(import.meta.env.BASE_URL+'figuras/januspa/par-810-931.bin',{signal})
    .then(res => res.arrayBuffer()).then(buffer => {
      series = separar(buffer)
      pintar()
    }).catch(error => { if (!signal.aborted) console.error(error) })

  return {
    avanzar(paso: number) {
      cancelAnimationFrame(fotograma)
      const origen = etapa
      const inicio = performance.now()
      const duracion = paso===2 && origen<=1 ? 2300 : 1150
      if (paso===4 || reducir.matches || origen===paso) {
        etapa = Math.min(3,paso)
        pintar()
        return
      }
      function animar(t: number) {
        const avance = limitar((t-inicio)/duracion)
        etapa = origen+(paso-origen)*avance
        pintar()
        if (avance<1) fotograma=requestAnimationFrame(animar)
      }
      fotograma=requestAnimationFrame(animar)
    },
    cerrar() {
      cancelAnimationFrame(fotograma)
      tam.disconnect()
      tema.disconnect()
      control.abort()
    },
  }
}
