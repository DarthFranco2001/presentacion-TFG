type Punto = [number, number, number]
type Contexto = CanvasRenderingContext2D
const limitar = (x: number) => Math.min(1, Math.max(0, x))
function suave(x: number) {
  const t = limitar(x)
  return t * t * (3 - 2 * t)
}
const mezclar = (a: number, b: number, t: number) => a + (b - a) * t

// Base ortográfica: las dos primeras coordenadas son de pantalla y la tercera ordena las caras.
export function camara(a: number, e: number) {
  const c = Math.cos(a), s = Math.sin(a), h = Math.cos(e), v = Math.sin(e)
  const proyectar = (x: number, y: number, z: number): Punto =>
    [x*c - y*s, (x*s + y*c)*v + z*h, (x*s + y*c)*h - z*v]
  const ejes = [proyectar(1,0,0), proyectar(0,1,0), proyectar(0,0,1)]
  const caras = ejes.map((normal, i) => {
    const u = ejes[(i+1)%3], w = ejes[(i+2)%3]
    const lado = Math.sign(normal[2])
    return [-1,1,1,-1].map((signo, j) => {
      const b = j < 2 ? -1 : 1
      return [lado*normal[0] + signo*u[0] + b*w[0], lado*normal[1] + signo*u[1] + b*w[1]]
    })
  })
  function cubo(ctx: Contexto, x: number, y: number, ancho: number, colores: string[]) {
    const r = ancho / 2
    caras.forEach((cara, i) => {
      ctx.beginPath()
      for (const [dx, dy] of cara) ctx.lineTo(x + dx*r, y + dy*r)
      ctx.closePath()
      ctx.fillStyle = colores[i]
      ctx.fill()
      ctx.strokeStyle = colores[i]
      ctx.lineWidth = .45
      ctx.stroke()
    })
  }
  return { proyectar, ejes, cubo }
}
type Camara = ReturnType<typeof camara>

function dimensiones(ctx: Contexto, vista: Camara, largos: number[], etapa: number) {
  ctx.lineWidth = 1.15
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = 'italic 22px math, serif'
  vista.ejes.forEach(([x,y], i) => {
    const l = Math.hypot(x,y)
    if (l < .22 || etapa < i + .75) return
    ctx.globalAlpha = suave((etapa - i - .75)*4)
    const signo = i === 2 ? -1 : Math.sign(x) || 1
    const nx = -y/l*signo, ny = x/l*signo
    let cx = nx*13, cy = ny*13
    vista.ejes.forEach(([u,v], j) => {
      if (i === j) return
      const d = Math.sign(nx*u + ny*v)*largos[j]/2
      cx += u*d
      cy += v*d
    })
    const dx = x*largos[i]/2, dy = y*largos[i]/2
    ctx.beginPath()
    ctx.moveTo(cx-dx, cy-dy)
    ctx.lineTo(cx+dx, cy+dy)
    for (const s of [-1,1]) {
      ctx.moveTo(cx+s*dx-nx*4,cy+s*dy-ny*4)
      ctx.lineTo(cx+s*dx+nx*4,cy+s*dy+ny*4)
    }
    ctx.stroke()
    ctx.fillText(['V₁','V₂','V₃'][i],cx+nx*20,cy+ny*20)
  })
}

function malla(ctx: Contexto, vista: Camara, etapa: number, colores: string[], texto: string) {
  const lado = 8
  const fases = [0,1,2].map(i => limitar(etapa-i))
  const largos = fases.map(f => 1 + (lado-1)*f)
  const altura = vista.ejes.reduce((s, eje, i) => s + Math.abs(eje[1])*largos[i], 0)
  const escala = Math.min(307/altura, 111/(1 + 1.4*fases[0]) - 20*suave(fases[1]) - 6*suave(fases[2]))
  const cubos: { punto: Punto; tam: number }[] = []
  for (let k=0; k<Math.ceil(largos[2]); k++)
    for (let j=0; j<Math.ceil(largos[1]); j++)
      for (let i=0; i<Math.ceil(largos[0]); i++) {
        const tam = suave(Math.min(largos[0]-i, largos[1]-j, largos[2]-k))
        cubos.push({ punto: vista.proyectar(i-(largos[0]-1)/2, j-(largos[1]-1)/2, (largos[2]-1)/2-k), tam })
      }
  cubos.sort((a,b) => a.punto[2]-b.punto[2])
  for (const { punto: [x,y], tam } of cubos)
    vista.cubo(ctx, x*escala, y*escala, escala*.91*tam, colores)
  ctx.fillStyle = ctx.strokeStyle = texto
  dimensiones(ctx,vista,largos.map(l => l*escala),etapa)
}

