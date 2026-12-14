import { Flecha } from './PlanoEspectral'
import './representacion-par.css'
import './voxeles.css'
import './margenes-separacion.css'

function Clase({ presencia }: { presencia: boolean }) {
  return <span className={presencia ? 'oro' : 'azul'}>
    <i>X</i><span className="indices-voxel"><span>⋆</span><span>{presencia ? 1 : 0}</span></span>(ℐ)
  </span>
}

function Margen({ ascendente, umbral }: { ascendente: boolean; umbral: boolean }) {
  const sentido = ascendente ? '↑' : '↓'
  const nombre = ascendente ? 'Ascendente' : 'Descendente'
  return <div className="fila-margen">
    <div>
      <h2>{nombre}</h2>
      <div role="math">
        <i>M</i><span className="indices-voxel"><span>{sentido}</span><span>⋆</span></span>
        {' ≔ inf '}<Clase presencia={ascendente}/>{' − sup '}<Clase presencia={!ascendente}/>
      </div>
    </div>
    <svg viewBox="0 0 500 160" role="img" aria-label={nombre + (ascendente ? ', la presencia produce valores mayores.' : ', la presencia produce valores menores.')}>
      <Flecha a={[8,73]} b={[494,73]} fina/>
      {[!ascendente,ascendente].map((presencia,i)=>
        <g key={i} transform={`translate(${108+274*i} 73)`} className={presencia ? 'oro' : 'azul'}>
          <text y="-21">{presencia ? 'Presencia' : 'Ausencia'}</text>
          <path d="M-76 0H76" stroke="currentColor" strokeWidth="9"/>
        </g>
      )}
      <path d="M184 82V118M306 82V118" stroke="currentColor" opacity=".55"/>
      <Flecha a={[245,110]} b={[184,110]} fina/>
      <Flecha a={[245,110]} b={[306,110]} fina/>
      <text x="245" y="142" style={{font:'italic 23px math, serif'}}>M<tspan dy="-8" fontSize="16">{sentido}</tspan><tspan dx="-12" dy="15" fontSize="15">⋆</tspan></text>
      {umbral && <g className="marca-umbral">
        <text x="245" y="24">Umbral</text>
        <path d="M245 32V98" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 5"/>
      </g>}
    </svg>
  </div>
}

export default function MargenesSeparacion({ paso }: { paso: number }) {
  return <section className="representacion-par margenes-separacion">
    <h1>Separación mediante un umbral</h1>
    <Margen ascendente umbral={paso>=1}/>
    <Margen ascendente={false} umbral={paso>=1}/>
    {paso===2 && <p>¿Aumentar la concentración del cromóforo mejora el margen de separación?</p>}
  </section>
}
