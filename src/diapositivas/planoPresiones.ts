import { iniciarGuia, type Geometria } from './volumenGuia'

// JanusPA eta_08_0p1000, 810/931 nm. xyz y máscara (uint8), presiones
// en kPa (float32 LE) y multiplicidad (uint32 LE). Solo en el fondo se
// agrupan puntos del mismo subpíxel (redondeo de 350·ln(1+p) en cada eje).
function leer(buffer: ArrayBuffer) {
  const datos = new DataView(buffer)
  const puntos = []
  const escala = (p: number) => Math.log1p(p)/Math.log(121)
  for (let i=0;i<buffer.byteLength;i+=16) {
    const x = datos.getUint8(i), y = datos.getUint8(i+1), z = datos.getUint8(i+2)
    const a = datos.getFloat32(i+4,true), b = datos.getFloat32(i+8,true)
    puntos.push({ x,y,z, oro:!!datos.getUint8(i+3), n:datos.getUint32(i+12,true),
      u:550+380*escala(a), w:275-245*escala(b), a,b })
  }
  return puntos
}

type Punto = ReturnType<typeof leer>[number]
const suave = (x: number) => (1-Math.cos(Math.PI*Math.min(1,Math.max(0,x))))/2

export function iniciarPlano(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const control = new AbortController()
  const reducir = matchMedia('(prefers-reduced-motion: reduce)')
  let puntos: Punto[] = [], muestra: Punto[] = []
  let elegido: Punto | undefined
  let geo: Geometria | undefined
  let paso = -1, inicio = 0, frame = 0
  const totales = [0,0]
  const formato = new Intl.NumberFormat("fr-FR")
  function pintar() {
    cancelAnimationFrame(frame)
    if (!geo || !elegido || paso===3) return
    const { vista, escala, dibujar } = geo
    const estilo = getComputedStyle(canvas)
    const color = (nombre: string) => estilo.getPropertyValue('--'+nombre).trim()
    const texto = color('texto'), oro = color('con-oro'), fondo = color('sin-oro')
    const t = paso===1 && !reducir.matches ? performance.now()-inicio : 5000
    ctx.setTransform(canvas.width/1000,0,0,canvas.height/350,0,0)
    ctx.clearRect(0,0,1000,350)
    ctx.save()
    ctx.translate(230,166)
    ctx.scale(1.1,1.1)
    ctx.translate(0,-145)
    dibujar(0,ctx,'ambos')
    ctx.restore()
    function origen(p: Punto) {
      const [x,y] = vista.proyectar(p.x-63.5,p.y-63.5,p.z-63.5)
      return [230+1.1*x*escala,166+1.1*y*escala]
    }
    function circulo(x: number,y: number,r: number) {
      ctx.beginPath()
      ctx.arc(x,y,r,0,Math.PI*2)
    }
    function linea(x: number,y: number,u: number,w: number) {
      ctx.beginPath()
      ctx.moveTo(x,y)
      ctx.lineTo(u,w)
      ctx.stroke()
    }
    const [x,y] = origen(elegido)
    if (paso<2) {
      ctx.strokeStyle = oro
      ctx.lineWidth = 2.8
      circulo(x,y,12)
      ctx.stroke()
    }
    if (paso===0) {
      const otro = puntos.find(p=>p.x===6 && p.y===61 && p.z===63)!
      const [a,b] = origen(otro)
      ctx.strokeStyle = fondo
      ctx.strokeRect(a-10,b-10,20,20)
      return
    }
    ctx.font = '17px system-ui'
    ctx.fillStyle = texto
    ctx.strokeStyle = texto
    ctx.lineWidth = 1
    for (const k of [0,1,3,10,30,100]) {
      const f = Math.log1p(k)/Math.log(121)
      const u = 550+380*f, w = 275-245*f
      ctx.globalAlpha = k ? .16 : .75
      linea(u,275,u,30)
      linea(550,w,930,w)
      ctx.globalAlpha = 1
      ctx.textAlign = 'right'
      ctx.fillText(String(k),538,w+5)
      ctx.textAlign = 'center'
      ctx.fillText(String(k),u,298)
    }
    ctx.font = '500 19px system-ui'
    ctx.fillText('Presión inicial en λ₁ (kPa)',740,329)
    ctx.font = '16px system-ui'
    ctx.fillStyle = color('secundario')
    ctx.fillText('Escala ln(1 + p) en ambos ejes',740,17)
    ctx.fillStyle = texto
    ctx.font = '500 19px system-ui'
    ctx.save()
    ctx.translate(478,152)
    ctx.rotate(-Math.PI/2)
    ctx.fillText('Presión inicial en λ₂ (kPa)',0,0)
    ctx.restore()
    const revelar = suave((t-1500)/1400)
    if (revelar) {
      ctx.fillStyle = paso===2 ? fondo : texto
      ctx.globalAlpha = .46*revelar
      for (const p of puntos) {
        if (paso===2 && p.oro) continue
        ctx.fillRect(p.u-1,p.w-1,2,2)
      }
      if (paso===2) {
        ctx.fillStyle = oro
        ctx.globalAlpha = .95
        for (const p of puntos) if (p.oro) {
          circulo(p.u,p.w,2.55)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    }
    if (paso===2) {
      ctx.fillStyle = texto
      ctx.textAlign = 'center'
      ctx.font = '18px system-ui'
      ctx.fillStyle = fondo
      ctx.fillText(formato.format(totales[0])+' sin oro',158,329)
      ctx.fillStyle = oro
      ctx.fillText(formato.format(totales[1])+' con oro',332,329)
      return
    }
    if (t>1050 && t<3150) {
      ctx.fillStyle = texto
      muestra.forEach((p,j) => {
        const f = (t-1050-1250*j/muestra.length)/850
        if (f<=0 || f>=1) return
        const [a,b] = origen(p)
        const s = suave(f)
        ctx.fillRect(a+(p.u-a)*s-1.6,b+(p.w-b)*s-1.6,3.2,3.2)
      })
    }
    const s = suave((t-150)/950)
    ctx.strokeStyle = oro
    ctx.lineWidth = 1.6
    ctx.setLineDash([5,4])
    ctx.globalAlpha = suave((t-950)/350)
    linea(elegido.u,275,elegido.u,elegido.w)
    linea(550,elegido.w,elegido.u,elegido.w)
    ctx.setLineDash([])
    ctx.globalAlpha = 1
    ctx.fillStyle = oro
    ctx.strokeStyle = color('fondo')
    circulo(x+(elegido.u-x)*s,y+(elegido.w-y)*s,6)
    ctx.fill()
    ctx.stroke()
    const numero = (a: number) => a.toFixed(2).replace('.',',')
    ctx.font = '500 21px system-ui'
    ctx.fillText('('+numero(elegido.a)+' ; '+numero(elegido.b)+') kPa',230,329)
    if (t<3150) frame=requestAnimationFrame(pintar)
  }
  const cerrar = iniciarGuia(canvas,(_,geometria) => {
    geo=geometria
    const actual = Number(canvas.dataset.paso)
    if (actual!==paso) {
      inicio = paso===0 ? performance.now() : -5000
      paso=actual
    }
    pintar()
  })
  fetch(import.meta.env.BASE_URL+'figuras/januspa/plano-810-931.bin',{signal:control.signal})
    .then(res=>res.arrayBuffer()).then(buffer=>{
      puntos=leer(buffer)
      elegido=puntos.find(p=>p.x===72 && p.y===48 && p.z===26)
      muestra=puntos.filter((_,i)=>i%83===0)
      for (const p of puntos) totales[Number(p.oro)]+=p.n
      if (paso===1) inicio=performance.now()
      pintar()
    }).catch(error=>{if (!control.signal.aborted) console.error(error)})
  return () => {
    cancelAnimationFrame(frame)
    control.abort()
    cerrar()
  }
}
