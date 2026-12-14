import {Mapa,Slide} from './Base'
import Grafica from './Grafica'
import datos from './datos.json'

export function EspectrosDiseno({paso}:{paso:number}) {
  const series=datos.espectros.map((valores,i)=>{
    const max=Math.max(...valores)
    return {nombre:['Hb','HbO₂','Agua','Lípidos','GC-AuNPs'][i],valores:valores.map(v=>v/max),color:[0,2,3,4,1][i]}
  })
  return <Slide titulo="¿Qué longitudes de onda elegimos?" nota="Espectros de diseño · Cada curva se divide por su máximo para comparar su forma"
    pie={['Fondo reducido · Hb y HbO₂','Fondo completo · Hb, HbO₂, agua y lípidos','Resta ponderada · Maximización del margen'][paso]}>
    <Grafica series={series.slice(0,[2,4,5][paso])} xs={series[0].valores.map((_,i)=>680+i)} xlabel="Longitud de onda (nm)" ylabel="Absorción relativa" espectro/>
  </Slide>
}

export function Barrido({paso}:{paso:number}) {
  const [a,b]=[733,758]
  return <Slide titulo="Búsqueda de pares espectrales" nota="Fondo completo · 680 a 970 nm · Paso de 1 nm"
    pie="Los pares no admisibles aparecen en negro.">
    <div className="mapa-espectral">
      <Mapa archivo="criterio3" calor/>
      <svg viewBox="0 0 291 291" textAnchor="middle" role="img" aria-label={"Margen de la resta ponderada"}>
        {[680,825,970].map(n=><g key={n}><text x={n-680} y="309">{n}</text><text x="-20" y={975-n}>{n}</text></g>)}
        <text x="145" y="328">λ₁ (nm)</text><text transform="translate(-42 146) rotate(-90)">λ₂ (nm)</text>
        {paso>0 && <g key={paso} transform={`translate(${a-679.5} ${970.5-b})`}>
          <circle r="10" fill="none" stroke="#151515" strokeWidth="5"/>
          <circle r="10" fill="none" stroke="white" strokeWidth="2.5"/>
        </g>}
      </svg>
    </div>
    <div className="mitad" style={{width:'36cqw',marginLeft:'4cqw'}}>
      <h2>{"Margen de la resta ponderada"}</h2>
      <p key={paso} className="titulo-grande entra">{paso?a+' / '+b+' nm':'84 390 pares'}</p>
      <p>Resta ponderada · η de diseño = 0,1</p>
      <div className="escala"/><div className="extremos"><span>Menor conveniencia</span><span>Mayor conveniencia</span></div>
    </div>
  </Slide>
}

export function ParesSeleccionados() {
  return <Slide titulo="Longitudes de onda seleccionadas" nota="Pares ordenados λ₁ / λ₂ en nanómetros"
    pie="El fondo reducido incluye Hb y HbO₂. El fondo completo añade agua y lípidos.">
    <table className="pares-elegidos">
      <thead><tr>
        <th scope="col">Detector</th><th scope="col">Criterio</th>
        <th scope="col">Fondo reducido</th><th scope="col">Fondo completo</th>
      </tr></thead>
      <tbody>
        <tr>
          <th scope="rowgroup" rowSpan={4} className="azul">Cociente</th>
          <td>Separación relativa con restricciones de amplitud</td><td>810 / 944</td><td>No factible</td>
        </tr>
        <tr><td>Separación relativa con restricciones de dirección</td><td>810 / 931</td><td>810 / 931</td></tr>
        <tr><td>Separación relativa positiva</td><td>810 / 944</td><td>810 / 944</td></tr>
        <tr><td>Carga crítica mínima</td><td>886 / 926</td><td>731 / 751</td></tr>
      </tbody>
      <tbody>
        <tr>
          <th scope="row" className="oro">Resta ponderada</th>
          <td>Margen sin normalización de ruido</td><td>733 / 758</td><td>733 / 758</td>
        </tr>
      </tbody>
    </table>
  </Slide>
}
