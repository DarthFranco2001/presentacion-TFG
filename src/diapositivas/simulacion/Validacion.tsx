import { Slide } from './Base'
import Grafica from './Grafica'
import Volumenes from './Volumenes'
import datos from './datos.json'

const nombres=['Kim adaptado','Resta 733/758']
const metodos=['ajuste_LLS_MMSE','resta_733_758']
const cargas=[.01,.03,.05,.1,.2,.5,1]
const decimal=(n:number)=>n.toFixed(3).replace('.',',')
type Modo='barrido'|'comparacion'|'calibrado'
function serie(i:number,modo:Modo='barrido',s=30,kVariable=false){
  const filas=datos[modo].filter(r=>r.m===metodos[i]&&!r.b&&r.s===s&&(kVariable?r.e===.1:r.k===(modo==='barrido'?50:32))).sort((a,b)=>kVariable?a.k-b.k:a.e-b.e)
  return {nombre:nombres[i],color:i,valores:filas.map(r=>r.f),sd:filas.map(r=>r.sd)}
}

function Leyenda(){
  return <div className="leyenda"><span className="azul">■ Verdadero positivo</span><span className="oro">● Falso positivo</span><span style={{color:'var(--s5)'}}>× Falso negativo</span></div>
}

export function Metricas({paso}:{paso:number}){
  return <Slide titulo="¿Cómo medimos la detección?" nota="Cada vóxel se compara con la máscara de referencia" pie={<Leyenda/>}>
    <div className="mitad"><Volumenes paneles={[{capa:'ajuste_LLS_MMSE',nombre:'Ejemplo de clasificación'}]}/></div>
    <div className="mitad">{['Precisión','Sensibilidad','Medida F₁'].slice(0,paso+1).map((n,i)=>
      <div key={n} className="entra"><h2>{n}</h2><p className="formula">{['VP / (VP + FP)','VP / (VP + FN)','2 VP / (2 VP + FP + FN)'][i]}</p></div>)}</div>
  </Slide>
}

export function RespuestaCarga(){
  return <Slide titulo="Detección frente a la carga efectiva" nota="30 dB · K = 50 · Umbral global · Media ± una desviación estándar de cinco realizaciones"
    pie="La resta alcanza F₁ = 0,838 con η = 0,01.">
    <Grafica xs={cargas} xlabel="Carga efectiva η · Escala logarítmica" log series={[serie(1)]}/>
  </Slide>
}

export function Ruido(){
  return <Slide titulo="Sensibilidad al ruido" nota={nombres[1]+' nm · K = 50 · Umbral global · Cinco realizaciones'}
    pie="Las franjas representan una desviación estándar entre realizaciones de ruido.">
    <Grafica xs={cargas} xlabel="Carga efectiva η · Escala logarítmica" log series={[20,30,40,50].map((s,j)=>({...serie(1,'barrido',s),nombre:s+' dB',color:j}))}/>
  </Slide>
}

export function Adquisiciones(){
  return <Slide titulo="¿Cuánto aporta repetir la adquisición?" nota="η = 0,1 · 30 dB · Umbral global · Cinco realizaciones"
    pie="El promedio reduce las fluctuaciones del ruido. Los errores sistemáticos del fondo permanecen.">
    <Grafica xs={[1,2,5,10,20,30,40,50]} xlabel="Adquisiciones por longitud de onda · Escala logarítmica" log series={[serie(1,'barrido',30,true)]}/>
  </Slide>
}

export function Umbrales(){
  return <Slide titulo="Umbral global o por bandas" nota="η = 0,1 · 30 dB · K = 50 · F₁ medio ± desviación estándar" pie="En este caso, el umbral global obtiene un F₁ medio mayor.">
    <table><thead><tr><th>Detector y par (nm)</th><th className="azul">Global</th><th className="oro">Cuatro bandas</th></tr></thead>
      <tbody>{[1].map(i=><tr key={i}><td>{nombres[i]}</td>{[false,true].map(b=>{
        const r=datos.barrido.find(r=>r.m===metodos[i]&&r.k===50&&r.s===30&&r.e===.1&&r.b===b)!
        return <td key={String(b)}>{decimal(r.f)} ± {decimal(r.sd)}</td>
      })}</tr>)}</tbody></table>
  </Slide>
}

export function Localizacion(){
  return <Slide titulo="Localización de los depósitos" nota="Umbral global calibrado · η = 0,1 · 30 dB · K = 50 · Primera realización" pie={<Leyenda/>}>
    <Volumenes paneles={[{capa:'oro',nombre:'Referencia'},{capa:'tail_global',nombre:nombres[1]}]}/>
  </Slide>
}

export function Comparacion3D(){
  return <Slide titulo="Comparación tridimensional" nota="Corte exploratorio de máximo F₁ · η = 0,1 · 30 dB · K = 32 · Primera realización" pie={<Leyenda/>}>
    <Volumenes paneles={[{capa:'ajuste_LLS_MMSE',nombre:nombres[0]},{capa:'resta_733_758',nombre:nombres[1]}]}/>
  </Slide>
}

export function ComparacionF1({paso}:{paso:number}){
  return <Slide titulo={paso?'Umbral global calibrado':'Máximo exploratorio de F₁'} nota="30 dB · K = 32 por longitud de onda · Media ± una desviación estándar de cinco realizaciones"
    pie={paso?'Los umbrales se fijan con controles. La adaptación de Kim no tiene un corte calibrado.':'Cada corte se elige con la máscara verdadera de la propia realización.'}>
    <Grafica key={paso} xs={cargas} xlabel="Carga efectiva η · Escala logarítmica" log series={(paso?[1]:[0,1]).map(i=>serie(i,paso?'calibrado':'comparacion'))}/>
  </Slide>
}
