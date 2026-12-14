import './spectral-coloring.css'

const dificultades = ['Distorsión espectral', 'No linealidad', 'No unicidad']

export default function SpectralColoring({ paso }: { paso: number }) {
  const lambda = <i data-activo={paso === 1}>λ</i>

  return (
    <section className="portada distorsion-espectral">
      <h1>¿Qué dificulta la cuantificación?</h1>
      <div className="dependencia-fluencia" role="math"
        aria-label="La fluencia en la posición r y longitud de onda lambda depende de la absorción y la dispersión del tejido. La absorción depende de las concentraciones de los cromóforos.">
        <span>Φ(<b>r</b>, {lambda}) = ℱ[</span>
        <span className="propiedad-optica">
          <i>μ</i><sub><i>a</i></sub>(<span data-activo={paso === 2}><i>c</i><sub>1</sub>, …, <i>c</i><sub><i>N</i></sub></span>; {lambda})
          <span className="etiqueta-optica">Absorción</span>
        </span>
        <span>,</span>
        <span className="propiedad-optica">
          <i>μ</i><sub><i>s</i></sub>({lambda})
          <span className="etiqueta-optica">Dispersión</span>
        </span>
        <span>](<b>r</b>)</span>
      </div>
      <ol aria-live="polite">
        {dificultades.slice(0, paso).map((concepto, indice) => (
          <li key={concepto} aria-current={indice + 1 === paso ? 'step' : undefined}>{concepto}</li>
        ))}
      </ol>
    </section>
  )
}
