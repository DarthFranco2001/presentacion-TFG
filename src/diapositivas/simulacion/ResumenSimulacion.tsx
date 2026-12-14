import { useEffect, useRef, useState } from 'react'
import { Slide } from './Base'
import { iniciarGuia } from '../volumenGuia'
import '../ejemplo-guia.css'
import { GraficoEspectros } from '../EspectrosAbsorcion'
import Disposicion from '../Disposicion'
import './resumen.css'

const capas = ['cubo', 'vasos', 'tejido', 'ambos'] as const
const nombres = ['Fondo mamario', 'Vasos sanguíneos', 'Regiones tumorales', 'Depósitos de oro']

function Geometria({ completa }: { completa: boolean }) {
  const lienzo = useRef<HTMLCanvasElement>(null)
  useEffect(() => iniciarGuia(lienzo.current!, (canvas, vista) => {
    const ctx = canvas.getContext('2d')!
    const escala = canvas.height / 290
    ctx.setTransform(escala, 0, 0, escala, 0, 0)
    ctx.clearRect(0, 0, canvas.width / escala, 290)
    vista.dibujar(canvas.width / (2 * escala), ctx, capas[Number(canvas.dataset.paso)])
  }), [])
  const [fase, cambiar] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches ? 3 : 0)
  useEffect(() => {
    if (completa) return
    const tiempos = [450, 1150, 1850].map((ms, i) => setTimeout(() => cambiar(i + 1), ms))
    return () => tiempos.forEach(clearTimeout)
  }, [completa])
  return <div className="volumenes ejemplo-guia" style={{position:'relative'}}>
    <canvas ref={lienzo} data-paso={completa ? 3 : fase} aria-label="Tejido de JanusPA en 3D. Arrastra para girarlo."/>
    <div className="nombres">{completa ? 'Vasos, tumores y oro' : nombres[fase]}</div>
  </div>
}

function Ruido() {
  return <section className="portada" style={{ textAlign: 'center' }} aria-label="SNR nominal">
    <div className="niveles-snr">50 dB → 40 dB → 30 dB → 20 dB</div>
  </section>
}

export default function ResumenSimulacion({ paso }: { paso: number }) {
  if (paso === 4) return <Ruido/>
  return <Slide titulo="Simulación numérica"
    nota="JanusPA · Tejido mamario · 128 × 128 × 128 vóxeles"
    pie={paso === 1 ? "A cada tejido se le asignan propiedades ópticas tomadas de la literatura." : paso === 3 && <div className="formula entra" role="math">
      P₀(<b>r</b>, λ) = Γ(<b>r</b>) μₐ(<b>r</b>, λ) Φ(<b>r</b>, λ)
    </div>}>
    <div className="resumen-sim" data-etapa={paso}>
      <div>
        <h2>Máscaras de tejido</h2>
        <Geometria key={paso === 0 ? 'inicio' : 'tejido'} completa={paso > 0}/>
      </div>
      {paso >= 1 && <div className="entra">
        <h2>Propiedades ópticas</h2>
        <div className="espectros"><GraficoEspectros compacto/></div>
        <div>μₐ(λ)&emsp;μₛ(λ)&emsp;g&emsp;n</div>
      </div>}
      {paso >= 2 && <div className="entra">
        <h2>Monte Carlo</h2>
        <div className="transporte-sim"><Disposicion paso={2} compacto/></div>
        <div>Fluencia a 840 nm</div>
      </div>}
    </div>
  </Slide>
}
