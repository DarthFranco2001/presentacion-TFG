import type { ReactNode } from 'react'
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

const pasos = [
  { titulo: <>Observación local para <i>i</i> ≔ (<i>S</i>, <i>v</i>)</>, formula: <>{local} = {columna}</> },
  { titulo: 'Vector de absorción molar', formula: <>
    <span className="enfasis"><Kappa/></span> ≔ <Matriz>{([1,2] as const).map(n =>
      <span key={n}><i>κ</i><sub><i>n</i></sub><Onda n={n}/></span>
    )}</Matriz>
  </> },
  { titulo: 'Fondo espectral', formula: <>
    <span className="enfasis"><b>f</b>{indice}</span> ≔ {' '}
    <span className="producto-indices"><i>N</i><span>∑</span><span><i>n</i> = 1</span><span><i>n</i> ≠ <i>m</i></span></span>
    {' '}<i>c</i><sub><i>n,i</i></sub><Kappa/>
  </> },
  { titulo: 'Matriz de fluencias', formula: <>
    <span className="enfasis"><b>D</b><sub>Φ,<i>i</i></sub></span> ≔ <Matriz diagonal>
      <span><i>ϕ</i>{indice}<Onda n={1}/></span><span>0</span>
      <span>0</span><span><i>ϕ</i>{indice}<Onda n={2}/></span>
    </Matriz>
  </> },
  { titulo: 'Representación por instancia', formula: <>
    {local} = <i>γ</i>{indice}&thinsp;<b>D</b><sub>Φ,<i>i</i></sub>
    (<b>f</b>{indice} + <span className="enfasis"><i>c</i><sub><i>m,i</i></sub><Kappa n="m"/></span>)
  </> },
]

export default function RepresentacionPar({ paso }: { paso: number }) {
  const actual = pasos[paso]
  return (
    <section className="representacion-par">
      <h1>Representación conjunta del par</h1>
      {paso > 0 && <div className="referencia-par" role="math">
        <span>{pasos[0].formula}</span>
      </div>}
      <div key={paso} className="desarrollo-par">
        <h2>{actual.titulo}</h2>
        <div role="math">{actual.formula}</div>
        {paso===0 && <div className="abreviatura-par" role="math">
          <i>p</i><span className="indices-voxel"><i>j</i><i>i</i></span> ≔ <i>p</i><span className="indices-voxel"><i>S</i><i>v</i></span>(<i>λ</i><sub><i>j</i></sub>),&emsp;<i>j</i> ∈ {'{1, 2}'}
        </div>}
      </div>
    </section>
  )
}
