import { Mapa, Slide } from './Base'
import datos from './datos.json'
import { Fraccion } from '../GraficasConcentracion'

function Detector({paso,resta}:{paso:number;resta:boolean}) {
  const canales=resta?['733','758']:['810','931']
  const final=paso===4
  const umbral=resta?'36,81 Pa':'0,362'
  return <Slide titulo={resta?'Detector por resta ponderada':'Detector por cociente'} nota="η = 0,1 · SNR de 30 dB · 50 adquisiciones por longitud de onda"
    pie={final?'Detección cuando la respuesta supera el umbral global de '+umbral:
      (resta?['Presiones medias por canal','Primera imagen sin compensación','Aumentamos el peso de la segunda imagen','Peso global ajustado con controles sin agente']:
      ['Presiones medias por canal','El piso δ limita el efecto de las amplitudes próximas a cero.','Logaritmo del cociente en cada adquisición','Promedio de los 50 logaritmos por vóxel'])[paso]}>
    <div className="grupo par">
      {canales.map(a=><Mapa key={a} archivo={a} nombre={a+' nm'}/>)}
    </div>
    {paso>0 && <div style={{width:'16cqw'}}>
      <div className="formula">{resta?<>P̄₁ − a<sub>G</sub> P̄₂</>:paso<3?<>{paso===2?'ln ':''}<Fraccion arriba="máx(|P₁|, δ)" abajo="máx(|P₂|, δ)"/></>:'⟨ln R⟩'}</div>
      <p className="oro">{resta?'aɢ = '+[0,0,datos.peso/2,datos.peso,datos.peso][paso].toFixed(3).replace('.',','):'δ ≈ '+Math.round(datos.piso)+' Pa'}</p>
      <span className="titulo-grande">→</span></div>}
    {(resta?paso>0:paso>=3) && <Mapa archivo={final?'det'+canales[0]:resta?'resta'+(paso-1):'cociente'} nombre={final?'Detección':'Respuesta positiva'}/>}
  </Slide>
}
export function DetectorCociente({paso}:{paso:number}) {return <Detector paso={paso} resta={false}/>}
export function DetectorResta({paso}:{paso:number}) {return <Detector paso={paso} resta/>}

export function Calibracion({paso}:{paso:number}) {
  return <Slide titulo="Calibración de umbrales" nota="Cociente 810/931 nm · Control sin agente · 30 dB · K = 50"
    pie="La máscara de los depósitos se reserva para la evaluación.">
    <div className="bandas">
      <Mapa archivo="profundidad" nombre="Profundidad ↓"/>
      {paso>0 && <div key={paso} className="entra">{(paso===1?[datos.global]:datos.bandas).map(t=><span key={t}>{t.toFixed(4).replace('.',',')}</span>)}</div>}
    </div>
    <div className="mitad">
      <h2 className="azul">{['Cinco secuencias de control','Umbral global','Umbral por bandas'][paso]}</h2>
      <p>{['En cada secuencia se calcula el cuantil 0,99999 del mapa de respuesta.','La mediana de los cinco cuantiles fija un umbral para todo el volumen.','Se repite la calibración en cuatro franjas de 3,2 mm de profundidad.'][paso]}</p>
    </div>
  </Slide>
}
