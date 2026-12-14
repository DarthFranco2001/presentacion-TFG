import { Mapa, Slide } from './Base'
import datos from './datos.json'

export function DetectorResta({paso}:{paso:number}) {
  const canales=['733','758']
  const final=paso===4
  const umbral=datos.global.toFixed(2).replace('.',',')+' Pa'
  return <Slide titulo="Detector por resta ponderada" nota="η = 0,1 · SNR de 30 dB · 50 adquisiciones por longitud de onda"
    pie={final?'Detección cuando la respuesta supera el umbral global de '+umbral:
      ['Presiones medias por canal','Primera imagen sin compensación','Aumentamos el peso de la segunda imagen','Peso global ajustado con controles sin agente'][paso]}>
    <div className="grupo par">
      {canales.map(a=><Mapa key={a} archivo={a} nombre={a+' nm'}/>)}
    </div>
    {paso>0 && <div style={{width:'16cqw'}}>
      <div className="formula">P̄₁ − a<sub>G</sub> P̄₂</div>
      <p className="oro">aɢ = {[0,0,datos.peso/2,datos.peso,datos.peso][paso].toFixed(3).replace('.',',')}</p>
      <span className="titulo-grande">→</span></div>}
    {paso>0 && <Mapa archivo={final?'det733':'resta'+(paso-1)} nombre={final?'Detección':'Respuesta positiva'}/>}
  </Slide>
}

export function Calibracion({paso}:{paso:number}) {
  return <Slide titulo="Calibración de umbrales" nota="Resta 733/758 nm · Control sin agente · 30 dB · K = 50"
    pie="La máscara de los depósitos se reserva para la evaluación.">
    <div className="bandas">
      <Mapa archivo="profundidad733" nombre="Profundidad ↓"/>
      {paso>0 && <div key={paso} className="entra">{(paso===1?[datos.global]:datos.bandas).map(t=><span key={t}>{t.toFixed(2).replace('.',',')} Pa</span>)}</div>}
    </div>
    <div className="mitad">
      <h2 className="azul">{['Cinco secuencias de control','Umbral global','Umbral por bandas'][paso]}</h2>
      <p>{['En cada secuencia se calcula el cuantil 0,99999 del mapa de respuesta.','La mediana de los cinco cuantiles fija un umbral para todo el volumen.','Se repite la calibración en cuatro franjas de 3,2 mm de profundidad.'][paso]}</p>
    </div>
  </Slide>
}
