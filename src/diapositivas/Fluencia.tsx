import { useEffect, useRef } from 'react'
import FormulaPresion from './FormulaPresion'
import Disposicion from './Disposicion'
import { alto, ancho, numeroPaquetes, trayecto } from './transporteFluencia'
import './fluencia.css'

export const pasosFluencia = 3
const paleta = [[30,19,58], [89,44,112], [168,65,103], [232,117,69], [255,233,123]]

function Mapa({ paso }: { paso: number }) {
  const lienzo = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const ctx = lienzo.current?.getContext('2d')
    if (!ctx || !paso) return
    const textura = document.createElement('canvas')
    textura.width = ancho
    textura.height = alto
    const pintor = textura.getContext('2d')!
    const imagen = pintor.createImageData(ancho, alto)
    const luz = new Float32Array(ancho * alto)
    let numero = 0, segmento = 1, pico = 0, solicitud = 0
    let ruta = trayecto(0)
    // Acumular longitud de trayectoria ponderada. La interpolación bilineal
    // reparte la contribución entre píxeles vecinos al dibujar el corte.
    function avanzar(destino: number) {
      while (numero < numeroPaquetes && numero < destino) {
        const fin = Math.min(ruta.length - 1, Math.floor((destino - numero) * (ruta.length - 1)))
        for (; segmento <= fin; segmento++) {
          const a = ruta[segmento - 1], b = ruta[segmento]
          const aporte = Math.hypot(b.x - a.x, b.z - a.z) * (a.peso + b.peso) / 2
          const x = (a.x + b.x) / 2, z = (a.z + b.z) / 2
          const col = Math.floor(x), fila = Math.floor(z)
          for (let j = fila; j <= Math.min(fila + 1, alto - 1); j++) {
            for (let i = col; i <= Math.min(col + 1, ancho - 1); i++) {
              const k = j * ancho + i
              luz[k] += aporte * (1 - Math.abs(x - i)) * (1 - Math.abs(z - j))
              pico = Math.max(pico, luz[k])
            }
          }
        }
        if (segmento < ruta.length) break
        numero++
        if (numero < numeroPaquetes) ruta = trayecto(numero)
        segmento = 1
      }
    }
    const inicio = performance.now()
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)')
    function dibujar(ahora: number) {
      if (!ctx) return
      const t = Math.max(0, (ahora - inicio) / 1000)
      // Tras los primeros seis recorridos lentos, acelerar la entrada secuencial.
      const destino = paso === 1
        ? Math.min(1, Math.max(0, (t - .95) / 2.8))
        : Math.min(numeroPaquetes, 1 + Math.min(t, 4) * 1.5 + Math.pow(Math.max(0, t - 4), 3) * 9)
      const meta = paso === 1 ? 1 : numeroPaquetes
      avanzar(reducido.matches ? meta : destino)
      const maximo = Math.log1p(Math.max(2, pico))
      for (let i = 0; i < luz.length; i++) {
        const intensidad = Math.min(1, Math.log1p(luz[i]) / maximo)
        const nivel = intensidad * 4, base = Math.min(3, Math.floor(nivel))
        for (let c = 0; c < 3; c++) imagen.data[4*i+c] =
          paleta[base][c] + (nivel-base) * (paleta[base+1][c] - paleta[base][c])
        imagen.data[4*i+3] = Math.min(1, intensidad * 3) * 240
      }
      pintor.putImageData(imagen, 0, 0)
      ctx.clearRect(0, 0, 768, 480)
      ctx.drawImage(textura, 0, 0, 768, 480)
      if (numero < meta && segmento > 1 && (paso === 1 || t < 5)) {
        const punto = ruta[segmento - 1]
        ctx.fillStyle = '#fff9d9'
        ctx.shadowBlur = 9
        ctx.shadowColor = '#ffd476'
        ctx.beginPath()
        ctx.arc(punto.x*6, punto.z*6, 4.5, 0, Math.PI*2)
        ctx.fill()
        ctx.shadowBlur = 0
      }
      if (numero < meta) solicitud = requestAnimationFrame(dibujar)
    }
    dibujar(inicio)
    return () => cancelAnimationFrame(solicitud)
  }, [paso])
  return <canvas ref={lienzo} width="768" height="480" aria-hidden="true" />
}

export default function Fluencia({ paso }: { paso: number }) {
  return (
    <section className="portada fluencia" aria-labelledby="titulo-fluencia">
      <FormulaPresion activo="fluencia" />
      <h1 id="titulo-fluencia">Fluencia óptica</h1>
      <div className="escena-fluencia" data-abierta={paso > 0}>
        <div className="volumen-referencia" aria-hidden={paso > 0}><Disposicion paso={0} /></div>
        <div className="plano-fluencia" aria-hidden={paso === 0} role="img"
          aria-label={paso === 1 ? 'Primer paquete de luz atravesando el corte del tejido' : 'Mapa de fluencia relativa acumulada en el corte a 840 nm'}>
          <Mapa paso={paso} key={paso} />
        </div>
      </div>
    </section>
  )
}
