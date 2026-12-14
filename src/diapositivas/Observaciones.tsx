import { useEffect, useRef } from 'react'
import { iniciarObservaciones } from './volumenObservaciones'
import './voxeles.css'
import './observaciones.css'

const v = <i className="enfasis">v</i>
const estrella = <span className="enfasis">⋆</span>

function Simbolo({ local, par }: { local: boolean; par: boolean }) {
  const simbolo = <>𝒪<span className="indices-voxel"><i>S</i>{par ? <i>p</i> : estrella}</span></>
  return local ? <>[{simbolo}]<sub>{v}</sub></> : simbolo
}

function Presion({ local, indice }: { local: boolean; indice: number }) {
  return <>
    {local ? <><i>p</i><span className="indices-voxel"><i>S</i>{v}</span></> : <><b>P</b><sup><i>S</i></sup></>}
    (<span className={indice === 1 ? 'onda-primera' : 'onda-segunda'}><i>λ</i><sub>{indice}</sub></span>)
  </>
}

function Resumen() {
  return (
    <table aria-label="Tipos de observación">
      <thead><tr><td/><th scope="col">Par original</th><th scope="col">Operación algebraica</th></tr></thead>
      <tbody>
        {[false, true].map(local => (
          <tr key={String(local)}>
            <th scope="row">{local ? 'Local' : 'Global'}</th>
            <td><Simbolo local={local} par /></td>
            <td><Simbolo local={local} par={false} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function Observaciones({ paso }: { paso: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const escena = useRef<ReturnType<typeof iniciarObservaciones> | null>(null)
  useEffect(() => {
    const volumen = iniciarObservaciones(canvas.current!)
    escena.current = volumen
    return () => volumen.cerrar()
  }, [])
  useEffect(() => escena.current?.avanzar(paso), [paso])

  const par = paso < 2
  const local = paso % 2 === 1
  return (
    <section className="observaciones">
      <h1>¿Qué información tenemos disponible?</h1>
      <div hidden={paso === 4}>
        <canvas ref={canvas} role="img" aria-label={['Imágenes a 810 y 931 nm', 'Presiones en el mismo vóxel de ambas imágenes', 'Suma de las imágenes', 'Suma de las presiones en el vóxel seleccionado'][paso]} />
        <div key={paso} className="expresion-observacion" role="math">
          <Simbolo local={local} par={par} /> {local && !par ? '=' : '≔'}{' '}
          {par && '('}<Presion local={local} indice={1} />
          {par ? ', ' : <> {estrella} </>}<Presion local={local} indice={2} />{par && ')'}
        </div>
        {!par && <div className="operaciones-posibles">{estrella} ∈ {'{'}+, −, ⊙, ⊘{'}'}</div>}
      </div>
      {paso === 4 && <Resumen />}
    </section>
  )
}
