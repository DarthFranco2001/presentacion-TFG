import { Flecha } from './PlanoEspectral'
import './representacion-par.css'
import './voxeles.css'

export default function ParametrosLibres() {
  return (
    <section className="representacion-par parametros-libres">
      <h1>¿Qué ocurre si los parámetros físicos son libres?</h1>
      <div className="desarrollo-par" style={{ top: '44%', left: '3%' }}>
        <h2 style={{ marginBottom: '1.6cqw' }}>Grüneisen y fluencias<br/>completamente libres</h2>
        <div role="math" style={{ fontSize: '3.8cqw' }}>
          (0, ∞)² ⊆ <span className="azul"><i>X</i><span className="indices-voxel"><i>p</i>0</span>(ℐ)</span>
        </div>
        <p style={{ marginTop: '1.6cqw' }}>Basta un fondo sin el cromóforo con absorción positiva en ambas longitudes de onda.</p>
      </div>
      <svg className="plano-espectral" style={{ width: '39cqw', left: '55%' }}
        viewBox="0 0 410 358" role="img"
        aria-label="Todo par de presiones positivas puede obtenerse en ausencia del cromóforo, incluido el punto que representa una observación con presencia.">
        <g transform="translate(44 311) scale(1 -1)">
          <rect width="338" height="286" className="azul" fill="currentColor" opacity=".2"/>
          <Flecha b={[355,0]} fina/><Flecha b={[0,302]} fina/>
          <text transform="scale(1 -1)" textAnchor="middle" x="170" y="31">Presión inicial en λ₁</text>
          <text transform="rotate(90) scale(1 -1)" textAnchor="middle" x="143" y="-19">Presión inicial en λ₂</text>
          <text transform="scale(1 -1)" className="azul" x="20" y="-250">Ausencia</text>
          <circle className="oro" fill="currentColor" cx="205" cy="137" r="8"/>
          <text transform="scale(1 -1)" className="oro" x="205" y="-159" textAnchor="middle">Presencia</text>
        </g>
      </svg>
      <h2 style={{ position: 'absolute', top: '44cqw', width: '100%', margin: 0, fontSize: '2.7cqw' }}>
        No existe una regla de detección local exacta.
      </h2>
    </section>
  )
}
