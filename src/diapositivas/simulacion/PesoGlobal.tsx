import { Fraccion } from '../GraficasConcentracion'
import './peso-global.css'

export default function PesoGlobal() {
  return <section className="representacion-par peso-global">
    <div className="formula" role="math">
      <i className="oro">a<sub>G</sub></i> ∈ <span className="minimo-peso">arg min<small><i>a</i></small></span>
      <Fraccion arriba={<>
        max{'{'}Q<sub>p</sub>(<b>P̄</b><sup>Z</sup>(λ₁) − <i>a</i><b>P̄</b><sup>Z</sup>(λ₂)), 0{'}'}
        {' + '}<i>z<sub>p</sub></i> <Fraccion arriba={<>√<span className="radical-peso">σ̂₁² + <i>a</i>²σ̂₂²</span></>} abajo="√50"/>
      </>} abajo={<>C<sub>tHb</sub> [κ<sub>m</sub>(λ₁) − <i>a</i>κ<sub>m</sub>(λ₂)]</>}/>
    </div>
  </section>
}
