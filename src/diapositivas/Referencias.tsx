import { ficha, fuentesDe, numero, type Fuente } from './fuentes'
import './referencias.css'

export function Cita({ fuente }: { fuente: Fuente }) {
  const datos = ficha(fuente)
  return <span className="cita" title={datos.autor + ' · ' + datos.titulo}>[{numero(fuente)}]</span>
}

export function CitasAlPie({ id, paso }: { id: string; paso: number }) {
  const fuentes = fuentesDe(id, paso)
  if (!fuentes.length) return null
  return <aside className="citas-pie" aria-label="Referencias">
    {fuentes.map(fuente => <Cita key={fuente} fuente={fuente}/>)}
  </aside>
}

export function PortadaReferencias() {
  return <section className="portada" style={{textAlign:'center'}}><h1>Referencias</h1></section>
}

export function Referencias({ fuentes }: { fuentes: Fuente[] }) {
  return (
    <section className="bibliografia">
      <h1>Referencias <span>{numero(fuentes[0])}–{numero(fuentes[fuentes.length-1])}</span></h1>
      <ol start={numero(fuentes[0])}>
        {fuentes.map(fuente => {
          const {autor,titulo,detalle,url,licencia} = ficha(fuente)
          return <li key={fuente}>
            <Cita fuente={fuente}/>
            <div>
              <strong>{autor}.</strong>{' '}
              {url ? <a href={url} target="_blank" rel="noreferrer">{titulo}</a> : titulo}
              <div className="datos-fuente">
                {detalle}
                {url?.startsWith('https://doi.org/') && <> · <a href={url} target="_blank" rel="noreferrer">{url.slice(16)}</a></>}
                {licencia && <> · <a href={licencia} target="_blank" rel="noreferrer">Licencia</a></>}
              </div>
            </div>
          </li>
        })}
      </ol>
    </section>
  )
}
