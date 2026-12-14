import type { ReactNode } from 'react'
import PlanoEspectral from './PlanoEspectral'
import './voxeles.css'
import './representacion-par.css'

function Matriz({ children, diagonal = false }: { children: ReactNode; diagonal?: boolean }) {
  return <span className={diagonal ? 'matriz-par diagonal-par' : 'matriz-par'}>{children}</span>
}

function Onda({ n }: { n: 1 | 2 }) {
  return <>(<i>λ</i><sub>{n}</sub>)</>
}

function Kappa({ n = 'n' }: { n?: string }) {
  return <><b><i>κ</i></b><sub><i>{n}</i></sub></>
}

const indice = <sub><i>i</i></sub>
const local = <><i>o</i><sub><i>p</i></sub>(<i>i</i>)</>
const columna = <Matriz>{[1,2].map(n =>
  <span key={n}><i>p</i><span className="indices-voxel"><span>{n}</span><i>i</i></span></span>
)}</Matriz>

const aporte = <span className="oro"><i>c</i><sub><i>m,i</i></sub><Kappa n="m"/></span>
const f = <><b>f</b>{indice}</>
const matriz = <><b>D</b><sub>Φ,<i>i</i></sub></>
const gamma = <><i>γ</i>{indice}</>
const producto = <>{local} = {gamma}&thinsp;{matriz}({f} + {aporte})</>
const F0 = <span className="azul">ℱ₀</span>
const F1 = <span className="gris">ℱ₁</span>
const C = <span className="oro">𝒞</span>
const positivo = <>C<sub>+</sub></>
const rayo = <span className="oro">{positivo}<Kappa n="m"/></span>
const config = 'Grüneisen y fluencias comunes y estrictamente positivos.'
const f0 = <span className="azul"><b>f</b><sub><i>i</i>₀</sub></span>
const f1 = <span className="gris"><b>f</b><sub><i>i</i>₁</sub></span>
const c1 = <span className="oro"><i>c</i><sub><i>m,i</i>₁</sub><Kappa n="m"/></span>
const choque = <>{f0} − {f1} = {c1}</>
const igualdad = <>{f0} = {f1} + {c1}</>
const D = <b>D</b>
const disjuntos = <>{F0} ∩ {C} = ∅</>
const diferencia = <>{F0} − {F1}</>
const criterio = <>({diferencia}) ∩ ({rayo}) = ∅</>
const hipotesis = 'Condiciones físicas equivalentes'
const libertad = 'Libre combinación de fondo y concentración'

type Paso = { eje: string; titulo: ReactNode; formula: ReactNode; nota?: ReactNode }
const pasos: Paso[] = [
  { eje: 'Presión inicial', titulo: <>Observación local para <i>i</i> ≔ (<i>S</i>, <i>v</i>)</>, formula: <>{local} = {columna}</>,
    nota: <><i>p</i><span className="indices-voxel"><i>j</i><i>i</i></span> ≔ <i>p</i><span className="indices-voxel"><i>S</i><i>v</i></span>(<i>λ</i><sub><i>j</i></sub>),&emsp;<i>j</i> ∈ {'{1, 2}'}</> },
  { eje: 'Absorción molar', titulo: 'Vector de absorción molar', formula: <>
    <span className="enfasis"><Kappa/></span> ≔ <Matriz>{([1,2] as const).map(n =>
      <span key={n}><i>κ</i><sub><i>n</i></sub><Onda n={n}/></span>
    )}</Matriz>
  </> },
  { eje: 'Aporte a la absorción', titulo: 'Peso de cada cromóforo', formula: <><i>c</i><sub><i>n,i</i></sub><Kappa/></>, nota: 'La concentración cambia la longitud del vector.' },
  { eje: 'Absorción del fondo', titulo: 'Fondo espectral', formula: <>
    <span className="enfasis"><b>f</b>{indice}</span> ≔ {' '}
    <span className="producto-indices"><i>N</i><span>∑</span><span><i>n</i> = 1</span><span><i>n</i> ≠ <i>m</i></span></span>
    {' '}<i>c</i><sub><i>n,i</i></sub><Kappa/>
  </> },
  { eje: 'Absorción total', titulo: 'Aporte de las nanopartículas de oro', formula: <>{f} + {aporte}</> },
  { eje: 'Energía absorbida por volumen', titulo: 'Matriz de fluencias', formula: <>
    <span className="enfasis"><b>D</b><sub>Φ,<i>i</i></sub></span> ≔ <Matriz diagonal>
      <span><i>ϕ</i>{indice}<Onda n={1}/></span><span>0</span>
      <span>0</span><span><i>ϕ</i>{indice}<Onda n={2}/></span>
    </Matriz>
  </> },
  { eje: 'Presión inicial', titulo: 'Representación por instancia', formula: producto, nota: 'El parámetro de Grüneisen escala ambas componentes por igual.' },
]

