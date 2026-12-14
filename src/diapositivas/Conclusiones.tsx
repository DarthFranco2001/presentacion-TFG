import { DiagramaFibras } from './Fibras'
import { Slide } from './simulacion/Base'
import Volumenes from './simulacion/Volumenes'
import './conclusiones.css'

const resultados = [
  <>Para detectar con exactitud, ninguna observación puede corresponder a la vez a <strong>presencia y ausencia</strong> del agente.</>,
  <>Las operaciones algebraicas <strong>conservan las colisiones</strong> del par original y pueden crear otras.</>,
  <>Un umbral con margen positivo exige que los valores de una clase queden <strong>separados</strong> de los de la otra.</>,
]

export function Deteccion({ paso }: { paso: number }) {
  return <Slide titulo="¿Es posible detectar sin cuantificar?">
    <div className="fibra-cierre fibras" data-fibra="true" data-colision="true">
      <DiagramaFibras paso={3} compacto/>
      <strong>Una misma observación con y sin oro</strong>
    </div>
    <ul className="ideas-cierre">
      {resultados.map((texto, i) =>
        <li key={i} style={{visibility: i <= paso ? 'visible' : 'hidden'}}>{texto}</li>)}
    </ul>
  </Slide>
}

export function Factores() {
  return <Slide titulo="¿Qué determina la capacidad de detección?"
    pie="Que la respuesta aumente con la concentración no garantiza que podamos distinguir el agente de otros fondos.">
    <div className="factores-cierre">
      <span>Longitudes de onda</span>
      <span>Concentración del agente</span>
      <Volumenes paneles={[{capa:'ambos', nombre:'JanusPA'}]}/>
      <span>Composición del fondo</span>
      <span>Variabilidad de la fluencia</span>
    </div>
  </Slide>
}

export function Simulacion() {
  return <Slide titulo="¿Qué demostraron las simulaciones?"
    nota="Umbral global · η = 0,1 · SNR de 30 dB · K = 50"
    pie={<>Ambos detectores localizaron los depósitos de oro en el tejido simulado.<br/>Ninguna configuración fue superior en todas las condiciones evaluadas.</>}>
    <div className="volumenes-cierre">
      <Volumenes paneles={[
        {capa:'referencia', nombre:'Referencia', detalle:'349 vóxeles con oro'},
        {capa:'ratio_original_global', nombre:'Cociente 810/931 nm', detalle:'F₁ medio = 0,976'},
        {capa:'tail_global', nombre:'Resta 733/758 nm', detalle:'F₁ medio = 0,967'},
      ]}/>
      <div>Los volúmenes muestran la primera realización. El F₁ medio resume las cinco.</div>
    </div>
  </Slide>
}

export function TrabajoFuturo() {
  return <Slide titulo="Limitaciones y trabajo futuro"
    nota="La validación se limitó a una anatomía simulada y a imágenes de presión inicial.">
    <ol className="futuro-cierre">
      <li>Validar los detectores en muestras físicas.</li>
      <li>Simular la propagación acústica, la respuesta del equipo y la reconstrucción de las imágenes.</li>
      <li>Evaluar distintas anatomías y propiedades ópticas.</li>
      <li>Estudiar si la distribución del agente permite detectar metástasis.</li>
    </ol>
  </Slide>
}

export function Cierre() {
  return <section className="portada cierre-tfg">
    <h1>Para detectar un agente de contraste no hace falta conocer su concentración exacta.</h1>
    <p>Basta con poder distinguir su presencia de su ausencia.</p>
  </section>
}
