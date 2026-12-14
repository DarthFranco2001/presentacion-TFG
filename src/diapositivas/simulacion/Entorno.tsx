import { Mapa, Slide } from './Base'
import Volumenes from './Volumenes'
import Disposicion from '../Disposicion'
import OndasAcusticas from '../OndasAcusticas'

export function Simulacion() {
  return <section className="portada" style={{textAlign:'center'}}><h1>Simulación y validación numérica</h1></section>
}

export function Construccion({paso}:{paso:number}) {
  const etapas=['Tejido mamario','Red vascular','Regiones tumorales','Propiedades ópticas']
  return <Slide titulo="Construcción del phantom mamario" nota="JanusPA · 128 × 128 × 128 vóxeles · 0,10 mm por lado"
    pie={['Un dominio cúbico de 12,8 mm por lado','13 147 vóxeles vasculares','Cinco regiones tumorales · 7 621 vóxeles','La absorción y la dispersión dependen del tejido y de la longitud de onda.'][paso]}>
    <div className="mitad"><Volumenes paneles={[{capa:paso===0?'cubo':paso===1?'vasos':'tejido',nombre:etapas[paso]}]}/></div>
    <div className="mitad filas">{['Fondo mamario','Vasos sanguíneos','Tejido tumoral'].slice(0,paso+1).map((t,i)=>
      <div className="entra" key={t}><h2 className={i===paso?'azul':''}>{t}</h2>
        {paso===3 && <span>{['Agua y lípidos','Hb y HbO₂','Agua y lípidos en otras proporciones'][i]}</span>}
      </div>)}</div>
  </Slide>
}

export function CargaAgente({paso}:{paso:number}) {
  return <Slide titulo="Depósitos de nanopartículas de oro" nota="Cinco depósitos de GC-AuNPs · 349 vóxeles de referencia"
    pie={paso===0?'¿Dónde se encuentra el agente de contraste?':'Carga efectiva η = '+['','0,01','0,1','1'][paso]+' · Presión inicial a 810 nm'}>
    <div style={{width:paso?'61cqw':'86cqw'}}><Volumenes paneles={[{capa:'ambos',nombre:'Tejido'},{capa:'oro',nombre:'Máscara de referencia'}]}/></div>
    {paso>0 && <Mapa archivo={'corte'+paso} nombre="Corte de un depósito"/>}
  </Slide>
}

export function ImagenesSimuladas({paso}:{paso:number}) {
  const etapas=['Iluminación uniforme','Pulso de 10 mJ','Transporte Monte Carlo','Energía absorbida','Presión inicial']
  return <Slide titulo="Generación de imágenes fotoacústicas" nota="La evaluación utiliza la presión inicial simulada"
    pie={paso===4?'Sin propagación acústica, respuesta instrumental ni reconstrucción.':'La fluencia se recalcula para cada longitud de onda y carga efectiva.'}>
    <div className="animacion-laser">{paso<4?<Disposicion paso={paso}/>:<svg className="entra" viewBox="0 0 960 570"><OndasAcusticas fotograma={0} alCargar={()=>{}}/></svg>}</div>
    <div style={{width:'30cqw'}}><h2 className="oro">{etapas[paso]}</h2>
      <p>{['Cara superior del tejido','12,8 × 12,8 mm','12 millones de paquetes por simulación','H = μₐ Φ','p₀ = Γ H'][paso]}</p></div>
  </Slide>
}

export function CondicionesEvaluacion({paso}:{paso:number}) {
  const casos=[
    [['corte1','η = 0,01'],['corte2','η = 0,1'],['corte3','η = 1']],
    [['ruido20','20 dB'],['ruido30','30 dB'],['carga2','Sin ruido']],
    [['ruido30','K = 1'],['810','K = 50']],
  ]
  return <Slide titulo="Condiciones de evaluación" nota={['Carga efectiva del agente','Relación señal-ruido · η = 0,1','Adquisiciones por longitud de onda · η = 0,1 · 30 dB'][paso]}
    pie={['810 nm · Mismo corte de 3,2 × 3,2 mm y misma escala de presión','Ruido gaussiano · Una adquisición a 810 nm','El promedio reduce el ruido independiente.'][paso]}>
    {casos[paso].map(([a,n])=><Mapa key={a} archivo={a} nombre={n}/>)}
  </Slide>
}
