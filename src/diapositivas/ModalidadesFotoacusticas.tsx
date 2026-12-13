import './fotoacusticas.css'

// Figura 1 de Wang y Hu (2012), DOI 10.1126/science.1216210.
const paneles = [
  { panel: 'A', modalidad: 'Microscopía fotoacústica de resolución óptica', alt: 'Vasos de la oreja de un ratón' },
  { panel: 'D', modalidad: 'Tomografía fotoacústica con arreglo circular', alt: 'Respuesta vascular en el cerebro de una rata' },
  { panel: 'E', modalidad: 'Endoscopia fotoacústica', alt: 'Esófago de un conejo y estructuras vecinas' },
]

export default function ModalidadesFotoacusticas() {
  return (
    <section className="modalidades-fotoacusticas" aria-label="Modalidades fotoacústicas">
      {paneles.map(({ panel, modalidad, alt }) => (
        <figure key={panel}>
          <img src={import.meta.env.BASE_URL + 'figuras/wang-hu-2012/' + panel + '.png'} alt={alt} />
          <figcaption>{modalidad}</figcaption>
        </figure>
      ))}
    </section>
  )
}
