import { useEffect, useRef } from 'react'
import { iniciarGuia, type Geometria } from './volumenGuia'
import './colision-local.css'

// Coordenadas de JanusPA en base cero. Las magnitudes son un ejemplo relativo con Γ común.
const voxeles = [
  { id: 'A', nombre: 'Superficial · Sin oro', xyz: [75, 49, 10], absorcion: 1, fluencia: 4 },
  { id: 'B', nombre: 'Profundo · Con oro', xyz: [85, 104, 86], absorcion: 4, fluencia: 1 },
]

function pintar(canvas: HTMLCanvasElement, { vista, escala, dibujar }: Geometria) {
  const ctx = canvas.getContext('2d')!
  const estilo = getComputedStyle(canvas)
  ctx.setTransform(canvas.width / 340, 0, 0, canvas.height / 290, 0, 0)
  ctx.clearRect(0, 0, 340, 290)
  dibujar(170, ctx, 'ambos')
  for (const { id, xyz: [x, y, z] } of voxeles) {
    const [u, v] = vista.proyectar(x - 63.5, y - 63.5, z - 63.5)
    const px = 170 + u * escala, py = 145 + v * escala
    const dx = px > 237 ? -1 : 1
    const dy = id === 'A' ? -1 : 1
    const color = estilo.getPropertyValue('--voxel-' + id)
    ctx.beginPath()
    ctx.arc(px, py, 11, 0, 2 * Math.PI)
    ctx.moveTo(px + 10 * dx, py + 4.5 * dy)
    ctx.lineTo(px + 50 * dx, py + 22 * dy)
    ctx.lineTo(px + 70 * dx, py + 22 * dy)
    ctx.lineWidth = 4
    ctx.strokeStyle = estilo.getPropertyValue('--fondo')
    ctx.stroke()
    ctx.lineWidth = 1.7
    ctx.strokeStyle = color
    ctx.stroke()
    ctx.textAlign = 'center'
    ctx.font = 'bold 17px system-ui'
    ctx.fillStyle = color
    ctx.fillText(id, px + 81 * dx, py + 22 * dy + 6)
  }
}

export default function ColisionLocal({ paso }: { paso: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => iniciarGuia(canvas.current!, pintar), [])
  return (
    <section className="colision-local">
      <h1>¿Pueden dos vóxeles distintos dar la misma presión?</h1>
      <canvas ref={canvas} role="img" aria-label="Tejido de JanusPA con un vóxel vascular superficial sin oro y otro profundo con oro" />
      <div className="claves-locales">
        {voxeles.map(({ id, nombre }) => <span key={id} className={id}>{id}&ensp;{nombre}</span>)}
      </div>
      <svg viewBox="0 0 690 324" textAnchor="middle" role="img" aria-label="Comparación de valores relativos entre los vóxeles A y B">
        {['Absorción', 'Fluencia', 'Presión inicial'].slice(0, paso).map((titulo, i) =>
          <g key={titulo} transform={'translate(' + (115 + 230 * i) + ' 0)'}>
            {i > 0 && <text x="-115" y="162" fontSize="37" fill="var(--secundario)">{i === 1 ? '×' : '='}</text>}
            <path d="M-82 237 H82" stroke="var(--secundario)" opacity=".6"/>
            {voxeles.map(({ id, absorcion, fluencia }, j) => {
              const valor = [absorcion, fluencia, absorcion * fluencia][i]
              return <g key={id} className={id} transform={'translate(' + (j ? 34 : -34) + ' 237)'}>
                <rect x="-24" y={-48 * valor} width="48" height={48 * valor} rx="4"/>
                <text className="valor" y={-48 * valor - 12} fontSize="26">{valor}</text>
                <text y="28" fontSize="20">{id}</text>
              </g>
            })}
            <text y="310" fontSize="26">{titulo}</text>
          </g>
        )}
      </svg>
      {paso === 3 && <h2>Si medimos lo mismo, ¿cómo sabemos dónde hay oro?</h2>}
      <p>Ejemplo hipotético · Valores relativos · Misma longitud de onda y mismo parámetro de Grüneisen</p>
    </section>
  )
}
