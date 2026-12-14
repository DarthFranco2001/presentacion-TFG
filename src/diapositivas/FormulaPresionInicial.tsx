import FormulaPresion from './FormulaPresion'

export default function FormulaPresionInicial() {
  return (
    <section className="portada diagrama-presion" aria-label="Origen de la presión inicial">
      <div className="flujo-presion">
        <svg viewBox="0 0 760 456" aria-hidden="true" className="conexiones-presion">
          <defs>
            <marker id="flecha-presion" orient="auto" markerUnits="userSpaceOnUse"
              markerWidth="13" markerHeight="11" refX="12" refY="5.5">
              <path d="M0 0 12 5.5 0 11Z" fill="currentColor" />
            </marker>
          </defs>
          <g fill="none" stroke="currentColor" strokeWidth="1.8" markerEnd="url(#flecha-presion)">
            <path d="M380 50V80" />
            <path d="M380 130V151H180V175" />
            <path d="M380 151H580V175" />
            <path d="M180 231V253H580V231" markerEnd="none" />
            <path d="M380 253V277" />
            <path d="M380 327V359" />
          </g>
        </svg>
        <div className="bloque-presion">Tejido en equilibrio</div>
        <div className="bloque-presion">Los fotones alteran el equilibrio</div>
        <div className="leyes-presion">
          <div className="bloque-presion">Leyes físicas</div>
          <div className="bloque-presion">Leyes de conservación</div>
        </div>
        <div className="bloque-presion">Confinamiento térmico y mecánico</div>
        <FormulaPresion />
      </div>
    </section>
  )
}
