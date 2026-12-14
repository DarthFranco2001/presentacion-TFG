import {Mapa,Slide} from './Base'
import Grafica from './Grafica'
import datos from './datos.json'

const criterios=['Separación relativa con restricciones de dirección','Separación relativa positiva','Carga crítica mínima','Margen de la resta ponderada']
const pares=[[810,931],[810,944],[731,751],[733,758]]
export function EspectrosDiseno({paso}:{paso:number}) {
  const series=datos.espectros.map((valores,i)=>{
    const max=Math.max(...valores)
    return {nombre:['Hb','HbO₂','Agua','Lípidos','GC-AuNPs'][i],valores:valores.map(v=>v/max),color:[0,2,3,4,1][i]}
  })
  return <Slide titulo="¿Qué longitudes de onda elegimos?" nota="Espectros de diseño · Cada curva se divide por su máximo para comparar su forma"
    pie={['Fondo reducido · Hb y HbO₂','Fondo completo · Hb, HbO₂, agua y lípidos','Cociente · Separación relativa o carga crítica mínima','Resta ponderada · Maximización del margen'][paso]}>
    <Grafica series={series.slice(0,[2,4,5,5][paso])} xs={series[0].valores.map((_,i)=>680+i)} xlabel="Longitud de onda (nm)" ylabel="Absorción relativa" espectro/>
  </Slide>
}

export function Barrido({paso}:{paso:number}) {
  const i=Math.max(0,paso-1)
  const [a,b]=pares[i]
  return <Slide titulo="Búsqueda de pares espectrales" nota="Fondo completo · 680 a 970 nm · Paso de 1 nm"
    pie={i===2?'La escala logarítmica resalta las cargas críticas más bajas.':'Los pares no admisibles aparecen en negro.'}>
    <div className="mapa-espectral">
      <Mapa archivo={'criterio'+i} calor/>
      <svg viewBox="0 0 291 291" textAnchor="middle" role="img" aria-label={criterios[i]}>
        {[680,825,970].map(n=><g key={n}><text x={n-680} y="309">{n}</text><text x="-20" y={975-n}>{n}</text></g>)}
        <text x="145" y="328">λ₁ (nm)</text><text transform="translate(-42 146) rotate(-90)">λ₂ (nm)</text>
        {paso>0 && <g key={paso} transform={`translate(${a-679.5} ${970.5-b})`}>
          <circle r="10" fill="none" stroke="#151515" strokeWidth="5"/>
          <circle r="10" fill="none" stroke="white" strokeWidth="2.5"/>
        </g>}
      </svg>
    </div>
    <div className="mitad" style={{width:'36cqw',marginLeft:'4cqw'}}>
      <h2>{criterios[i]}</h2>
      <p key={paso} className="titulo-grande entra">{paso?a+' / '+b+' nm':'84 390 pares'}</p>
      <p>{i===3?'Resta ponderada · η de diseño = 0,1':'Cociente'}</p>
      <div className="escala"/><div className="extremos"><span>Menor conveniencia</span><span>Mayor conveniencia</span></div>
    </div>
  </Slide>
}

export function ParesSeleccionados() {
  const filas=[
    ['Cociente · Restricciones de amplitud','810/944','Sin par factible'],
    ['Cociente · Restricciones de dirección','810/931','810/931'],
    ['Cociente · Separación relativa positiva','810/944','810/944'],
    ['Cociente · Carga crítica mínima','886/926','731/751'],
    ['Resta · Margen máximo','733/758','733/758']]
  return <Slide titulo="Longitudes de onda seleccionadas" nota="Pares ordenados λ₁ / λ₂ en nanómetros" pie="El fondo de diseño cambia. El phantom siempre incluye agua y lípidos.">
    <table><thead><tr><th>Criterio</th><th>Fondo reducido</th><th>Fondo completo</th></tr></thead>
      <tbody>{filas.map(([n,r,c])=><tr key={n}><td>{n}</td><td className={n.includes('crítica')?'oro':''}>{r}</td><td className={n.includes('crítica')?'oro':''}>{c}</td></tr>)}</tbody>
    </table>
  </Slide>
}
