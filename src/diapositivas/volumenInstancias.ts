import type { Geometria } from './volumenGuia'

// Índices de JanusPA, base cero. Centro de un depósito y vóxel vascular sin oro.
const posiciones = [[72,48,26], [6,61,63]]

export function pintarInstancias(canvas: HTMLCanvasElement, {vista, escala, dibujar}: Geometria) {
  const paso = Number(canvas.dataset.paso)
  const resumen = paso === 4
  const estilo = getComputedStyle(canvas)
  const ctx = canvas.getContext('2d')!
  ctx.setTransform(canvas.width/1000,0,0,canvas.height/290,0,0)
  ctx.clearRect(0,0,1000,290)
  function volumen(cx: number, oro: boolean, indices: number[]) {
    const zoom = resumen ? .52 : 1
    ctx.save()
    ctx.translate(cx,145)
    ctx.scale(zoom,zoom)
    ctx.translate(0,-145)
    dibujar(0,ctx,oro ? 'ambos' : 'tejido')
    ctx.restore()
    for (const indice of indices) {
      const [x,y,z] = posiciones[indice]
      const [u,w] = vista.proyectar(x-63.5,y-63.5,z-63.5)
      const px = cx+u*escala*zoom, py = 145+w*escala*zoom
      const lado = indice ? -1 : 1
      const dx = cx+lado*(resumen ? 58 : 116)
      const dy = indice ? (resumen ? 188 : 217) : (resumen ? 102 : 73)
      ctx.beginPath()
      const r = resumen ? 6 : 11
      const distancia = Math.hypot(dx-px,dy-py) || 1
      ctx.moveTo(px+r*(dx-px)/distancia,py+r*(dy-py)/distancia)
      ctx.lineTo(dx,dy)
      ctx.strokeStyle = estilo.getPropertyValue('--posicion')
      ctx.lineWidth = resumen ? 1.35 : 2
      ctx.stroke()
      ctx.beginPath()
      if (indice) ctx.rect(px-r,py-r,2*r,2*r)
      else ctx.arc(px,py,r,0,2*Math.PI)
      ctx.fillStyle = estilo.getPropertyValue('--posicion')
      ctx.strokeStyle = estilo.getPropertyValue('--fondo')
      ctx.lineWidth = resumen ? 4 : 6
      ctx.stroke()
      ctx.strokeStyle = ctx.fillStyle
      ctx.lineWidth = resumen ? 2.5 : 3.5
      ctx.stroke()
      ctx.font = 'italic '+(resumen ? 21 : 29)+'px math, serif'
      ctx.textAlign = 'center'
      ctx.fillText(indice ? 'v′' : 'v',dx,dy+(indice ? (resumen ? 20 : 27) : -6))
    }
  }
  if (paso===0) volumen(240,true,[0])
  if (paso===1 || resumen) {
    volumen(resumen ? 100 : 275,false,[0])
    volumen(resumen ? 250 : 725,true,[0])
  }
  if (paso===2 || resumen) volumen(500,true,[0,1])
  if (paso===3 || resumen) {
    volumen(resumen ? 750 : 275,true,[0])
    volumen(resumen ? 900 : 725,false,[1])
  }
}
