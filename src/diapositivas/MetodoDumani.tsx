import EspectrosDumani from './EspectrosDumani'
import './metodo-dumani.css'

const pares = [[680, 830], [740, 760]]

function Presion({ nm }: { nm: number }) {
  return <span><i>P</i><sub>0</sub>(<b>r</b>, {nm})</span>
}

export default function MetodoDumani({ paso }: { paso: number }) {
  const final = paso === 3
  return (
    <section className="metodo-dumani" data-paso={paso}>
      <h1>Método de Dumani</h1>
      <EspectrosDumani paso={paso} />
      <div className="indicador-dumani" aria-hidden={!paso}>
        {final && <span className="resultado-dumani"><i>S</i><sub>NP</sub> = </span>}
        {pares.map(([a,b],i) => (
          <div key={a} className="razon-dumani" data-visible={paso > i} aria-hidden={paso <= i}>
            <span className="nombre-razon"><i>R</i><sub>{i+1}</sub> = </span>
            <span className="fraccion-dumani"><Presion nm={a}/><Presion nm={b}/></span>
            {final && <span className="producto-dumani">·</span>}
          </div>
        ))}
        {final && <span className="factor-dumani"><Presion nm={680}/></span>}
      </div>
      {paso > 0 && !final && (
        <p key={paso} className="intuicion-dumani">
          {paso === 1 ? (
            <>El cociente es alto tanto para el <strong style={{ color: 'var(--oro)' }}>oro</strong> como para la <strong style={{ color: 'var(--hb)' }}>Hb</strong>.</>
          ) : (
            <>De 740 a 760 nm, la respuesta del <strong style={{ color: 'var(--oro)' }}>oro</strong> disminuye y la de la <strong style={{ color: 'var(--hb)' }}>Hb</strong> y la <strong style={{ color: 'var(--hbo)' }}>HbO₂</strong> aumenta.</>
          )}
        </p>
      )}
    </section>
  )
}
