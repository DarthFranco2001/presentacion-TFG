import { Mapa,Slide } from './Base'

export function MetodosKim({paso}:{paso:number}) {
  return <Slide titulo="Comparación con la adaptación de Kim et al." nota="Mismo phantom · Misma carga efectiva · 32 adquisiciones por longitud de onda"
    pie={paso?'La resta ponderada se ajusta con controles sin agente.':'La compensación de fluencia utiliza información anatómica y óptica del tejido.'}>
    <div className="nombres" style={{width:'100%'}}>
      {['Kim et al. (2011)','Resta ponderada'].slice(0,paso?2:1).map((n,i)=>
        <div key={n} className="entra">
          <h2 className={['','oro'][i]}>{n}</h2>
          <div className="titulo-grande">{i?'2':'6'} longitudes</div>
          <p style={{fontSize:'1.55cqw'}}>{['740, 760, 780, 800, 820 y 840 nm','733 y 758 nm'][i]}</p>
          <p style={{fontWeight:400}}>{['Ajuste espectral por mínimos cuadrados','Compensación del fondo con un peso global'][i]}</p>
        </div>)}
    </div>
  </Slide>
}

export function Requisitos({paso}:{paso:number}) {
  return <Slide titulo="Requisitos de adquisición" nota="Una realización de evaluación · K = 32 por longitud de onda"
    pie={paso===2?'Los controles se reutilizan entre cargas. Los recuentos corresponden a imágenes simuladas.':'Proyecciones de presión inicial · η = 0,1'}>
    {paso<2?<div>
      <div className="grupo requisitos">{(paso?[733,758]:[740,760,780,800,820,840]).map(n=>
        <Mapa key={n} archivo={'kim'+n} nombre={n+' nm'}/>)}</div>
      <p className="titulo-grande">{paso?'Resta · 2 × 32 = 64':'Kim · 6 × 32 = 192'}</p>
    </div>:<table className="entra">
      <thead><tr><th>Adquisiciones</th><th>Kim adaptado</th><th className="oro">Resta</th></tr></thead>
      <tbody>
        <tr><td>Evaluación</td><td>192</td><td>64</td></tr>
        <tr><td>Controles de ajuste</td><td>Sin controles</td><td>300</td></tr>
        <tr><td>Calibración del umbral</td><td>Sin calibrar</td><td>320</td></tr>
        <tr><td>Máscaras anatómicas</td><td>Sí</td><td>No</td></tr>
      </tbody>
    </table>}
  </Slide>
}
