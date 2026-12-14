import { Cita } from './Referencias'
import './ejemplos-deteccion.css'

const ejemplos = [
  {
    id: 'azul', titulo: 'Diferencia normalizada', ondas: [650, 1064],
    objetivo: 'Distinguir el azul de metileno en los vasos linfáticos de la señal de la sangre.',
    fuente: 'Garcia-Uribe et al. (2015) · Fig. 6', doi: '10.1038/srep15748',
  },
  {
    id: 'lipidos', titulo: 'Cociente', ondas: [1210, 1350],
    objetivo: 'Localizar regiones ricas en lípidos en una simulación de placa aterosclerótica coronaria.',
    fuente: 'Dana et al. (2017) · Fig. 7a–c', doi: '10.1117/1.JBO.22.10.106012',
  },
]

function Imagen({ nm }: { nm: number }) {
  return <span><i>I</i><sub>{nm}</sub></span>
}

export default function EjemplosDeteccion() {
  return (
    <section className="ejemplos-deteccion" aria-label="Operaciones entre imágenes fotoacústicas">
      {ejemplos.map(({ id, titulo, ondas, objetivo, fuente, doi }) => (
        <article key={id}>
          <div className="detalle-operacion">
            <h2>{titulo}</h2>
            <div className="formula-operacion" role="math" aria-label={id === 'azul'
              ? 'Diferencia entre las imágenes a 650 y 1064 nanómetros dividida por la imagen a 1064 nanómetros'
              : 'Imagen a 1210 nanómetros dividida por la imagen a 1350 nanómetros'}>
              <span><Imagen nm={ondas[0]} />{id === 'azul' && <> − <Imagen nm={ondas[1]} /></>}</span>
              <Imagen nm={ondas[1]} />
            </div>
            <p>{objetivo}</p>
            <a href={`https://doi.org/${doi}`} target="_blank" rel="noreferrer">{fuente} <Cita fuente={id === 'azul' ? 'Garcia' : 'Dana'}/></a>
          </div>
          {[...ondas, 'resultado'].map(nm => (
            <figure key={nm}>
              <img src={`${import.meta.env.BASE_URL}figuras/antecedentes/${id}-${nm}.png`}
                alt={nm === 'resultado' ? objetivo : `Imagen fotoacústica a ${nm} nm`} />
              <figcaption>{nm === 'resultado' ? 'Resultado' : `${nm} nm`}</figcaption>
            </figure>
          ))}
        </article>
      ))}
    </section>
  )
}
