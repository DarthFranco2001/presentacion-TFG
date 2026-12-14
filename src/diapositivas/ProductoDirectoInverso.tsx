import EspectrosDumani from './EspectrosDumani'
import './producto-directo-inverso.css'

export default function ProductoDirectoInverso({ paso }: { paso: number }) {
  const directa = <span className={paso >= 1 ? 'directo-pdi' : undefined}><i>λ</i><sup><i>k</i></sup></span>
  const inversa = <span className={paso >= 2 ? 'inverso-pdi' : undefined}><i>λ</i><sub><i>k</i></sub></span>

  return (
    <section className="metodo-dumani pdi">
      <div className="formulacion-pdi">
        <div className="producto-pdi" role="math" aria-label="Xi sub m de r es el producto desde k igual a uno hasta K de las presiones iniciales en r a lambda superíndice k divididas por las de lambda subíndice k">
          <span><i>ξ</i><sub><i>m</i></sub>(<b>r</b>) ≔</span>
          <span className="signo-pdi"><i>K</i><span>∏</span><span><i>k</i> = 1</span></span>
          <span className="fraccion-dumani">
            <span><i>p</i><sub>0</sub>(<b>r</b>, {directa})</span>
            <span><i>p</i><sub>0</sub>(<b>r</b>, {inversa})</span>
          </span>
        </div>
        <div className="condiciones-pdi" aria-live="polite">
          {paso >= 1 && (
            <div className="directo-pdi">
              <i>ε</i><sub><i>m</i></sub>({directa}) &gt; <i>ε</i><sub><i>n</i></sub>({directa})
            </div>
          )}
          {paso >= 2 && (
            <div className="inverso-pdi">
              <i>ε</i><sub><i>m</i></sub>({inversa}) &lt; <i>ε</i><sub><i>n</i></sub>({inversa})
            </div>
          )}
        </div>
        <dl className="indices-pdi">
          <dt><i>m</i></dt><dd>Cromóforo de interés</dd>
          <dt><i>n</i></dt><dd>Cualquier otro cromóforo</dd>
        </dl>
      </div>
      <EspectrosDumani bandas={paso} />
    </section>
  )
}
