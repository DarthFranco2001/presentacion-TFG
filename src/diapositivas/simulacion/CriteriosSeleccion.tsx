import { Slide } from './Base'
import { Fraccion } from '../GraficasConcentracion'
import './criterios-seleccion.css'

export default function CriteriosSeleccion() {
  return <Slide titulo="Criterios de selección de longitudes de onda"
    nota="84 390 pares ordenados · De 680 a 970 nm en pasos de 1 nm">
    <div className="criterios-seleccion">
      <section>
        <h2 className="azul">Cociente logarítmico</h2>
        <div>Maximizar la separación relativa</div>
        <div role="math">
          <Fraccion arriba={<i>q<sub>m</sub></i>} abajo={<>max<sub>n ≠ m</sub> <i>q<sub>n</sub></i></>}/>
        </div>
        <div>O minimizar la carga crítica</div>
        <div role="math">
          η<sup>†</sup> = <Fraccion arriba={<>c<sup>†,↑</sup></>} abajo={<>C<sub>tHb</sub></>}/>
        </div>
      </section>
      <section>
        <h2 className="oro">Resta ponderada</h2>
        <div>Maximizar el margen para η<sub>d</sub> = 0,1</div>
        <div role="math">
          η<sub>d</sub> C<sub>tHb</sub> [κ<sub>m</sub>(λ₁) − <i>a</i>κ<sub>m</sub>(λ₂)]
          <br/>− osc<sub>ℱ₋</sub> L<sub>−,a</sub>
        </div>
        <p>Elegimos el par de longitudes de onda y el peso de diseño <i>a</i> ≥ 0 que maximizan la diferencia entre el aporte del oro y la variación del fondo.</p>
      </section>
    </div>
  </Slide>
}
