import { Cita } from './Referencias'
import './montaje-experimental.css'

export default function MontajeExperimental() {
  return (
    <section className="portada montaje-experimental">
      <h1>Montaje experimental propuesto <Cita fuente="Propuesta"/></h1>
      <img
        src={`${import.meta.env.BASE_URL}figuras/montaje-experimental.png`}
        alt="Un láser pulsado ilumina mediante fibras ópticas una muestra de tres capas con tinta india en el centro. El transductor se sitúa en la cara opuesta."
      />
      <ul>
        <li>Determinar si una operación entre imágenes permite detectar el cromóforo de interés.</li>
        <li>Estudiar el efecto de la fluencia óptica en imágenes fotoacústicas reales.</li>
        <li>Evaluar cómo influye el ruido en la detección del cromóforo.</li>
        <li>Medir la correlación entre las imágenes obtenidas con este método y con el de Kim et al. (2011) <Cita fuente="Kim"/>.</li>
        <li>Medir el consumo de recursos y los tiempos de adquisición y procesamiento de cada método.</li>
      </ul>
    </section>
  )
}
