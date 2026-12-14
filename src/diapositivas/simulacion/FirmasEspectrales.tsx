import datos from './datos.json'
import { Flecha } from '../PlanoEspectral'
import './firmas-espectrales.css'

// Espectros de diseño sin ponderar. Misma escala en las dos coordenadas.
const ondas = [810, 931]
const x = (nm: number) => 85 + (nm - 770) * 2.4
const escala = (valor: number) => valor * .42
const firmas = datos.espectros.slice(0, 2).map((valores, i) => ({
  nombre: i ? 'HbO₂' : 'Hb',
  tinta: i ? 'verde' as const : 'gris' as const,
  curva: valores.slice(90).map((v, j) => (j ? 'L' : 'M') + x(770+j) + ' ' + (355-escala(v))).join(''),
  par: ondas.map(nm => escala(valores[nm-680])),
}))

function Marca({ indice, x, y }: { indice: number; x: number; y: number }) {
  return indice === 0 ? <circle cx={x} cy={y} r="6"/> : <rect x={x-6} y={y-6} width="12" height="12"/>
}

export function FirmasEspectrales({ paso }: { paso: number }) {
  return <section className="representacion-par firmas-plano">
    <h1>De las firmas espectrales a los vectores</h1>
    <svg viewBox="0 0 1100 445" role="img" aria-label={[
      'Firmas espectrales de Hb y HbO₂',
      'Para cada firma se seleccionan sus valores en las mismas dos longitudes de onda',
      'El valor en λ₁ es la coordenada horizontal y el valor en λ₂ la vertical de cada vector',
    ][paso]}>
      <g className={paso < 2 ? 'curvas-centradas' : undefined}>
        <g transform="translate(85 355) scale(1 -1)">
          <Flecha b={[510,0]} fina/><Flecha b={[0,320]} fina/>
        </g>
        <text transform="translate(45 196) rotate(-90)">Absorción molar</text>
        <text x="335" y="421">Longitud de onda</text>
        {paso > 0 && ondas.map((nm, j) => <g key={nm} className="seleccion-onda">
          <path d={`M${x(nm)} 50V355`} stroke="currentColor" strokeDasharray="5 5" opacity=".7"/>
          <text x={x(nm)} y="386">{j ? 'λ₂' : 'λ₁'}</text>
        </g>)}
        {firmas.map(({ nombre, tinta, curva, par }, i) => <g key={nombre} className={tinta}>
          <path d={curva} fill="none" stroke="currentColor" strokeWidth="4"/>
          <text x="540" y={355-escala(datos.espectros[i][290]) + (i ? -26 : 30)}>{nombre}</text>
          {paso > 0 && <g className="seleccion-onda">{par.map((v, j) =>
            <Marca key={j} indice={i} x={x(ondas[j])} y={355-v}/>)}</g>}
        </g>)}
      </g>
      {paso === 2 && <g className="plano-firmas">
        <g transform="translate(724 355) scale(1 -1)">
          <Flecha b={[320,0]} fina/><Flecha b={[0,320]} fina/>
        </g>
        <text x="884" y="401">Absorción molar en λ₁</text>
        <text transform="translate(672 196) rotate(-90)">Absorción molar en λ₂</text>
        {firmas.map(({ nombre, tinta, par: [u,v] }, i) => <g key={nombre} className={tinta}>
          <path d={`M724 ${355-v}h${u}v${v}`} fill="none" stroke="currentColor" strokeDasharray="5 5" opacity=".75"/>
          <Marca indice={i} x={724+u} y={355}/>
          <Marca indice={i} x={724} y={355-v}/>
          <g transform="translate(724 355) scale(1 -1)">
            <g className="vector-firma"><Flecha b={[u,v]} tinta={tinta}/></g>
          </g>
          <text x={724+u+32} y={355-v-6}>κ<tspan baselineShift="sub" fontSize="17">{nombre}</tspan></text>
        </g>)}
      </g>}
    </svg>
    <div className="lectura-firma">{[
      'Cada curva describe cómo varía la absorción molar con la longitud de onda.',
      'Elegimos las mismas dos longitudes de onda para ambas firmas.',
      <span role="math"><b>κ</b><sub>n</sub> = (κ<sub>n</sub>(λ₁), κ<sub>n</sub>(λ₂))ᵀ</span>,
    ][paso]}</div>
  </section>
}
