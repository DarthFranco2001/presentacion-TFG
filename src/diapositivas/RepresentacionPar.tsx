import type { ReactNode } from 'react'
import PlanoEspectral from './PlanoEspectral'
import './voxeles.css'
import './representacion-par.css'

function Kappa({ n = 'n' }: { n?: string }) {
  return <><b><i>κ</i></b><sub><i>{n}</i></sub></>
}

const indice = <sub><i>i</i></sub>
const local = <><i>o</i><sub><i>p</i></sub>(<i>i</i>)</>
const aporte = <span className="oro"><i>c</i><sub><i>m,i</i></sub><Kappa n="m"/></span>
const f = <><b>f</b>{indice}</>
const matriz = <><b>D</b><sub>Φ,<i>i</i></sub></>
const gamma = <><i>γ</i>{indice}</>

function Termino({ color, nombre, children }: { color?: string; nombre: ReactNode; children: ReactNode }) {
  return <span className={color}>
    <span className="termino-par">
      {children}
      <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
        <path d="M1 0 Q1 6 12 6 H41 Q50 6 50 12 Q50 6 59 6 H88 Q99 6 99 0"
          fill="none" stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke"/>
      </svg>
      <span className="etiqueta-par">{nombre}</span>
    </span>
  </span>
}

function Producto({ paso }: { paso: number }) {
  return <>
    {local} = <Termino color={paso === 2 ? 'verde' : undefined} nombre={<>Condiciones<br/>físicas</>}>
      {gamma}&thinsp;{matriz}
    </Termino> (<Termino color={paso === 0 ? 'azul' : undefined} nombre="Fondo">{f}</Termino>
    {' + '}<Termino color={paso === 1 ? 'oro' : undefined} nombre={<>Cromóforo<br/>de interés</>}>
      <i>c</i><sub><i>m,i</i></sub><Kappa n="m"/>
    </Termino>)
  </>
}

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
  { eje: 'Absorción del fondo', titulo: 'Absorción de la sangre', formula: <Producto paso={0}/>,
    nota: <span className="suma-sangre">
      <span className="azul">{f}</span> = <span className="gris"><i>c</i><sub>Hb,<i>i</i></sub><Kappa n="Hb"/></span>
      {' + '}<span className="verde"><i>c</i><sub>HbO₂,<i>i</i></sub><Kappa n="HbO₂"/></span>
    </span> },
  { eje: 'Absorción total', titulo: 'Aporte de las nanopartículas de oro', formula: <Producto paso={1}/>,
    nota: 'La firma del oro fija la dirección del vector y su concentración determina la longitud.' },
  { eje: 'Presión inicial', titulo: 'Condiciones físicas', formula: <Producto paso={2}/>,
    nota: 'La fluencia puede variar con λ. El parámetro de Grüneisen es común a ambas mediciones.' },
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
    <div key={pagina === 48 ? pagina : paso} className={pagina === 48 ? 'desarrollo-par formula-conjunta' : 'desarrollo-par'}>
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

export function ColisionParticular({ paso }: { paso: number }) {
  return <section className="representacion-par">
    <h1>¿Cuándo ocurre una colisión?</h1>
    <div key={paso} className="desarrollo-par ejemplo-choque">
      <h2>{['Dos fondos distintos', 'El oro compensa la diferencia', 'Una misma observación'][paso]}</h2>
      <div role="math">
        {paso === 0 && <>{f0} ≠ {f1}</>}
        {paso === 1 && igualdad}
        {paso === 2 && <>
          <Termino color="azul" nombre={<>Diferencia<br/>de fondos</>}><b>f</b><sub>i₀</sub> − <b>f</b><sub>i₁</sub></Termino>
          {' = '}<Termino nombre={<>Aporte<br/>del oro</>} color="oro">{c1}</Termino>
        </>}
      </div>
      {paso < 2 && <p>{paso === 0 ? 'i₀ sin oro · i₁ con oro' : 'Las dos instancias producen las mismas presiones en ambas longitudes de onda.'}</p>}
    </div>
    <PlanoEspectral pagina="colision" paso={paso} eje={paso === 2 ? 'Diferencia de absorción' : 'Absorción'}/>
  </section>
}

export function ResultadoCombinacion({ paso }: { paso: number }) {
  const colision = paso === 0
  return <section className="representacion-par">
    <h1>¿Cuándo es posible la detección exacta?</h1>
    <div key={paso} className="desarrollo-par ejemplo-choque criterio-choque">
      <h2>{colision ? 'Hay intersección' : 'No hay intersección'}</h2>
      <div role="math">
        <Termino color="azul" nombre={<>Diferencias<br/>de fondos</>}>(ℱ₀ − ℱ₁)</Termino>
        {' ∩ '}<Termino color="oro" nombre={<>Aportes<br/>del oro</>}>({rayo})</Termino>
        {colision ? ' ≠ ∅' : ' = ∅'}
      </div>
      <p>{colision ? 'No existe' : 'Existe'} una regla de detección exacta.</p>
    </div>
    <PlanoEspectral pagina="criterio" paso={paso} eje="Diferencia de absorción"/>
    <div className="conclusion-choque">La detección exacta es posible cuando ninguna diferencia entre fondos puede imitar el aporte del oro.</div>
  </section>
}
