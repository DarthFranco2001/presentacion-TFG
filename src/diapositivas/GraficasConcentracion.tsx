import type { ReactNode } from 'react'
import { Flecha } from './PlanoEspectral'
import './representacion-par.css'
import './concentracion.css'

export function Pagina({ titulo, nota, children }: { titulo:string; nota:string; children:ReactNode }) {
  return <section className="representacion-par concentracion">
    <h1>{titulo}</h1><p className="supuesto">{nota}</p>
    {children}
  </section>
}

export function Fraccion({ arriba, abajo }: { arriba:ReactNode; abajo:ReactNode }) {
  return <span className="fraccion-c"><span>{arriba}</span><span>{abajo}</span></span>
}

export function Ejes({ etiqueta, descripcion, children }: {etiqueta:string; descripcion:string; children:ReactNode}) {
  return <svg viewBox="0 0 460 320" role="img" aria-label={descripcion}>
    <path d="M54 90H414M54 150H414M54 210H414" stroke="currentColor" opacity=".12"/>
    {children}
    <Flecha a={[54,270]} b={[440,270]} fina/>
    <Flecha a={[54,270]} b={[54,12]} fina/>
    <text x="240" y="306">Concentración</text>
    <text transform="translate(22 145) rotate(-90)">{etiqueta}</text>
  </svg>
}

export function Curva({ valor, color='oro' }: {valor:(t:number)=>number; color?:string}) {
  const puntos = Array.from({length:121},(_,i)=>[54+3*i,270-240*valor(i/120)])
  return <path className={'trazo-c '+color} d={'M'+puntos.join(' L')} pathLength="1" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round"/>
}

export function Intervalo({ izquierda, derecha, y, nombre, color }: {
  izquierda:number; derecha:number; y:number; nombre:string; color:'azul'|'oro'
}) {
  return <g className={color}>
    <rect className="movil-c" x={izquierda} y={y-5} width={derecha-izquierda} height="10" fill="currentColor"/>
    <text className="movil-c" style={{transform:'translateX('+((izquierda+derecha)/2)+'px)'}} y={y-17}>{nombre}</text>
  </g>
}

export function Distancia({ a,b,y,nombre }: {a:number;b:number;y:number;nombre:string}) {
  const centro = (a+b)/2
  return <g className="medida-c">
    <path d={`M${a} ${y-15}v28M${b} ${y-15}v28`} stroke="currentColor"/>
    <Flecha a={[centro,y]} b={[a,y]} fina/><Flecha a={[centro,y]} b={[b,y]} fina/>
    <text x={centro} y={y+37}>{nombre}</text>
  </g>
}
