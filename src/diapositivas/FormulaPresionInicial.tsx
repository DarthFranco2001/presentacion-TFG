import FormulaPresion from './FormulaPresion'
import { MarcoTejido, TejidoReferencia } from './TejidoReferencia'

const figuras = import.meta.env.BASE_URL + 'figuras/januspa/'

export default function FormulaPresionInicial({ paso }: { paso: number }) {
  const resaltar = paso === 1
  return (
    <section className="portada" style={{ textAlign: 'center', alignContent: 'start', paddingTop: '5cqw' }}>
      <FormulaPresion activo={resaltar ? 'presion' : undefined} />
      {resaltar && <div style={{ display: 'flex', justifyContent: 'center', gap: '7cqw', marginTop: '2cqw' }}>
        {[false, true].map(presion => (
          <figure key={String(presion)} style={{ margin: 0 }}>
            <svg viewBox="259 110 442 446" role="img" aria-label={presion ? 'Distribución de presión inicial' : 'Tejido de referencia'}
              style={{ display: 'block', width: '27cqw' }}>
              <MarcoTejido />
              {presion ? (
                // En esta simulación Γ = 1: H y P₀ tienen la misma distribución normalizada.
                <image x="279" y="128.6" width="402" height="410" href={figuras + 'absorcion-840-volumen.png'} />
              ) : <TejidoReferencia />}
            </svg>
            <figcaption style={{ marginTop: '.65cqw', fontSize: '2.1cqw' }}>
              {presion ? 'Presión inicial (kPa)' : 'Tejido'}
            </figcaption>
          </figure>
        ))}
      </div>}
    </section>
  )
}
