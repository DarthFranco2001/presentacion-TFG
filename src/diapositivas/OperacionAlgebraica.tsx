import './producto-directo-inverso.css'
import './operacion-algebraica.css'

export default function OperacionAlgebraica({ paso }: { paso: number }) {
  const general = paso === 1
  return (
    <section className="portada operacion-algebraica" data-general={general}>
      <div role="math" aria-label={general
        ? 'P de lambda uno, operación estrella, P de lambda dos'
        : 'Xi sub m de r es el producto de k igual a uno hasta K del cociente de presiones iniciales en r a lambda superíndice k y lambda subíndice k'}>
        <div className="prefijo-producto">
          <span><i>ξ</i><sub><i>m</i></sub>(<b>r</b>) ≔</span>
          <span className="signo-pdi"><i>K</i><span>∏</span><span><i>k</i> = 1</span></span>
        </div>
        <span className="barra-cociente" />
        {[1, 2].map(n => (
          <div key={n} className="termino-operacion" data-indice={n}>
            <span className="presion-original">
              <i>p</i><sub>0</sub>(<b>r</b>, {n === 1
                ? <span className="directo-pdi"><i>λ</i><sup><i>k</i></sup></span>
                : <span className="inverso-pdi"><i>λ</i><sub><i>k</i></sub></span>})
            </span>
            <span className="presion-general">
              <i>P</i>(<span className={n === 1 ? 'directo-pdi' : 'inverso-pdi'}><i>λ</i><sub>{n}</sub></span>)
            </span>
          </div>
        ))}
        <span className="operador-estrella">⋆</span>
      </div>
    </section>
  )
}