const secuencia: { titulo:string; pasos:Paso[] }[] = [
  { titulo:'Representación conjunta del par', pasos },
  { titulo:'¿Puede el fondo ocultar la presencia del oro?', pasos:[
    { eje: 'Absorción del fondo', titulo:'Dos fondos distintos', formula:<>{f0} ≠ {f1}</>, nota:'i₀ sin oro · i₁ con oro' },
    { eje: 'Absorción', titulo:'Aumenta la concentración de oro', formula:<>{f1} + {c1}</> },
    { eje: 'Absorción', titulo:'Coincidencia espectral', formula:igualdad, nota:'La contribución del oro compensa la diferencia entre los fondos.' },
    { eje: 'Absorción', titulo:'Condición de compensación', formula:choque },
  ] },
  { titulo:hipotesis, pasos:[
    { eje: 'Absorción', titulo:'Misma fluencia en cada longitud de onda', formula:<><b>D</b><sub>Φ,i₀</sub> = <b>D</b><sub>Φ,i₁</sub> = {D}<sub>Φ</sub></>, nota:'Ambas fluencias son estrictamente positivas.' },
    { eje: 'Energía absorbida por volumen', titulo:'Escalamiento por eje', formula:<>{D}<sub>Φ</sub>{f0} = {D}<sub>Φ</sub>({f1} + {c1})</>, nota:'La matriz diagonal común es invertible.' },
    { eje: 'Presión inicial', titulo:'Mismo parámetro de Grüneisen', formula:<>γ<sub>i₀</sub> = γ<sub>i₁</sub> &gt; 0</>, nota:'Los dos puntos siguen coincidiendo.' },
    { eje: 'Presión inicial', titulo:'Colisión', formula:<><i>o</i><sub>p</sub>(i₀) = <i>o</i><sub>p</sub>(i₁)<br/>⇕<br/>{choque}</>, nota:config },
  ] },
  { titulo:'Identificabilidad del par', pasos:[
    { eje: 'Absorción del fondo', titulo:'Fondos sin oro', formula:<>{F0} ≔ {'{'}{f} ∣ <i>t</i><sub>m</sub>(i) = 0{'}'}</>, nota:'i ∈ ℐ' },
    { eje: 'Absorción del fondo', titulo:'Fondos en presencia de oro', formula:<>{F1} ≔ {'{'}{f} ∣ <i>t</i><sub>m</sub>(i) = 1{'}'}</>, nota:'i ∈ ℐ' },
    { eje: 'Absorción', titulo:'Contribuciones totales con oro', formula:<>{C} ≔ {'{'}{f} + {aporte} ∣ <i>t</i><sub>m</sub>(i) = 1{'}'}</>, nota:'Cada fondo conserva la concentración de su propia instancia.' },
    { eje: 'Absorción', titulo:'Resultado 3', formula:disjuntos, nota:'En condiciones físicas equivalentes, existe una regla local exacta si y solo si se cumple esta condición.' },
  ] },
  { titulo:libertad, pasos:[
    { eje: 'Absorción', titulo:'Concentraciones positivas admisibles', formula:<>{positivo} ≔ {'{'}<i>c</i><sub>m,i</sub> ∣ <i>t</i><sub>m</sub>(i) = 1{'}'}</>, nota:'i ∈ ℐ' },
    { eje: 'Absorción', titulo:'Cualquier fondo con cualquier concentración', formula:<>{F1} × {positivo} =<br/>{'{'}({f}, <i>c</i><sub>m,i</sub>) ∣ <i>t</i><sub>m</sub>(i) = 1{'}'}</>, nota:'Cada fondo admite ahora todas las concentraciones positivas de C₊.' },
    { eje: 'Absorción', titulo:'Todos los desplazamientos admisibles', formula:<>{C} = {F1} + {rayo}</>, nota:'En este ejemplo, la nueva región alcanza los fondos sin oro.' },
  ] },
  { titulo:'Diferencias de fondos', pasos:[
    { eje: 'Absorción del fondo', titulo:'Condición de compensación', formula:choque },
    { eje: 'Diferencia de absorción', titulo:'Todas las diferencias posibles', formula:<>{diferencia} =<br/>{'{'}{f0} − {f1} ∣ {f0} ∈ {F0}, {f1} ∈ {F1}{'}'}</> },
    { eje: 'Diferencia de absorción', titulo:'Aportes posibles del oro', formula:<>{rayo} = {'{'}<i>c</i><Kappa n="m"/> ∣ <i>c</i> ∈ {positivo}{'}'}</> },
    { eje: 'Diferencia de absorción', titulo:'Intersección en el ejemplo', formula:<>({diferencia}) ∩ ({rayo}) ≠ ∅</>, nota:'Una diferencia de fondos coincide con un aporte admisible del oro.' },
    { eje: 'Diferencia de absorción', titulo:'Resultado 4', formula:criterio, nota:'Con condiciones físicas equivalentes y libre combinación, existe una regla local exacta si y solo si se cumple esta condición.' },
  ] },
]

function Escena({ pagina,paso }: {pagina:number;paso:number}) {
  const escena = secuencia[pagina-48]
  const actual = escena.pasos[paso]
  return <section className="representacion-par">
    <h1>{escena.titulo}</h1>
    <div key={paso} className="desarrollo-par">
      <h2>{actual.titulo}</h2>
      <div role="math">{actual.formula}</div>
      {actual.nota && <p>{actual.nota}</p>}
    </div>
    <PlanoEspectral pagina={pagina} paso={paso} eje={actual.eje}/>
    {pagina!==48 && <div className="origen-par">{pagina===53 && paso===4 ? 'Ejemplo con un intervalo de concentraciones menor' : 'Ejemplo geométrico'}</div>}
  </section>
}

export function RepresentacionPar({paso}:{paso:number}) { return <Escena pagina={48} paso={paso}/> }
export function Compensacion({paso}:{paso:number}) { return <Escena pagina={49} paso={paso}/> }
export function CondicionesFisicas({paso}:{paso:number}) { return <Escena pagina={50} paso={paso}/> }
export function RegionesPar({paso}:{paso:number}) { return <Escena pagina={51} paso={paso}/> }
export function LibreCombinacion({paso}:{paso:number}) { return <Escena pagina={52} paso={paso}/> }
export function DiferenciasFondos({paso}:{paso:number}) { return <Escena pagina={53} paso={paso}/> }