// JanusPA, 840 nm, η=0.1, 12 millones de paquetes. Registros x,y,z y
// 255 sqrt(p₀/max p₀). Para visualizar el interior se omiten presiones ≤ 300 Pa.
const paleta = ['#643e91','#905098','#b85582','#d8636c','#f2824e','#ffab49','#ffd564','#fff4b0']
export function presion(ctx: Contexto, vista: Camara, datos: Uint8Array, cambio: number, local: number, acento: string, texto: string, escala = paleta, opacidad = 1) {
  const lado = 185
  const paso = lado/128
  ctx.translate(-100*local,0)
  ctx.strokeStyle = texto
  ctx.globalAlpha = .32*cambio*opacidad
  ctx.lineWidth = 1
  ctx.beginPath()
  for (let i=0;i<8;i++) {
    const a = [0,1,2].map(j => (i & (1<<j) ? .5 : -.5)*lado) as Punto
    const [x,y] = vista.proyectar(...a)
    for (let j=0;j<3;j++) {
      if (a[j]>0) continue
      ctx.moveTo(x,y)
      ctx.lineTo(x+lado*vista.ejes[j][0],y+lado*vista.ejes[j][1])
    }
  }
  ctx.stroke()
  ctx.globalAlpha = cambio*(1-.78*local)*opacidad
  // Por intensidad creciente, para mantener visibles las presiones máximas.
  for (let i=0;i<datos.length;i+=4) {
    if (datos[i+2] > cambio*128) continue
    const [x,y] = vista.proyectar(datos[i]-63.5, datos[i+1]-63.5, datos[i+2]-63.5)
    ctx.fillStyle = escala[datos[i+3] >> 5]
    ctx.fillRect(x*paso-1,y*paso-1,2,2)
  }
  if (!local) return
  const [x,y] = vista.proyectar(70-63.5,50-63.5,48-63.5)
  const px = x*paso, py = y*paso
  ctx.globalAlpha = local
  ctx.strokeStyle = acento
  ctx.lineWidth = 1.7
  ctx.beginPath()
  ctx.arc(px,py,7,0,2*Math.PI)
  ctx.stroke()
  ctx.setLineDash([4,5])
  ctx.beginPath()
  ctx.moveTo(px+8,py)
  ctx.lineTo(232,0)
  ctx.stroke()
  ctx.setLineDash([])
  vista.cubo(ctx,px,py,paso,[acento,acento,acento])
  vista.cubo(ctx,mezclar(px,305,local),mezclar(py,0,local),78*local,escala === paleta ? [acento,'#d66b21','#ffce77'] : [acento,escala[2],escala[6]])
  ctx.fillStyle = texto
  ctx.textAlign = 'center'
  ctx.font = 'italic 26px math, serif'
  ctx.fillText('v',305,99)
}

export function iniciarVolumen(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)')
  let azimut = .72, elevacion = .48
  let etapa = 0, destino = 0, origen = 0, inicio = performance.now()
  let cuadro = 0, anterior = inicio
  let datos = new Uint8Array(0)
  let arrastre: Punto | null = null
  const abortar = new AbortController()
  const visor = canvas.closest('.visor')!
  function pintar() {
    const estilo = getComputedStyle(canvas)
    const color = (nombre: string) => estilo.getPropertyValue('--'+nombre).trim()
    const escala = canvas.width / 1000
    ctx.setTransform(escala,0,0,escala,canvas.width/2,canvas.height/2)
    ctx.clearRect(-501,-196,1002,392)
    const vista = camara(azimut,elevacion)
    const cambio = suave(etapa-3)
    if (cambio < 1) {
      ctx.save()
      malla(ctx,vista,Math.min(etapa,3),['sombra','lateral','cara'].map(color),color('texto'))
      ctx.restore()
    }
    if (cambio > 0) {
      ctx.fillStyle = color('fondo')
      ctx.globalAlpha = cambio
      ctx.fillRect(-500,-195,1000,390)
      ctx.save()
      presion(ctx,vista,datos,cambio,suave(etapa-4),color('local'),color('texto'))
      ctx.restore()
    }
  }
  function ajustar() {
    canvas.width = Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2))
    canvas.height = Math.round(canvas.width*.39)
    pintar()
  }
  function animar(t: number) {
    const avance = reducir.matches ? 1 : limitar((t-inicio)/1550)
    etapa = mezclar(origen,destino,avance)
    if (!arrastre && destino === 0 && !reducir.matches) azimut += .000065*(t-anterior)
    anterior = t
    pintar()
    if (avance < 1 || (destino === 0 && !reducir.matches)) cuadro = requestAnimationFrame(animar)
  }
  const tam = new ResizeObserver(ajustar)
  tam.observe(canvas)
  const tema = new MutationObserver(pintar)
  tema.observe(visor,{ attributes: true, attributeFilter: ['data-tema'] })
  const { signal } = abortar
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId)
    arrastre = [e.clientX,e.clientY,e.pointerId]
  },{signal})
  canvas.addEventListener('pointermove', e => {
    if (arrastre?.[2] !== e.pointerId) return
    azimut += (e.clientX-arrastre[0])*.009
    elevacion = Math.max(.09, Math.min(1.48,elevacion+(e.clientY-arrastre[1])*.009))
    arrastre = [e.clientX,e.clientY,e.pointerId]
    pintar()
  },{signal})
  canvas.addEventListener('lostpointercapture', () => { arrastre = null },{signal})
  fetch(import.meta.env.BASE_URL+'figuras/januspa/presion-840-voxeles.bin',{signal})
    .then(res => res.arrayBuffer())
    .then(buffer => { datos = new Uint8Array(buffer); pintar() })
    .catch(error => { if (!signal.aborted) console.error(error) })
  return {
    avanzar(paso: number) {
      cancelAnimationFrame(cuadro)
      origen = etapa
      destino = paso
      inicio = anterior = performance.now()
      cuadro = requestAnimationFrame(animar)
    },
    cerrar() {
      cancelAnimationFrame(cuadro)
      abortar.abort()
      tam.disconnect()
      tema.disconnect()
    },
  }
}
