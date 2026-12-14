import { Cita } from './Referencias'
import './aplicacion-contraste.css'

export default function AplicacionContraste() {
  return (
    <section className="portada aplicacion-contraste">
      <h1>Aplicación: Distribución de agentes de contraste en la detección de metástasis ganglionares</h1>
      <footer>
        D. Dumani, I.-C. Sun y S. Emelianov · IEEE International Ultrasonics Symposium (2017) <Cita fuente="Dumani"/>
        <br />
        <a href="https://doi.org/10.1109/ULTSYM.2017.8091666" target="_blank" rel="noreferrer">
          doi:10.1109/ULTSYM.2017.8091666
        </a>
      </footer>
    </section>
  )
}
